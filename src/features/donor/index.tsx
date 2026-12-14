import { canMarkAllergens } from '../../domain/allergens'
import type { RoleProps } from '../../domain/batch'
import { useView } from '../../ui/nav'
import { History, Impact, Profile, Record } from './Account'
import { Closed, Count, Declarations, FindingVolunteer, BackupPending, OnHold, Paused, Release, Released, Verified } from './Handover'
import { Match, NoSurplus, Review, ReviewRequested, Tonight } from './Planning'
import { Safety } from './Safety'

export default function Donor(props: RoleProps) {
  const { batch: b } = props
  const [view, go] = useView('donor')
  const p = { ...props, go }

  if (view === 'history') return <History {...p} />
  if (view === 'impact') return <Impact {...p} />
  if (view === 'profile') return <Profile />
  if (view === 'record') return <Record {...p} />
  const unheld = !b.assignmentId && !b.assigned && ['reserved', 'count', 'review', 'ready'].includes(b.phase)
  if (view === 'volunteer' && (b.transportRecovery || unheld)) return <FindingVolunteer {...p} />
  if (view === 'expired' && (b.transportRecovery || unheld)) return <BackupPending {...p} />
  if (b.paused) return <Paused {...p} />
  if ((view === 'safety-pastries' || view === 'safety-rolls') && canMarkAllergens(b)) {
    return <Safety key={view} {...p} item={view === 'safety-rolls' ? 'rolls' : 'pastries'} />
  }
  if (view === 'match') return <Match {...p} />
  if (b.phase === 'estimate') {
    if (view === 'no-surplus') return <NoSurplus />
    if (view === 'review') return <Review />
    if (view === 'review-requested') return <ReviewRequested />
  }

  if (b.phase === 'received') return <Record {...p} tab="" />
  if (b.phase === 'declined' || b.phase === 'refused') return <Closed {...p} />
  if (b.transportRecovery === 'backupPending' || b.transportRecovery === 'backupFailed') return <BackupPending {...p} />
  if (b.transportRecovery === 'windowClosed') return <Closed {...p} />
  if (b.transportRecovery === 'withdrawn' && view !== 'tonight') {
    return view === 'expired' ? <BackupPending {...p} /> : <FindingVolunteer {...p} />
  }

  if (view === 'correct' && (b.phase === 'count' || b.phase === 'review' || b.phase === 'ready')) {
    return <Count key="correct" {...p} correcting />
  }

  if (b.phase === 'count') {
    if (view === 'declare-pastries' || view === 'declare-rolls') return <Declarations {...p} item={view === 'declare-rolls' ? 'rolls' : 'pastries'} />
    if (b.declarations?.rolls === 'unknown' && view !== 'count') return <OnHold {...p} />
    if (b.declarations?.pastries === 'verified' && b.declarations.rolls === 'verified') return <Verified {...p} />
    return <Count {...p} />
  }
  if (b.phase === 'reserved' && b.assignmentId && view === 'count') return <Count {...p} />
  if (b.phase === 'review') return <Verified {...p} />
  if (b.phase === 'ready') return <Release {...p} />
  if (b.phase === 'released' || b.phase === 'carrying') return <Released {...p} />
  return <Tonight {...p} />
}
