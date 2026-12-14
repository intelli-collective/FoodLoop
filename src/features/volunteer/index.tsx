import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { VolunteerPickup } from './VolunteerPickup'
import { VolunteerRouteWait } from './VolunteerRouteWait'

const WAIT_PHASES = new Set(['estimate', 'offered', 'reserved', 'count', 'review', 'ready'])

export default function Volunteer({ batch: b, send }: RoleProps) {
  const s = summary(b)
  if (WAIT_PHASES.has(b.phase) || (b.paused && b.phase === 'released')) {
    return <VolunteerRouteWait batch={b} send={send} />
  }
  if ((b.phase === 'released' && !b.transportRecovery) || b.phase === 'carrying') {
    return <VolunteerPickup batch={b} send={send} />
  }
  return <Panel title="Sanduni · Crew UoM">
    {b.phase === 'declined' && <p>Cancelled. Stay put.</p>}
    <p>December mission · {s.mission}/8 runs</p>
  </Panel>
}
