import type { BagId, RoleProps } from '../../domain/batch'
import { canPickup, summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { VolunteerRouteWait } from './VolunteerRouteWait'

const bags: BagId[] = ['214-1', '214-2']

const WAIT_PHASES = new Set(['estimate', 'offered', 'reserved', 'count', 'review', 'ready'])

export default function Volunteer({ batch: b, send }: RoleProps) {
  const s = summary(b)
  if (WAIT_PHASES.has(b.phase) || (b.paused && b.phase === 'released')) {
    return <VolunteerRouteWait batch={b} send={send} />
  }
  return <Panel title="Sanduni · Crew UoM">
    {b.phase === 'released' && <>
      <p>Go to the hotel. Verify both bags at pickup.</p>
      {bags.map((id, i) => <button key={id} disabled={b.scans.includes(id)}
        onClick={() => send({ type: 'scan', id })}>
        {b.scans.includes(id) ? 'Verified' : 'Simulate scan'} · bag {i + 1}
      </button>)}
      <button disabled={!canPickup(b)} onClick={() => send({ type: 'pickup' })}>Confirm pickup</button>
    </>}
    {b.phase === 'carrying' && <p>You have both bags. The recipient confirms the count at delivery.</p>}
    {b.phase === 'declined' && <p>Cancelled. Stay put.</p>}
    <p>December mission · {s.mission}/8 runs</p>
  </Panel>
}
