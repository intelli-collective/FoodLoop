import { useState } from 'react'
import type { Batch } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './VolunteerRewards.module.css'

/**
 * V5 `V5b` fair-by-design points and badge rules.
 */
export function VolunteerRewardRules({ onBack }: { onBack: () => void }) {
  return (
    <section className={styles.shell} aria-label="How points and badges work">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Rewards · Fair by design</span>
          <h2 className={styles.title}>How points work</h2>
        </div>
        <span className={styles.badge}>V5b · Rules</span>
      </header>

      <div className={`${styles.hero} ${styles.heroDark}`}>
        <span className={styles.heroTag}>Fair by design</span>
        <h3 className={styles.heroHeading}>+1 Safe handover</h3>
        <p className={styles.heroLead}>
          Only when the recipient confirms it. Logged pickup-to-receipt time counts for a club
          certificate. December mission · 8 runs shared by everyone in the crew.
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Never earns points</h3>
        <p className={styles.bodyText}>· Carrying more food or riding faster</p>
        <p className={styles.bodyText}>· Food that failed the safety check</p>
        <p className={styles.bodyText}>· Saying no. It never costs you anything.</p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Badges</h3>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Safe Hands</span>
          <span className={styles.rowValue}>5 safe handovers</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Slot Keeper</span>
          <span className={styles.rowValue}>Keep 3 of 4 adopted slots</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Clear Reporter</span>
          <span className={styles.rowValue}>Report 1 problem honestly</span>
        </div>
        <p className={styles.bodyText}>
          Crew levels (illustrative): Bronze 3 · Silver 8 · Gold 15 · Platinum 25 safe handovers,
          all time. Crews are ranked, never people. No cash in this version.
        </p>
        <button type="button" className={styles.secondaryBtn} onClick={onBack}>
          Back
        </button>
      </div>
    </section>
  )
}

/**
 * Volunteer confirmed run recognition (`V5`), zero-credit state (`V7`),
 * and rules sub-view (`V5b`).
 */
export function VolunteerRewards({ batch: b }: { batch: Batch }) {
  const [showRules, setShowRules] = useState(false)
  const s = summary(b)
  const earned = b.phase === 'received' && b.transportRecovery !== 'backupCollected'

  if (showRules) {
    return <VolunteerRewardRules onBack={() => setShowRules(false)} />
  }

  if (!earned) {
    return (
      <section className={styles.shell} aria-label="Volunteer rewards status">
        <header className={styles.topBar}>
          <div className={styles.crewMeta}>
            <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
            <h2 className={styles.title}>Rewards</h2>
          </div>
          <span className={styles.badge}>V7 · No credit yet</span>
        </header>

        <div className={`${styles.hero} ${styles.heroDark}`}>
          <span className={styles.heroTag}>Rewards</span>
          <h3 className={styles.heroHeading}>Nothing new yet</h3>
          <p className={styles.heroLead}>
            {b.transportRecovery === 'backupCollected'
              ? 'Collected by the kitchen’s backup helper. No volunteer run credit applies.'
              : 'Credit arrives only when a recipient confirms a delivery.'}{' '}
            December mission · {s.mission}/8 runs
          </p>
        </div>

        <div className={styles.card}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => setShowRules(true)}
          >
            How points and badges work
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.shell} aria-label="Volunteer run credit earned">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
          <h2 className={styles.title}>Rewards</h2>
        </div>
        <span className={`${styles.badge} ${styles.badgeForest}`}>V5 · +1 run credit</span>
      </header>

      <div className={styles.hero}>
        <span className={styles.heroTag}>Earned when the recipient confirmed</span>
        <h3 className={styles.heroHeading}>+1 run credit</h3>
        <p className={styles.heroLead}>
          Same credit whether or not a thank-you was sent. Missing or damaged items never penalise
          honest reporting.
        </p>
        <div className={styles.metricsRow}>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{s.mission}/8</span>
            <span className={styles.metricLabel}>December mission</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>Silver</span>
            <span className={styles.metricLabel}>12/15 to Gold</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>92%</span>
            <span className={styles.metricLabel}>Crew UoM</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>December mission · Crew UoM</h3>
        <p className={styles.bodyText}>
          5 of 8 → {s.mission} of 8 runs this month (December mission · {s.mission}/8 runs).
        </p>
        <p className={styles.bodyText}>
          <strong>Crew level (illustrative):</strong> Silver · 12 of 15 safe handovers to Gold, all
          time.
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Crew board (sample · crews only)</h3>
        <div className={`${styles.row} ${styles.rowHighlight}`}>
          <span className={styles.rowLabel}>1 · Crew UoM (you)</span>
          <span className={styles.rowValue}>23/25 · 92%</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>2 · Crew Kelaniya</span>
          <span className={styles.rowValue}>17/20 · 85%</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>3 · Crew SJP</span>
          <span className={styles.rowValue}>14/18 · 78%</span>
        </div>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => setShowRules(true)}
        >
          How points and badges work
        </button>
      </div>
    </section>
  )
}
