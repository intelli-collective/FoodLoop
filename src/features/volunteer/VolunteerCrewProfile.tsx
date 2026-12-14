import { useState } from 'react'
import type { Batch } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './VolunteerCrewProfile.module.css'
import { VolunteerRewardRules } from './VolunteerRewards'

export type VolunteerTab = 'runs' | 'crew' | 'rewards' | 'profile'

/**
 * V5 `V6` crew comparison and December mission view.
 * Uses the same `summary(b).mission` total as `VolunteerRewards`.
 */
export function VolunteerCrew({ batch: b }: { batch: Batch }) {
  const s = summary(b)
  const remaining = Math.max(0, 8 - s.mission)

  return (
    <section className={styles.shell} aria-label="Volunteer crew summary">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Rotaract · 12 members</span>
          <h2 className={styles.title}>Crew UoM</h2>
        </div>
        <span className={styles.badge}>V6 · Silver crew</span>
      </header>

      <div className={styles.hero}>
        <h3 className={styles.heroHeading}>
          {s.mission}/8 runs · December mission
        </h3>
        <p className={styles.heroLead}>
          {remaining} more runs this month. Crews are ranked, never people — no incentives for
          speed or quantity.
        </p>
        <div className={styles.metricsRow}>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>18.5 h</span>
            <span className={styles.metricLabel}>Logged · sample</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>92%</span>
            <span className={styles.metricLabel}>Runs kept · 30d</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{s.mission === 6 ? '13/15' : '12/15'}</span>
            <span className={styles.metricLabel}>To Gold level</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Ran this month</h3>
        <div className={styles.initialsRow}>
          {(['SF', 'KD', 'IP', 'RN', '+8'] as const).map(chip => (
            <span key={chip} className={styles.initialChip}>
              {chip}
            </span>
          ))}
        </div>
        <p className={styles.bodyText}>
          <strong>Tuesday slot:</strong> Available · not adopted (Opt-in).
        </p>
        <p className={styles.bodyText}>
          <strong>Open slot · Thursday:</strong> Kept free for newcomers.
        </p>
        <p className={styles.bodyText}>
          <strong>Hours certificate:</strong> Sample · certificate not built in this demo.
        </p>
      </div>
    </section>
  )
}

/**
 * V5 `V8` volunteer profile and sample settings.
 * Strictly read-only: editing settings is not part of this demo.
 */
export function VolunteerProfile({ batch: b }: { batch: Batch }) {
  const [showRules, setShowRules] = useState(false)
  const s = summary(b)
  const handovers = s.mission === 6 ? 13 : 12

  if (showRules) {
    return <VolunteerRewardRules onBack={() => setShowRules(false)} />
  }

  return (
    <section className={styles.shell} aria-label="Volunteer profile">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Sample settings</span>
          <h2 className={styles.title}>Profile</h2>
        </div>
        <span className={styles.badge}>V8 · Verified by Crew UoM</span>
      </header>

      <div className={styles.hero}>
        <div className={styles.profileRow}>
          <div className={styles.avatar} aria-hidden="true">
            SF
          </div>
          <div>
            <h3 className={styles.heroHeading}>Sanduni F.</h3>
            <p className={styles.heroLead}>Crew UoM · Rotaract, University of Moratuwa</p>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>How I travel</h3>
        <p className={styles.bodyText}>
          <strong>Transport:</strong> Motorbike with an insulated bag
        </p>
        <p className={styles.bodyText}>
          <strong>Distance:</strong> Up to 5 km from my route home
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>When I&apos;m free</h3>
        <p className={styles.bodyText}>
          <strong>Availability:</strong> Tue and Thu, 9:30–11:00 pm
        </p>
        <p className={styles.bodyText}>
          <strong>Run offers:</strong> App and SMS · reply within 15 minutes
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>My record</h3>
        <p className={styles.bodyText}>
          <strong>Run credits:</strong> {handovers} safe handovers · crew is Silver (
          {s.mission}/8 runs this month)
        </p>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => setShowRules(true)}
        >
          How points work · Rules, badges and what never earns points
        </button>
        <p className={styles.bodyText}>Editing settings is not part of this demo.</p>
      </div>
    </section>
  )
}

/**
 * V5 volunteer bottom navigation (`Runs`, `Crew`, `Rewards`, `Profile`).
 */
export function VolunteerNav({
  activeTab,
  onSelect,
}: {
  activeTab: VolunteerTab
  onSelect: (tab: VolunteerTab) => void
}) {
  return (
    <nav className={styles.bottomNav} aria-label="Volunteer views">
      {(
        [
          ['runs', 'Runs'],
          ['crew', 'Crew'],
          ['rewards', 'Rewards'],
          ['profile', 'Profile'],
        ] as const
      ).map(([tab, label]) => (
        <button
          key={tab}
          type="button"
          className={`${styles.navBtn} ${activeTab === tab ? styles.navBtnActive : ''}`}
          aria-current={activeTab === tab ? 'page' : undefined}
          onClick={() => onSelect(tab)}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}
