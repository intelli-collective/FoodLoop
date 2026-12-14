import { useEffect, useReducer, useState } from 'react'
import { roles, type Role, type Phase, type RoleProps } from '../domain/batch'
import { summary, total } from '../domain/selectors'
import Donor from '../features/donor'
import Recipient from '../features/recipient'
import Volunteer from '../features/volunteer'
import { Panel } from '../ui/Panel'
import { PlanningStep } from './PlanningStep'
import { emptySession, reduceSession, restore, serialize, storageKey } from './session'
import styles from './App.module.css'

const views = { donor: Donor, recipient: Recipient, volunteer: Volunteer }
const next: Record<Phase, Role> = {
  estimate: 'donor', offered: 'recipient', reserved: 'volunteer', count: 'donor',
  review: 'recipient', ready: 'donor', released: 'volunteer',
  carrying: 'recipient', received: 'donor', declined: 'donor',
}
const status: Record<Phase, string> = {
  estimate: 'Estimate and match', offered: 'Offer sent', reserved: 'Preparing handover', count: 'Recipe review',
  review: 'Kitchen review', ready: 'Ready for release', released: 'Pickup authorized',
  carrying: 'In transit', received: 'Receipt recorded', declined: 'Declined',
}
const roleNames: Record<Role, string> = { donor: 'Donor', recipient: 'Recipient', volunteer: 'Volunteer' }
const roleDescriptions: Record<Role, string> = {
  donor: 'List surplus and prepare the handover.',
  recipient: 'Plan what your kitchen can receive.',
  volunteer: 'Hold a route and verify the pickup.',
}

function readRoute(): Role | 'guide' | 'roles' {
  if (location.hash === '#/roles') return 'roles'
  return roles.find(r => location.hash === '#/' + r) ?? 'guide'
}
function init() {
  try { return restore(sessionStorage.getItem(storageKey)) } catch { return emptySession }
}

export default function App() {
  const [session, dispatch] = useReducer(reduceSession, undefined, init)
  const [route, setRoute] = useState(readRoute)
  const [temporary, setTemporary] = useState(false)
  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    try { sessionStorage.setItem(storageKey, serialize(session)) }
    catch { setTemporary(true) }
  }, [session])
  const b = session.batch
  const started = session.scenario !== 'seeded'
  const suggested = b.paused || (b.phase === 'reserved' && b.assignmentId) ? 'donor' : next[b.phase]
  const storageWarning = temporary && <p role="status">Storage unavailable. Refresh resets this exercise.</p>
  function start(scenario: 'guided' | 'unassisted', role: Role) {
    dispatch({ start: scenario })
    location.hash = '/' + role
  }

  if (route === 'guide' || route === 'roles') return <main className={styles.shell}>
    <header>
      <strong>FoodLoop</strong>
      {route === 'roles' && <a href="#/guide">Back to guide</a>}
    </header>
    {route === 'guide' ? <>
      <section className={styles.hero}>
        <p>Interactive demo · Fictional sample data</p>
        <h1>Follow one food donation</h1>
        <p>Help a hotel share its surplus with a community kitchen and a volunteer driver.</p>
      </section>
      <Panel title="Start the demo">
        <p>The guide suggests who acts next. Switch roles in the same tab to follow the handover.</p>
        <button onClick={() => start('guided', started ? suggested : 'donor')}>
          {started ? 'Continue guided journey' : 'Start guided journey'}
        </button>
        <a className={styles.switch} href="#/roles">Choose a role for unassisted testing</a>
        {!started && <a className={styles.switch} href="#/recipient">Open the handover demo after counting</a>}
      </Panel>
      <p className={styles.label}>Forecasts, matching, scans and impact use simulated data.</p>
    </> : <>
      <h1>Choose your role</h1>
      <p>Pick a role to start. You can switch roles during the handover.</p>
      <ul className={styles.roleCards}>
        {roles.map(role => <li key={role}>
          <button className="secondary" onClick={() => start('unassisted', role)}>
            <b>{roleNames[role]}</b>
            <span>{roleDescriptions[role]}</span>
          </button>
        </li>)}
      </ul>
    </>}
    {storageWarning}
  </main>

  const role = route
  const s = summary(b)
  const View = views[role]
  const planning = b.phase === 'estimate' || b.phase === 'offered' || b.phase === 'reserved' || b.phase === 'count'
  const send: RoleProps['send'] = command => dispatch({ actor: role, revision: b.revision, command })

  return <main className={styles.shell}>
    <header><strong>FoodLoop</strong><div className={styles.headerActions}>
      <a href="#/guide">Guide</a>
      <button className="secondary" onClick={() => {
        dispatch('reset')
        location.hash = started && session.scenario === 'guided' ? '/donor'
          : started ? '/roles' : '/recipient'
      }}>Reset demo</button>
    </div>
    </header>
    <p className={styles.label}>{started ? 'Simulated donation' : 'Handover demo'} · Sample data</p>
    <h1>{planning ? 'Tonight’s donation' : 'Tonight’s handover'}</h1>
    <nav aria-label="Demo role">
      {roles.map(r => <a key={r} aria-current={role === r ? 'page' : undefined} href={'#/' + r}>{roleNames[r]}</a>)}
    </nav>
    <section className={styles.summary} aria-live="polite">
      <small>Batch #{b.id} · Revision {b.revision}</small>
      <h2>{b.paused ? 'Paused' : status[b.phase]}</h2>
      {(!started || total(b.counted) > 0) &&
        <div>{total(b.counted)} counted · {b.approved ? s.approved + ' approved' : 'Approval pending'}</div>}
      {b.receipt && <div>{s.received} received · {s.unresolved} unresolved</div>}
    </section>
    {planning ? <PlanningStep batch={b} role={role} send={send} /> : <View batch={b} send={send} />}
    {session.scenario !== 'unassisted' && suggested !== role &&
      <a className={styles.switch} href={'#/' + suggested}>View as {roleNames[suggested]} →</a>}
    {storageWarning}
    {!started && <footer>This demo starts after count and recipe review.</footer>}
  </main>
}
