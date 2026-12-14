import type { RoleProps } from '../../domain/batch'
import { useView } from '../../ui/nav'
import { Crew, NoRewards, Points, Profile, Reward } from './Account'
import { BagHelp, Carrying, Go, Scan } from './Pickup'
import { Cancelled, NewRun, NoRun, Offline, Passed, Refused, RunDone, Updates, Waiting } from './Run'

const earned = (b: RoleProps['batch']) => b.phase === 'received' && b.transportRecovery !== 'backupCollected'

export default function Volunteer(props: RoleProps) {
  const { batch: b } = props
  const [view, go] = useView('volunteer')
  const p = { ...props, go }

  if (view === 'crew') return <Crew {...p} />
  if (view === 'points') return <Points />
  if (view === 'profile') return <Profile />
  if (view === 'rewards') return earned(b) ? <Reward {...p} /> : <NoRewards {...p} />
  if (view === 'updates') return <Updates {...p} />
  if (b.volunteerOffline) return <Offline {...p} />
  if (b.phase === 'refused') return <Refused />
  if (earned(b)) return <RunDone {...p} />
  if (b.phase === 'declined' || b.phase === 'received' || b.transportRecovery === 'windowClosed' ||
      b.transportRecovery === 'backupPending' || b.transportRecovery === 'backupFailed') return <Cancelled {...p} />
  if (b.phase === 'carrying') return <Carrying {...p} />
  if (b.phase === 'released') {
    if (view === 'help') return <BagHelp />
    return view === 'scan' || (b.scans.length && view !== 'go') ? <Scan {...p} /> : <Go {...p} />
  }
  if (b.phase === 'estimate' || b.phase === 'offered') return <NoRun {...p} />
  if (b.assignmentId || b.assigned) return <Waiting {...p} />
  return view === 'passed' ? <Passed {...p} /> : <NewRun {...p} />
}
