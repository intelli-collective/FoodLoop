import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import { RecipientGuestNotice, RecipientThanks } from './RecipientPostReceipt'
import styles from './RecipientReceipt.module.css'

type CarryingView = 'receive' | 'mismatch' | 'problem'

/**
 * Recipient door-side receipt (`R3`), mismatch (`R3m`), problem selector (`R3c`),
 * partial receipt (`R3n`), damaged-bag incident (`R3d`), clean receipt (`R3b`),
 * and delivery refusal (`R3z`).
 */
export function RecipientReceipt({ batch: b, send }: RoleProps) {
  const s = summary(b)
  const [view, setView] = useState<CarryingView>('receive')

  if (b.phase === 'refused') {
    return (
      <section className={styles.shell} aria-label="Temple Community Kitchen delivery refused">
        <header className={styles.topBar}>
          <div className={styles.kitchenMeta}>
            <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
            <h2 className={styles.title}>Temple Community Kitchen</h2>
          </div>
          <span className={`${styles.badge} ${styles.badgeRefused}`}>R3z · Refused</span>
        </header>

        <div className={`${styles.hero} ${styles.heroRefused}`}>
          <span className={styles.heroTag}>Closed</span>
          <h3 className={styles.heroHeading}>Delivery refused</h3>
          <p className={styles.heroLead}>
            0 accepted · {s.unresolved} unresolved. Bags stay sealed with Sanduni at the side door.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>0</span>
              <span className={styles.metricLabel}>Accepted</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{s.unresolved}</span>
              <span className={styles.metricLabel}>Unresolved</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>0</span>
              <span className={styles.metricLabel}>Penalty</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Custody &amp; follow-up</h3>
          <p className={styles.bodyText}>
            <strong>Custody:</strong> Bags stay sealed with Sanduni at the side door.
          </p>
          <p className={styles.bodyText}>
            <strong>Owner:</strong> Night operator contacts Nuwan (simulated).
          </p>
          <p className={styles.bodyText}>
            <strong>Record:</strong> Refused · no reason required. No extra credit · no penalty.
          </p>
        </div>
      </section>
    )
  }

  if (b.phase === 'carrying' && b.approved) {
    const pastries = b.approved.pastries
    const rolls = b.approved.rolls
    const mismatchTotal = s.approved - 1

    if (view === 'problem') {
      return (
        <section className={styles.shell} aria-label="Temple Community Kitchen report a problem">
          <header className={styles.topBar}>
            <div className={styles.kitchenMeta}>
              <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
              <h2 className={styles.title}>Temple Community Kitchen</h2>
            </div>
            <span className={`${styles.badge} ${styles.badgeAmber}`}>R3c · Problem or refuse</span>
          </header>

          <div className={`${styles.hero} ${styles.heroAmber}`}>
            <span className={styles.heroTag}>Problem or refuse</span>
            <h3 className={styles.heroHeading}>What&apos;s wrong?</h3>
            <p className={styles.heroLead}>
              Tell us now. No one is blamed. Damaged, warm, or unlabelled food: don&apos;t serve
              it — keep it apart until the donor responds.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => send({ type: 'receive', outcome: 'damagedRolls' })}
              >
                Bag 2 seal is open · set aside {rolls} rolls, accept {pastries}
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setView('mismatch')}
              >
                Count is different
              </button>
              <button
                type="button"
                className={styles.dangerBtn}
                onClick={() => send({ type: 'refuseDelivery' })}
              >
                Refuse the whole delivery (no reason needed)
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setView('receive')}
              >
                Back to joint count
              </button>
            </div>
          </div>
        </section>
      )
    }

    if (view === 'mismatch') {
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
                onClick={() => setView('receive')}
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
              onClick={() => setView('mismatch')}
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
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setView('problem')}
            >
              Problem or refuse
            </button>
          </div>
        </div>
      </section>
    )
  }

  if (b.receipt?.outcome === 'damagedRolls') {
    return (
      <section className={styles.shell} aria-label="Temple Community Kitchen incident receipt">
        <header className={styles.topBar}>
          <div className={styles.kitchenMeta}>
            <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
            <h2 className={styles.title}>Temple Community Kitchen</h2>
          </div>
          <span className={`${styles.badge} ${styles.badgeAmber}`}>R3d · Incident receipt</span>
        </header>

        <div className={`${styles.hero} ${styles.heroAmber}`}>
          <span className={styles.heroTag}>Needs follow-up</span>
          <h3 className={styles.heroHeading}>
            Incident #{b.id}-1 · {s.received} accepted, {s.unresolved} disputed
          </h3>
          <p className={styles.heroLead}>
            Bag 1 ({b.receipt.accepted.pastries} pastries) is now your responsibility. Bag 2 (
            {s.unresolved} rolls) is set aside and must not be served.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{s.received}</span>
              <span className={styles.metricLabel}>Accepted</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{s.unresolved}</span>
              <span className={styles.metricLabel}>Disputed</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>~{s.meals}</span>
              <span className={styles.metricLabel}>Est. meals</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Incident follow-up</h3>
          <p className={styles.bodyText}>
            <strong>Owner:</strong> Nuwan (donor) decides collection or disposal.
          </p>
          <p className={styles.bodyText}>
            <strong>Next update:</strong> By 8:00 am Wed · via FoodLoop relay (simulated).
          </p>
          <p className={styles.bodyText}>
            <strong>Shown to:</strong> Nuwan and Sanduni see &ldquo;{s.received} accepted ·{' '}
            {s.unresolved} disputed&rdquo;. Sanduni&apos;s run still counts once.
          </p>
        </div>
        <RecipientThanks batch={b} send={send} />
        <RecipientGuestNotice batch={b} send={send} />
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
      <RecipientThanks batch={b} send={send} />
      <RecipientGuestNotice batch={b} send={send} />
    </section>
  )
}
