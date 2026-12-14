import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './RecipientBackup.module.css'

/**
 * Recipient backup self-collection (`R2b`), awaiting collection (`R2w`),
 * and failed/no-transport outcome (`R2x`) for Temple Community Kitchen.
 */
export function RecipientBackup({ batch: b, send }: RoleProps) {
  const s = summary(b)
  const recovery = b.transportRecovery

  if (recovery === 'backupFailed') {
    return (
      <section className={styles.shell} aria-label="Temple Community Kitchen not donated">
        <header className={styles.topBar}>
          <div className={styles.kitchenMeta}>
            <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
            <h2 className={styles.title}>Temple Community Kitchen</h2>
          </div>
          <span className={`${styles.badge} ${styles.badgeClosed}`}>R2x · Not donated</span>
        </header>

        <div className={`${styles.hero} ${styles.heroClosed}`}>
          <span className={styles.heroTag}>Closed</span>
          <h3 className={styles.heroHeading}>Not donated · retained by the hotel</h3>
          <p className={styles.heroLead}>
            No transport or backup collection completed before cutoff. 0 items delivered.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>0</span>
              <span className={styles.metricLabel}>Delivered</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>0</span>
              <span className={styles.metricLabel}>Volunteer runs</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>0</span>
              <span className={styles.metricLabel}>Penalty</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Outcome summary</h3>
          <p className={styles.bodyText}>
            <strong>Donor:</strong> Nuwan sees the same status and keeps the food at Harbourview
            Hotel.
          </p>
          <p className={styles.bodyText}>
            <strong>Volunteer:</strong> No run · no credit change.
          </p>
          <p className={styles.bodyText}>
            <strong>You:</strong> No penalty and no reason needed.
          </p>
        </div>
      </section>
    )
  }

  if (recovery === 'backupCollected') {
    return (
      <section className={styles.shell} aria-label="Temple Community Kitchen backup collected">
        <header className={styles.topBar}>
          <div className={styles.kitchenMeta}>
            <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
            <h2 className={styles.title}>Temple Community Kitchen</h2>
          </div>
          <span className={`${styles.badge} ${styles.badgeForest}`}>Backup collected</span>
        </header>

        <div className={`${styles.hero} ${styles.heroForest}`}>
          <span className={styles.heroTag}>Self-collection complete</span>
          <h3 className={styles.heroHeading}>{s.received} items collected by your helper</h3>
          <p className={styles.heroLead}>
            Morning backup collection finished before the 8:00 am cutoff. Volunteer pickup was
            not needed and no volunteer run credit applies.
          </p>
        </div>
      </section>
    )
  }

  if (recovery === 'backupPending') {
    return (
      <section className={styles.shell} aria-label="Temple Community Kitchen awaiting collection">
        <header className={styles.topBar}>
          <div className={styles.kitchenMeta}>
            <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
            <h2 className={styles.title}>Temple Community Kitchen</h2>
          </div>
          <span className={styles.badge}>R2w · Awaiting collection</span>
        </header>

        <div className={styles.hero}>
          <span className={styles.heroTag}>Waiting</span>
          <h3 className={styles.heroHeading}>Awaiting collection by 7:30 am</h3>
          <p className={styles.heroLead}>
            Custody stays with Harbourview Hotel (donor) until handover at the service entrance.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{s.approved}</span>
              <span className={styles.metricLabel}>Reserved</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>#{b.id}</span>
              <span className={styles.metricLabel}>Batch code</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>0</span>
              <span className={styles.metricLabel}>Volunteer runs</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Collection details</h3>
          <p className={styles.bodyText}>
            <strong>Next step:</strong> Your helper shows code {b.id} at the service entrance.
          </p>
          <p className={styles.bodyText}>
            <strong>Receipt:</strong> Recorded only when you count it on arrival.
          </p>
          <p className={styles.bodyText}>
            <strong>Credit:</strong> None · no volunteer run.
          </p>
          <div className={styles.assumptionBox}>
            <span className={styles.assumptionTag}>Sample morning window</span>
            <p className={styles.assumptionText}>
              Morning collection by 7:30 am (cutoff 8:00 am, never extended) is a simulated
              schedule example.
            </p>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => send({ type: 'finishBackupCollection', outcome: 'collected' })}
            >
              Confirm backup collected
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => send({ type: 'finishBackupCollection', outcome: 'failed' })}
            >
              We can&apos;t collect after all
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.shell} aria-label="Temple Community Kitchen backup plan">
      <header className={styles.topBar}>
        <div className={styles.kitchenMeta}>
          <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
          <h2 className={styles.title}>Temple Community Kitchen</h2>
        </div>
        <span className={styles.badge}>R2b · Backup plan</span>
      </header>

      <div className={styles.hero}>
        <span className={styles.heroTag}>Backup plan</span>
        <h3 className={styles.heroHeading}>No volunteer tonight. Your backup applies.</h3>
        <p className={styles.heroLead}>
          Harbourview Hotel · service entrance · show batch code {b.id} (3.4 km).
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Sample morning collection window</h3>
        <div className={styles.steps} aria-label="Backup collection progress">
          {(['Reserved', 'Ready at hotel', 'Collected', 'Received'] as const).map((label, idx) => (
            <div key={label} className={styles.step}>
              <div
                className={`${styles.stepBar} ${
                  idx === 0 ? styles.stepBarDone : idx === 1 ? styles.stepBarActive : ''
                }`}
              />
              <span className={styles.stepLabel}>{label}</span>
            </div>
          ))}
        </div>
        <div className={styles.assumptionBox}>
          <span className={styles.assumptionTag}>Sample schedule &amp; cutoff</span>
          <p className={styles.assumptionText}>
            Collect by 7:30 am · Good until 8:00 am · never extended. Until you collect, the hotel
            keeps the food chilled and stays responsible. No volunteer credit applies.
          </p>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => send({ type: 'requestBackupCollection' })}
          >
            Confirm · we&apos;ll collect by 7:30 am
          </button>
        </div>
      </div>
    </section>
  )
}
