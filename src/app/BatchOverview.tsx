import type { Batch, Phase } from '../domain/batch'
import { summary, total } from '../domain/selectors'
import { V5Icon } from '../ui/V5Icon'
import styles from './App.module.css'

const stages = ['Plan', 'Release', 'Pickup', 'Receipt'] as const

const currentStage: Record<Phase, number | null> = {
  estimate: 0, offered: 0, reserved: 0, count: 0, review: 0,
  ready: 1, released: 2, carrying: 3, received: 4, declined: null,
}

const status: Record<Phase, string> = {
  estimate: 'Estimate and match', offered: 'Offer sent', reserved: 'Preparing handover',
  count: 'Recipe review', review: 'Kitchen review', ready: 'Ready for release',
  released: 'Pickup authorized', carrying: 'In transit', received: 'Receipt recorded', declined: 'Declined',
}

export function BatchOverview({ batch }: { batch: Batch }) {
  const stage = currentStage[batch.phase]
  const counted = total(batch.counted)
  const result = summary(batch)
  const held = batch.paused || batch.phase === 'declined'

  return <section className={styles.batchCard} aria-labelledby="batch-status">
    <div aria-live="polite">
      <div className={styles.batchMeta}>
        <span>Batch #{batch.id} · Revision {batch.revision}</span>
        <span className={styles.sampleBadge}>Sample data</span>
      </div>
      <h2 id="batch-status" className={styles.batchStatus} data-held={held}>
        {batch.paused ? 'Paused' : status[batch.phase]}
      </h2>
      {(batch.phase === 'count' || counted > 0) && <p className={styles.batchCounts}>
        {counted} counted · {batch.approved ? result.approved + ' approved' : 'Approval pending'}
      </p>}
      {batch.receipt && <p className={styles.batchCounts}>{result.received} received · {result.unresolved} unresolved</p>}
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
