import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './VolunteerRouteWait.module.css'

const HOLD_KEY = 'foodloop:v1:214:volunteer-hold'

function readHold(): boolean {
  try {
    return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(HOLD_KEY) === '1'
  } catch {
    return false
  }
}

function writeHold(held: boolean) {
  try {
    if (typeof sessionStorage !== 'undefined') {
      if (held) sessionStorage.setItem(HOLD_KEY, '1')
      else sessionStorage.removeItem(HOLD_KEY)
    }
  } catch {
    // ignore storage failures in restricted contexts
  }
}

/**
 * Volunteer route offer (`V1`), updates (`V1b`), provisional wait (`V2`),
 * and post-approval quantity-updated release wait (`V2r`).
 */
export function VolunteerRouteWait({ batch: b }: RoleProps) {
  const s = summary(b)
  const [held, setHeld] = useState<boolean>(() => readHold())
  const [view, setView] = useState<'run' | 'updates'>('run')

  const toggleHold = (next: boolean) => {
    setHeld(next)
    writeHold(next)
  }

  const isApproved = b.phase === 'ready' && b.approved
  const approvedTotal = s.approved ?? b.counted.pastries + b.counted.rolls

  if (view === 'updates') {
    return (
      <section className={styles.shell} aria-label="Volunteer route updates">
        <header className={styles.topBar}>
          <div className={styles.crewMeta}>
            <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
            <h2 className={styles.title}>Sanduni · Crew UoM</h2>
          </div>
          <span className={styles.badge}>V1b · Updates</span>
        </header>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Now</h3>
          <div className={styles.updateRow}>
            <span className={styles.updateTitle}>New run · Batch #{b.id}</span>
            <span className={styles.updateMeta}>
              Pickup 10:00–10:30 pm · 12 min off your route · {held ? 'held' : 'not held yet'}
            </span>
          </div>
          <button
            type="button"
            className={styles.primaryBtn}
            disabled={held || b.paused}
            onClick={() => toggleHold(true)}
          >
            {held ? 'Offer held' : 'Hold this run'}
          </button>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Earlier · sample batches</h3>
          <div className={styles.updateRow}>
            <span className={styles.updateTitle}>Batch #206 · delivered 35 items</span>
            <span className={styles.updateMeta}>Temple Community Kitchen confirmed · Dec 6</span>
          </div>
          <div className={styles.updateRow}>
            <span className={styles.updateTitle}>Batch #198 · delivered 22 items</span>
            <span className={styles.updateMeta}>Temple Community Kitchen confirmed · Dec 1</span>
          </div>
          <p className={styles.bodyText}>December mission · {s.mission}/8 runs</p>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="Volunteer offer views">
          <button
            type="button"
            role="tab"
            aria-selected={false}
            className={styles.tabBtn}
            onClick={() => setView('run')}
          >
            Route &amp; wait
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={true}
            className={`${styles.tabBtn} ${styles.tabBtnActive}`}
            onClick={() => setView('updates')}
          >
            Updates
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.shell} aria-label="Volunteer route offer and release wait">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
          <h2 className={styles.title}>Sanduni · Crew UoM</h2>
        </div>
        <span className={`${styles.badge} ${b.paused || isApproved ? styles.badgeAmber : ''}`}>
          {b.paused
            ? 'Paused · Wait'
            : isApproved
              ? 'V2r · Wait release'
              : held
                ? 'V2 · Held'
                : 'V1 · New run'}
        </span>
      </header>

      <div className={`${styles.hero} ${b.paused || isApproved ? styles.heroAmber : ''}`}>
        <span className={styles.heroTag}>
          {b.paused
            ? 'Batch paused'
            : isApproved
              ? 'Waiting · Rev ' + b.revision
              : held
                ? 'Held · Waiting'
                : 'New run · tonight'}
        </span>
        <h3 className={styles.heroHeading}>
          {b.paused
            ? 'Batch paused by Nuwan. Stay put.'
            : isApproved
              ? 'Load changed. Still wait.'
              : held
                ? 'Held. Don’t leave yet.'
                : 'Hi, Sanduni · 12 min detour'}
        </h3>
        <p className={styles.heroLead}>
          Wait. Do not leave until Nuwan releases the batch.{' '}
          {isApproved && b.approved
            ? `Approved load: ${approvedTotal} items (${b.approved.pastries} pastries · ${b.approved.rolls} rolls).`
            : 'Hotel counts before final release; departure and scans stay locked.'}
        </p>

        <div className={styles.metricsRow}>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>
              {isApproved ? `${approvedTotal} items` : '2 bags'}
            </span>
            <span className={styles.metricLabel}>
              {isApproved ? 'Approved' : 'Estimate only'}
            </span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>3.4 km</span>
            <span className={styles.metricLabel}>12 min detour</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>8:00 am</span>
            <span className={styles.metricLabel}>Good until</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Route &amp; windows</h3>
        <div className={styles.mapBox}>
          <svg
            viewBox="0 0 360 120"
            className={styles.mapSvg}
            role="img"
            aria-label="Route map from Harbourview Hotel to Temple Community Kitchen, 3.4 km, 12 minute detour"
          >
            <rect width="360" height="120" fill="#E9F2EC" />
            <path d="M0 95 Q110 85 190 60 T360 30" stroke="#C7DDD0" strokeWidth="14" fill="none" />
            <path
              d="M48 84 C120 84 150 42 304 38"
              stroke="#0B3D2E"
              strokeWidth="4"
              strokeDasharray="7 5"
              fill="none"
            />
            <circle cx="48" cy="84" r="9" fill="#0B3D2E" />
            <circle cx="304" cy="38" r="9" fill="#D98218" />
            <text x="20" y="108" fontSize="11" fontWeight="700" fill="#13251C">
              Harbourview Hotel
            </text>
            <text x="198" y="22" fontSize="11" fontWeight="700" fill="#13251C">
              Temple Kitchen
            </text>
            <rect x="132" y="48" width="96" height="22" rx="11" fill="#0B3D2E" />
            <text x="180" y="63" fontSize="10" fontWeight="700" fill="#FFFFFF" textAnchor="middle">
              12 min detour
            </text>
          </svg>
        </div>
        <p className={styles.bodyText}>
          <strong>Pickup:</strong> Harbourview Hotel · 10:00–10:30 pm · free by ~11:00 pm.
        </p>
        <p className={styles.bodyText}>
          <strong>Drop-off:</strong> Temple Community Kitchen · receives 10:15–11:00 pm.
        </p>
        <p className={styles.bodyText}>
          <strong>Carrying assumptions:</strong>{' '}
          {isApproved && b.approved
            ? `${approvedTotal} items in 2 bags (${b.approved.pastries} pastries · ${b.approved.rolls} rolls · good until 8:00 am Wed).`
            : 'About 2 bags (estimate only; final amount after hotel count). Contains wheat, milk, egg, sesame.'}
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Release progress</h3>
        <div className={styles.steps} aria-label="Volunteer release steps">
          {(['Held', 'Count', 'Accepted', 'Release', 'Go'] as const).map((label, idx) => {
            const done = (idx === 0 && (held || isApproved)) || (idx <= 2 && isApproved)
            const active = !done && ((idx === 1 && held && !isApproved) || (idx === 3 && isApproved))
            return (
              <div key={label} className={styles.step}>
                <div
                  className={`${styles.stepBar} ${
                    done ? styles.stepBarDone : active ? styles.stepBarActive : ''
                  }`}
                />
                <span className={styles.stepLabel}>{label}</span>
              </div>
            )
          })}
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            disabled={held || b.paused}
            onClick={() => toggleHold(true)}
          >
            {held ? 'Run held · awaiting release' : 'Hold this run'}
          </button>
          {held && (
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => toggleHold(false)}
            >
              Release hold
            </button>
          )}
        </div>
        <p className={styles.bodyText}>December mission · {s.mission}/8 runs</p>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Volunteer offer views">
        <button
          type="button"
          role="tab"
          aria-selected={true}
          className={`${styles.tabBtn} ${styles.tabBtnActive}`}
          onClick={() => setView('run')}
        >
          Route &amp; wait
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={false}
          className={styles.tabBtn}
          onClick={() => setView('updates')}
        >
          Updates
        </button>
      </div>
    </section>
  )
}
