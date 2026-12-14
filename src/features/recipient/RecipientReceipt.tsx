import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './RecipientReceipt.module.css'

/**
 * Recipient door-side receipt (`R3`), mismatch reconciliation (`R3m`),
 * partial receipt follow-up (`R3n`), and clean receipt (`R3b`).
 */
export function RecipientReceipt({ batch: b, send }: RoleProps) {
  const s = summary(b)
  const [mismatchOpen, setMismatchOpen] = useState(false)

  if (b.phase === 'carrying' && b.approved) {
    const pastries = b.approved.pastries
    const rolls = b.approved.rolls
    const mismatchTotal = s.approved - 1

    if (mismatchOpen) {
      return (
        <section className={styles.shell} aria-label="Temple Community Kitchen count mismatch">
          <header className={styles.topBar}>
            <div className={styles.kitchenMeta}>
              <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
              <h2 className={styles.title}>Temple Community Kitchen</h2>
            </div>
            <span className={`${styles.badge} ${styles.badgeAmber}`}>R3m · Mismatch</span>
          </header>

          <div className={`${styles.hero} ${styles.heroAmber}`}>
            <span className={styles.heroTag}>Count check</span>
            <h3 className={styles.heroHeading}>What did you count?</h3>
            <p className={styles.heroLead}>
              Sample: one roll is missing from Bag 2. The missing roll stays unresolved until the
              donor checks.
            </p>
            <div className={styles.metricsRow}>
              <div className={styles.metricBox}>
                <span className={styles.metricValue}>{mismatchTotal}</span>
                <span className={styles.metricLabel}>Accepted</span>
              </div>
              <div className={styles.metricBox}>
                <span className={styles.metricValue}>1</span>
                <span className={styles.metricLabel}>Unresolved</span>
              </div>
              <div className={styles.metricBox}>
                <span className={styles.metricValue}>{mismatchTotal} + 1</span>
                <span className={styles.metricLabel}>Split total</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Itemised count</h3>
            <div className={styles.splitGrid}>
              <div className={styles.splitBox}>
                <span className={styles.splitLabel}>Pastries (Sent {pastries})</span>
                <span className={styles.splitValue}>{pastries}</span>
              </div>
              <div className={styles.splitBox}>
                <span className={styles.splitLabel}>Rolls (Sent {rolls} · 1 missing)</span>
                <span className={styles.splitValue}>{rolls - 1}</span>
              </div>
            </div>
            <p className={styles.notice}>
              One receipt only; a second tap cannot add another.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => send({ type: 'receive', outcome: 'missingRoll' })}
              >
                Record {mismatchTotal} received · 1 missing
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setMismatchOpen(false)}
              >
                Back to full count
              </button>
            </div>
          </div>
        </section>
      )
    }

    return (
      <section className={styles.shell} aria-label="Temple Community Kitchen receipt check">
        <header className={styles.topBar}>
          <div className={styles.kitchenMeta}>
            <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
            <h2 className={styles.title}>Temple Community Kitchen</h2>
          </div>
          <span className={styles.badge}>R3 · Receive</span>
        </header>

        <div className={styles.hero}>
          <span className={styles.heroTag}>Volunteer at the door</span>
          <h3 className={styles.heroHeading}>Count the {s.approved} items together at the door.</h3>
          <p className={styles.heroLead}>
            2 bags · side door · what arrived? A different count is fine.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{pastries}</span>
              <span className={styles.metricLabel}>Pastries</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{rolls}</span>
              <span className={styles.metricLabel}>Rolls</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{s.approved}</span>
              <span className={styles.metricLabel}>Approved</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Sealed bags</h3>
          <div className={styles.bagRow}>
            <div>
              <div className={styles.bagTitle}>Bag 1 · {pastries} pastries</div>
              <div className={styles.bagMeta}>Sealed · scanned at pickup</div>
            </div>
            <span className={styles.bagBadge}>Bag 1</span>
          </div>
          <div className={styles.bagRow}>
            <div>
              <div className={styles.bagTitle}>Bag 2 · {rolls} rolls</div>
              <div className={styles.bagMeta}>Sealed · scanned at pickup</div>
            </div>
            <span className={styles.bagBadge}>Bag 2</span>
          </div>

          <div className={styles.allergenBox}>
            <span className={styles.allergenTag}>Allergens · Chef Ruwan</span>
            <p className={styles.allergenText}>
              Pastries contain wheat, milk, egg; may contain tree nuts, peanuts, soy, sesame.
              Rolls contain wheat, sesame. Supplied by the donor; FoodLoop does not test food.
            </p>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => send({ type: 'receive', outcome: 'all' })}
            >
              Accept all {s.approved}
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => send({ type: 'receive', outcome: 'missingRoll' })}
            >
              One roll missing · accept {mismatchTotal}
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setMismatchOpen(true)}
            >
              Count is different
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => send({ type: 'receive', outcome: 'damagedRolls' })}
            >
              Bag 2 damaged · set aside {rolls} rolls
            </button>
          </div>
        </div>
      </section>
    )
  }

  const hasUnresolved = (s.unresolved ?? 0) > 0

  return (
    <section className={styles.shell} aria-label="Temple Community Kitchen receipt recorded">
      <header className={styles.topBar}>
        <div className={styles.kitchenMeta}>
          <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
          <h2 className={styles.title}>Temple Community Kitchen</h2>
        </div>
        <span
          className={`${styles.badge} ${hasUnresolved ? styles.badgeAmber : styles.badgeForest}`}
        >
          {hasUnresolved ? 'R3n · Partial receipt' : 'R3b · Received'}
        </span>
      </header>

      <div className={`${styles.hero} ${hasUnresolved ? styles.heroAmber : styles.heroForest}`}>
        <span className={styles.heroTag}>
          {hasUnresolved ? 'Waiting for donor check' : 'Receipt recorded'}
        </span>
        <h3 className={styles.heroHeading}>
          {hasUnresolved
            ? `${s.received} accepted · ${s.unresolved} unresolved`
            : `${s.received} accepted · service pending`}
        </h3>
        <p className={styles.heroLead}>
          {hasUnresolved
            ? `Accepted items are now your responsibility. ${s.unresolved} unresolved item awaits the hotel count check.`
            : 'Receipt recorded. Service pending — keep chilled until distribution.'}
        </p>

        <div className={styles.metricsRow}>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{s.received}</span>
            <span className={styles.metricLabel}>Accepted</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{s.unresolved}</span>
            <span className={styles.metricLabel}>Unresolved</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>~{s.meals}</span>
            <span className={styles.metricLabel}>Est. meals</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>
          {hasUnresolved ? 'Discrepancy follow-up' : 'Storage & food safety'}
        </h3>
        {hasUnresolved ? (
          <>
            <p className={styles.bodyText}>
              <strong>Follow-up:</strong> Harbourview Hotel and Sanduni see the same record (
              {s.received} accepted, {s.unresolved} unresolved). Reporting discrepancies is never
              penalised, and volunteer run credit still counts.
            </p>
            <p className={styles.notice}>
              One receipt recorded. Double tapping or refreshing keeps this single receipt.
            </p>
          </>
        ) : (
          <>
            <p className={styles.bodyText}>
              Keep chilled until service. Open Guest notice when you know the service time.
            </p>
            <div className={styles.allergenBox}>
              <span className={styles.allergenTag}>Allergens · Chef Ruwan</span>
              <p className={styles.allergenText}>
                Pastries contain wheat, milk, egg; may contain tree nuts, peanuts, soy, sesame.
                Rolls contain wheat, sesame. Supplied by the donor; FoodLoop does not test food.
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
