import { useState, type ReactNode } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { VolunteerPickup } from './VolunteerPickup'
import { VolunteerCancelled, VolunteerOffline } from './VolunteerRecovery'
import { VolunteerRewards } from './VolunteerRewards'
import { VolunteerRouteWait } from './VolunteerRouteWait'

const WAIT_PHASES = new Set(['estimate', 'offered', 'reserved', 'count', 'review', 'ready'])

export default function Volunteer({ batch: b, send }: RoleProps) {
  const [rewardsTab, setRewardsTab] = useState(false)
  const s = summary(b)

  const isCancelled =
    b.phase === 'declined' ||
    b.transportRecovery === 'withdrawn' ||
    b.transportRecovery === 'windowClosed' ||
    b.transportRecovery === 'backupPending' ||
    b.transportRecovery === 'backupFailed'

  let body: ReactNode
  if (rewardsTab || b.phase === 'received') {
    body = <VolunteerRewards batch={b} />
  } else if (b.volunteerOffline) {
    body = <VolunteerOffline batch={b} send={send} />
  } else if (isCancelled) {
    body = <VolunteerCancelled batch={b} send={send} />
  } else if (WAIT_PHASES.has(b.phase) || (b.paused && b.phase === 'released')) {
    body = <VolunteerRouteWait batch={b} send={send} />
  } else if ((b.phase === 'released' && !b.transportRecovery) || b.phase === 'carrying') {
    body = <VolunteerPickup batch={b} send={send} />
  } else {
    body = (
      <Panel title="Sanduni · Crew UoM">
        <p>December mission · {s.mission}/8 runs</p>
      </Panel>
    )
  }

  return (
    <>
      {body}
      {b.phase !== 'received' && (
        <div style={{ maxWidth: 440, margin: '8px auto 0', padding: '0 14px' }}>
          <button
            type="button"
            className="secondary"
            onClick={() => setRewardsTab(prev => !prev)}
          >
            {rewardsTab ? 'Back to current run' : 'View rewards & rules'}
          </button>
        </div>
      )}
    </>
  )
}
