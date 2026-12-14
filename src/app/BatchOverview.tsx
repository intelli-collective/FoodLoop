import type { Batch, Phase } from '../domain/batch'
import { deliveryFollowUp, summary, total } from '../domain/selectors'
import { V5Icon } from '../ui/V5Icon'
import styles from './App.module.css'

const stages = ['Plan', 'Release', 'Pickup', 'Receipt'] as const

const currentStage: Record<Phase, number | null> = {
  estimate: 0, offered: 0, reserved: 0, count: 0, review: 0,
  ready: 1, released: 2, carrying: 3, received: 4, refused: null, declined: null,
}

const status: Record<Phase, string> = {
  estimate: 'Estimate and match', offered: 'Offer sent', reserved: 'Preparing handover',
  count: 'Recipe review', review: 'Kitchen review', ready: 'Ready for release',
  released: 'Pickup authorized', carrying: 'In transit', received: 'Receipt recorded',
  refused: 'Delivery refused', declined: 'Declined',
}

export function BatchOverview({ batch }: { batch: Batch }) {
  const stage = currentStage[batch.phase]
  const counted = total(batch.counted)
  const result = summary(batch)
  const followUp = deliveryFollowUp(batch)
  const transportBlocked = batch.transportRecovery && batch.transportRecovery !== 'backupCollected'
  const held = batch.paused || batch.phase === 'declined' || followUp !== null || !!transportBlocked
  const title = transportBlocked ? 'Transport needs attention'
    : batch.phase === 'received' && followUp ? 'Receipt needs follow-up' : status[batch.phase]

  return <section className={styles.batchCard} aria-labelledby="batch-status">
    <div aria-live="polite">
      <div className={styles.batchMeta}>
        <span>Batch #{batch.id} · Revision {batch.revision}</span>
        <span className={styles.sampleBadge}>Sample data</span>
      </div>
      <h2 id="batch-status" className={styles.batchStatus} data-held={held}>
        {batch.paused ? 'Paused' : title}
      </h2>
      {(batch.phase === 'count' || counted > 0) && <p className={styles.batchCounts}>
        {counted} counted · {batch.approved ? result.approved + ' approved' : 'Approval pending'}
      </p>}
      {batch.receipt && <p className={styles.batchCounts}>{result.received} received · {result.unresolved} unresolved</p>}
      {followUp?.owner === 'operator' && <p className={styles.batchCounts}>The volunteer keeps the bags. The night operator follows up with the donor.</p>}
      {followUp?.custody === 'recipient' && <p className={styles.batchCounts}>The recipient sets aside the disputed bag. The donor decides collection or disposal.</p>}
      {followUp?.custody === 'unconfirmed' && <p className={styles.batchCounts}>The donor follows up on the missing item.</p>}
    </div>
    {stage !== null && <ol className={styles.stageTrack} aria-label="Donation progress">
      {stages.map((name, index) => <li key={name} aria-current={index === stage ? 'step' : undefined}
        data-step={index < stage ? 'complete' : index === stage ? 'current' : 'upcoming'}>
        <span className={styles.stageDot} aria-hidden="true">
          {index < stage && <V5Icon name="check" size={12} />}
        </span>
        <span>{name}</span>
        <span className={styles.visuallyHidden}>{index < stage ? ', completed' : index > stage ? ', upcoming' : ''}</span>
      </li>)}
    </ol>}
  </section>
}
