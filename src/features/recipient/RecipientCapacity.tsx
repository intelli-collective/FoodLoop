import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './RecipientCapacity.module.css'

const CAPACITY_REASONS = ['Shelf full', 'Fridge full', 'Other'] as const

type CapacityReason = (typeof CAPACITY_REASONS)[number]
type ReadyView = 'summary' | 'incoming'

/**
 * Recipient capacity decision (`R2`), approval confirmation (`R2a`/`R2k`),
 * and incoming delivery status (`R2t`) for Temple Community Kitchen.
 */
export function RecipientCapacity({ batch: b, send }: RoleProps) {
  const s = summary(b)
  const [reason, setReason] = useState<CapacityReason>('Shelf full')
  const [readyView, setReadyView] = useState<ReadyView>(b.phase === 'released' ? 'incoming' : 'summary')

  const pastries = b.counted.pastries
  const availableRolls = b.counted.rolls
  const fullTotal = pastries + availableRolls
  const reducedTotal = pastries + 20
  const retainedOnReduced = Math.max(0, availableRolls - 20)
  const isBlocked = b.paused || !b.verified

  if (b.phase === 'review') {
    return (
      <section className={styles.shell} aria-label="Temple Community Kitchen capacity review">
        <header className={styles.topBar}>
          <div className={styles.kitchenMeta}>
            <span className={styles.eyebrow}>Recipient · Mrs Kamala</span>
            <h2 className={styles.title}>Temple Community Kitchen</h2>
          </div>
          <span className={styles.badge}>R2 · Capacity check</span>
        </header>

        <div className={styles.hero}>
          <span className={styles.heroTag}>Tonight&apos;s offer</span>
          <h3 className={styles.heroHeading}>
            How many rolls can you take with the {pastries} pastries?
          </h3>
          <p className={styles.heroLead}>
            Harbourview Hotel counted {pastries} pastries and {availableRolls} rolls ({fullTotal} items total).
            Confirm what fits on your shelves tonight.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{pastries}</span>
              <span className={styles.metricLabel}>Pastries</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{availableRolls}</span>
              <span className={styles.metricLabel}>Rolls offered</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{fullTotal}</span>
              <span className={styles.metricLabel}>Max items</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Changed shelf capacity</h3>
          <div className={styles.assumptionBox}>
            <span className={styles.assumptionTag}>Scenario assumption</span>
            <p className={styles.assumptionText}>
              One cooling shelf expected earlier became unavailable before pickup, reducing evening
              roll space from {availableRolls} to 20 unless overflow space clears.
            </p>
          </div>
          <div className={styles.pillRow} role="group" aria-label="Reduced capacity reason">
            {CAPACITY_REASONS.map(item => (
              <button
                key={item}
                type="button"
                className={`${styles.pillBtn} ${reason === item ? styles.pillBtnActive : ''}`}
                aria-pressed={reason === item}
                onClick={() => setReason(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <p className={styles.bodyText}>
            Selected note: <strong>{reason}</strong>. Taking 20 rolls approves {reducedTotal} items and
            leaves {retainedOnReduced} rolls safely with the hotel.
          </p>
        </div>

        <div className={styles.card}>
          {b.paused ? (
            <p className={styles.notice}>The hotel paused the batch. Approvals are locked until resumed.</p>
          ) : !b.verified ? (
            <p className={styles.notice}>Waiting for hotel count verification before approval unlocks.</p>
          ) : null}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryBtn}
              disabled={isBlocked}
              onClick={() => send({ type: 'approve', rolls: 20 })}
            >
              Take 20 rolls ({reducedTotal} total)
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              disabled={isBlocked}
              onClick={() => send({ type: 'approve', rolls: 24 })}
            >
              Take 24 rolls (all {fullTotal})
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              disabled={b.paused}
              onClick={() => send({ type: 'decline' })}
            >
              Decline tonight
            </button>
          </div>
        </div>
      </section>
    )
  }

  const isReduced = (s.retained ?? 0) > 0
  const activeView: ReadyView = b.phase === 'released' ? 'incoming' : readyView
  const stepIndex = b.phase === 'released' ? 2 : 1

  return (
    <section className={styles.shell} aria-label="Temple Community Kitchen incoming status">
      <header className={styles.topBar}>
        <div className={styles.kitchenMeta}>
          <span className={styles.eyebrow}>Recipient · Mrs Kamala</span>
          <h2 className={styles.title}>Temple Community Kitchen</h2>
        </div>
        <span
          className={`${styles.badge} ${
            activeView === 'incoming' ? styles.badgeForest : styles.badgeAmber
          }`}
        >
          {activeView === 'incoming'
            ? 'R2t · Incoming'
            : isReduced
              ? 'R2a · Take 50'
              : 'R2k · Kept 54'}
        </span>
      </header>

      <div
        className={`${styles.hero} ${
          activeView === 'incoming' ? styles.heroForest : styles.heroAmber
        }`}
      >
        <span className={styles.heroTag}>
          {activeView === 'incoming'
            ? b.phase === 'released'
              ? 'In transit to kitchen'
              : 'Reserved · awaiting release'
            : isReduced
              ? 'Reduced load approved'
              : 'Full load approved'}
        </span>
        <h3 className={styles.heroHeading}>
          {activeView === 'incoming'
            ? `Your ${s.approved} items are ${b.phase === 'released' ? 'on the way' : 'reserved'}`
            : `Approved ${s.approved} items for tonight`}
        </h3>
        <p className={styles.heroLead}>
          {activeView === 'incoming'
            ? 'Confirm receipt only after the volunteer arrives at your door.'
            : isReduced
              ? `${s.retained} rolls stay with the hotel (${reason.toLowerCase()}).`
              : `All ${pastries} pastries and ${b.approved?.rolls ?? availableRolls} rolls are approved with 0 retained.`}
        </p>

        <div className={styles.metricsRow}>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{s.approved}</span>
            <span className={styles.metricLabel}>Approved</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{s.retained}</span>
            <span className={styles.metricLabel}>Kept at hotel</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>~{s.meals}</span>
            <span className={styles.metricLabel}>Est. meals</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Batch progress</h3>
        <div className={styles.steps} aria-label="Delivery progress">
          {(['Offered', 'Approved', 'In transit', 'Received'] as const).map((label, idx) => {
            const stateClass =
              idx < stepIndex
                ? styles.stepBarDone
                : idx === stepIndex
                  ? styles.stepBarActive
                  : ''
            return (
              <div key={label} className={styles.step}>
                <div className={`${styles.stepBar} ${stateClass}`} />
                <span className={styles.stepLabel}>{label}</span>
              </div>
            )
          })}
        </div>
        <p className={styles.bodyText}>
          {b.phase === 'released'
            ? 'Handover unlocked by Harbourview Hotel. Receipt confirmation opens once the batch enters carrying.'
            : `Reserved ${s.approved} items. Confirm receipt only after arrival.`}
        </p>
      </div>

      {b.phase === 'ready' && (
        <nav className={styles.bottomNav} aria-label="Approval and incoming views">
          <button
            type="button"
            className={`${styles.navBtn} ${activeView === 'summary' ? styles.navBtnActive : ''}`}
            onClick={() => setReadyView('summary')}
          >
            Approval summary
          </button>
          <button
            type="button"
            className={`${styles.navBtn} ${activeView === 'incoming' ? styles.navBtnActive : ''}`}
            onClick={() => setReadyView('incoming')}
          >
            Incoming load
          </button>
        </nav>
      )}
    </section>
  )
}
