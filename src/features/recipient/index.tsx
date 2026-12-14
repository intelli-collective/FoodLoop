import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { RecipientBackup } from './RecipientBackup'
import { RecipientCapacity } from './RecipientCapacity'
import { RecipientDeclined, RecipientOffer } from './RecipientOffer'
import { RecipientReceipt } from './RecipientReceipt'

export default function Recipient({ batch: b, send }: RoleProps) {
  if (b.phase === 'offered') return <RecipientOffer batch={b} send={send} />
  if (b.phase === 'declined') return <RecipientDeclined batch={b} />
  const s = summary(b)
  if (!b.paused && (b.transportRecovery || (b.phase === 'ready' && (!b.assigned || !b.windowFits)))) {
    return <RecipientBackup batch={b} send={send} />
  }
  if (!b.paused && (b.phase === 'review' || b.phase === 'ready' || b.phase === 'released')) {
    return <RecipientCapacity batch={b} send={send} />
  }
  if (!b.paused && (b.phase === 'carrying' || b.phase === 'received' || b.phase === 'refused')) {
    return <RecipientReceipt batch={b} send={send} />
  }
  return <Panel title="Temple Community Kitchen">
    {b.paused ? <p>The hotel paused the batch.</p>
      : <p>Reserved {s.approved} items. Confirm receipt only after arrival.</p>}
  </Panel>
}
