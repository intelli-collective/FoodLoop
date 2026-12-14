import { useState, type ReactNode } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { RecipientBackup } from './RecipientBackup'
import { RecipientCapacity } from './RecipientCapacity'
import { RecipientDeclined, RecipientOffer } from './RecipientOffer'
import { RecipientSms } from './RecipientPostReceipt'
import {
  RecipientEmptyDeliveries,
  RecipientNav,
  RecipientProfile,
  type RecipientTab,
} from './RecipientProfile'
import { RecipientReceipt } from './RecipientReceipt'

// Expose the M3 R4 board through the shell's optional recipient SMS route.
export { RecipientSms as SmsEntry } from './RecipientPostReceipt'

export default function Recipient({ batch: b, send }: RoleProps) {
  const [tab, setTab] = useState<RecipientTab>('offers')
  const [smsPreview, setSmsPreview] = useState(false)
  const s = summary(b)

  const selectTab = (next: RecipientTab) => {
    setTab(next)
    setSmsPreview(false)
  }

  let body: ReactNode
  if (tab === 'deliveries') {
    body =
      b.phase === 'received' || b.phase === 'refused' ? (
        <RecipientReceipt batch={b} send={send} />
      ) : (
        <RecipientEmptyDeliveries batch={b} onBackToOffer={() => selectTab('offers')} />
      )
  } else if (tab === 'profile') {
    body = smsPreview ? (
      <>
        <RecipientSms batch={b} send={send} />
        <div style={{ maxWidth: 440, margin: '8px auto 0', padding: '0 14px' }}>
          <button type="button" className="secondary" onClick={() => setSmsPreview(false)}>
            Back to profile
          </button>
        </div>
      </>
    ) : (
      <RecipientProfile batch={b} onOpenSms={() => setSmsPreview(true)} />
    )
  } else if (b.phase === 'offered') {
    body = <RecipientOffer batch={b} send={send} />
  } else if (b.phase === 'declined') {
    body = <RecipientDeclined batch={b} />
  } else if (
    !b.paused &&
    (b.transportRecovery || (b.phase === 'ready' && (!b.assigned || !b.windowFits)))
  ) {
    body = <RecipientBackup batch={b} send={send} />
  } else if (!b.paused && (b.phase === 'review' || b.phase === 'ready' || b.phase === 'released')) {
    body = <RecipientCapacity batch={b} send={send} />
  } else if (!b.paused && (b.phase === 'carrying' || b.phase === 'received' || b.phase === 'refused')) {
    body = <RecipientReceipt batch={b} send={send} />
  } else {
    body = (
      <Panel title="Temple Community Kitchen">
        {b.paused ? (
          <p>The hotel paused the batch.</p>
        ) : (
          <p>Reserved {s.approved} items. Confirm receipt only after arrival.</p>
        )}
      </Panel>
    )
  }

  return (
    <>
      {body}
      <RecipientNav activeTab={tab} onSelect={selectTab} />
    </>
  )
}
