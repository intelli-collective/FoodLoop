import type { Role, RoleProps } from '../domain/batch'
import { summarizePlanning } from '../domain/planning'
import { canSubmitCount } from '../domain/selectors'
import { simulatedCount } from '../scenarios/planning'
import { Panel } from '../ui/Panel'
import styles from './App.module.css'

const items = [
  { key: 'pastries', label: 'Pastries' },
  { key: 'rolls', label: 'Rolls' },
] as const

function time(minutes: number): string {
  const hour = Math.floor(minutes / 60)
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour >= 12 ? 'pm' : 'am'}`
}

export function PlanningStep({ batch, role, send }: RoleProps & { role: Role }) {
  if (!batch.planning) return null
  const { forecast, matches } = summarizePlanning(batch.planning)
  const selected = matches.find(({ candidate }) => candidate.id === batch.candidateId)?.candidate
  const recommended = matches.find(match => match.eligible)?.candidate.id

  if (batch.phase === 'estimate') {
    if (role !== 'donor') return <Panel title="Waiting for tonight’s listing">
      <p>The hotel will share an estimate and a proposed match when the listing is ready.</p>
    </Panel>
    const counts = batch.planning.sampleCounts
    const chartMaximum = Math.max(1, forecast.high, ...counts)
    return <>
      <section className={styles.forecastCard} aria-labelledby="surplus-title">
        <div className={styles.forecastHeader}>
          <h2 id="surplus-title">Tonight’s surplus</h2>
          <span>Simulated estimate</span>
        </div>
        <p className={styles.forecast}>{forecast.low}–{forecast.high} <span>items</span></p>
        <div className={styles.forecastChart} aria-hidden="true">
          <div className={styles.chartBars}>
            {counts.map((count, index) => <span key={index} style={{ height: `${count / chartMaximum * 100}%` }} />)}
            <span className={styles.projectedBar} style={{ height: `${forecast.high / chartMaximum * 100}%` }} />
          </div>
          <div className={styles.chartLabels}><span>Past sample counts</span><span>Tonight</span></div>
        </div>
        <details>
          <summary>How we estimated this</summary>
          <p>Sample counts: {counts.join(', ')}.</p>
          <p>Average {forecast.sampleMean}, plus {forecast.assumedAdjustment} for the simulated banquet,
            with a range of ±{forecast.uncertainty}.</p>
          <p>The hotel confirms the actual count later.</p>
        </details>
      </section>
      <Panel title="Find a kitchen">
        <p>The simulated match checks diet, room for {forecast.high} items, arrival time and transport.
          Eligible kitchens rank by fair turn, then shorter detour.</p>
        <ul className={styles.matches}>
          {matches.map(({ candidate, eligible, reasons }) => <li key={candidate.id}>
            <div className={styles.matchHeading}>
              <h3>{candidate.name}</h3>
              <span className={styles.matchBadge} data-eligible={eligible}>
                {candidate.id === recommended ? 'Recommended' : eligible ? 'Eligible' : 'Unavailable'}
              </span>
            </div>
            <p>Room for {candidate.capacity} items · {candidate.detourMinutes} min detour</p>
            <p>Arrival {time(candidate.arrivalAt)} · Receiving {time(candidate.opensAt)}–{time(candidate.closesAt)}</p>
            {!eligible && <p className={styles.notice}>Excluded: {reasons.join(', ')}.</p>}
            {eligible && <button onClick={() => send({ type: 'listOffer', candidateId: candidate.id })}>
              List for {candidate.name}
            </button>}
          </li>)}
        </ul>
      </Panel>
    </>
  }

  if (batch.phase === 'offered' && batch.offerId && selected) {
    const offerId = batch.offerId
    return <Panel title="Provisional offer">
      <p>{selected.name} · {forecast.low}–{forecast.high} estimated items</p>
      <p>Estimated arrival {time(selected.arrivalAt)}. Receiving closes at {time(selected.closesAt)}.</p>
      {role === 'recipient' ? <>
        <p>Reserve space now. You can choose the final quantity after the hotel confirms its count.</p>
        <button onClick={() => send({ type: 'reserve', offerId })}>Reserve up to {forecast.high} items</button>
        <button className="secondary" onClick={() => send({ type: 'decline' })}>Decline tonight</button>
      </> : <p>Waiting for the kitchen to decide whether it can reserve space.</p>}
    </Panel>
  }

  if (batch.phase === 'reserved' && batch.offerId) {
    const offerId = batch.offerId
    return <Panel title={batch.assignmentId ? 'Route held' : 'Kitchen reserved space'}>
      {batch.assignmentId
        ? role === 'volunteer' ? <p>Stay put until the hotel releases the approved load.</p>
          : <p>The volunteer is standing by. The hotel can record the 9:40 pm sample count.</p>
        : <p>Waiting for a volunteer to hold the route tentatively. Pickup opens after release.</p>}
      {role === 'volunteer' && !batch.assignmentId &&
        <button onClick={() => send({ type: 'holdRoute', offerId })}>Hold this route</button>}
      {role === 'donor' && batch.assignmentId &&
        <button onClick={() => send({ type: 'confirmCount', counted: simulatedCount })}>
          Record 30 pastries and 24 rolls
        </button>}
      {role === 'recipient' &&
        <button className="secondary" onClick={() => send({ type: 'decline' })}>Decline tonight</button>}
    </Panel>
  }

  if (batch.phase !== 'count') return null
  if (role === 'volunteer' && !batch.assignmentId && batch.offerId) {
    const offerId = batch.offerId
    return <Panel title="Volunteer hold needed">
      <p>The count changed. A new hold is needed before the kitchen can review the load.</p>
      <button disabled={batch.paused} onClick={() => send({ type: 'holdRoute', offerId })}>Hold revised route</button>
    </Panel>
  }
  if (role !== 'donor') return <Panel title="Waiting for recipe checks">
    <p>{batch.paused ? 'The hotel paused the batch.' : 'The hotel must verify both recipes before kitchen review.'}</p>
  </Panel>

  return <Panel title="Check recipe declarations">
    <p>Simulated records for the two bakery items. Verify each recipe before sending the final count.</p>
    <fieldset disabled={batch.paused} className={styles.declarations}>
      <legend>Recipe records</legend>
      {items.map(({ key, label }) => <label key={key}>
        {label} · {batch.counted[key]} counted
        <select value={batch.declarations?.[key] ?? 'pending'} onChange={event => {
          const status = event.currentTarget.value
          if (status === 'verified' || status === 'unknown') send({ type: 'declare', item: key, status })
        }}>
          <option value="pending" disabled>Pending</option>
          <option value="verified">Verified</option>
          <option value="unknown">Recipe unknown</option>
        </select>
      </label>)}
    </fieldset>
    <button disabled={!canSubmitCount(batch)} onClick={() => send({ type: 'submitCount' })}>
      Send count for kitchen review
    </button>
    {!canSubmitCount(batch) && <p className={styles.notice}>
      {batch.paused ? 'Resume the batch to continue the recipe checks.'
        : !batch.assignmentId ? 'A volunteer must hold the revised route before kitchen review.'
          : 'Both recipe records must be verified to continue.'}
    </p>}
    <button className="secondary" onClick={() => send({ type: batch.paused ? 'resume' : 'pause' })}>
      {batch.paused ? 'Resume count' : 'Pause batch'}
    </button>
  </Panel>
}
