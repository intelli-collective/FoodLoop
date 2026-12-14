import type { RoleProps } from '../../domain/batch'
import { useView } from '../../ui/nav'
import { Guests, Profile, Shared, Sms } from './Account'
import { Deliveries, Incoming, Mismatch, Problem, Receipt, Receive, Refused, Thanks } from './Delivery'
import { Backup, ConfirmDecline, Declined, Offer, Plan, Review, Take50, Waiting } from './Offer'

export default function Recipient(props: RoleProps) {
  const { batch: b } = props
  const [view, go] = useView('recipient')
  const p = { ...props, go }
  const inTransit = b.phase === 'released' || b.phase === 'carrying'
  const tab = view === '' ? '' : 'deliveries'

  if (view === 'sms') return <Sms {...p} />
  if (view === 'profile') return <Profile />
  if (view === 'guests') return <Guests {...p} />
  if (view === 'shared') return <Shared {...p} />
  if (view === 'deliveries') return <Deliveries {...p} />
  if (b.phase === 'refused') return <Refused tab={tab} />
  if (b.phase === 'received') return view === 'thanks' && !b.thanks ? <Thanks {...p} /> : <Receipt {...p} tab={tab} />
  if (b.phase === 'carrying') {
    if (view === 'receive') return <Receive {...p} />
    if (view === 'problem') return <Problem {...p} />
    if (view === 'mismatch') return <Mismatch {...p} />
  }
  if (inTransit) return <Incoming {...p} tab={tab} />
    if (b.phase === 'declined') return <Declined />
  if (b.transportRecovery === 'windowClosed' && b.phase !== 'ready') return <Declined closedEarly />
  if (b.transportRecovery) return <Backup {...p} />
  if (view === 'decline' && !b.paused && (b.phase === 'offered' || b.phase === 'review')) return <ConfirmDecline {...p} />
  if (b.phase === 'offered') return view === 'plan' ? <Plan {...p} /> : <Offer {...p} />
  if (b.phase === 'review') return view === 'take50' ? <Take50 {...p} /> : <Review {...p} />
  return <Waiting {...p} />
}
