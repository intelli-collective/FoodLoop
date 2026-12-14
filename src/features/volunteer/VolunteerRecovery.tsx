import { useState } from 'react'
import type { BagId, RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './VolunteerRecovery.module.css'

/**
 * V5 `V2b` offline state preserving the latest revision through retry.
 */
export function VolunteerOffline({ batch: b, send }: RoleProps) {
  const s = summary(b)
  return (
    <section className={styles.shell} aria-label="Volunteer offline status">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
          <h2 className={styles.title}>Tonight&apos;s run</h2>
        </div>
        <span className={styles.badge}>V2b · Offline</span>
      </header>

      <div className={styles.hero}>
        <span className={styles.heroTag}>Simulated offline</span>
        <h3 className={styles.heroHeading}>No connection. Don&apos;t leave.</h3>
        <p className={styles.heroLead}>
          Last confirmed at Rev {b.revision} ({b.phase}). An old message can never mean Go.
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Check by SMS or relay</h3>
        <p className={styles.bodyText}>
          <strong>Check by SMS:</strong> A &ldquo;GO {b.id}&rdquo; text from FoodLoop also
          authorises leaving (simulated).
        </p>
        <p className={styles.bodyText}>
          <strong>Still unsure?</strong> Call the night operator (simulated relay). A newer
          cancellation always replaces an older message.
        </p>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => send({ type: 'retryConnection' })}
        >
          Try again
        </button>
        <p className={styles.bodyText}>December mission · {s.mission}/8 runs</p>
      </div>
    </section>
  )
}

/**
 * V5 `V2c` cancelled or withdrawn state.
 */
export function VolunteerCancelled({ batch: b }: RoleProps) {
  const s = summary(b)
  return (
    <section className={styles.shell} aria-label="Volunteer cancelled run">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
          <h2 className={styles.title}>Tonight&apos;s run</h2>
        </div>
        <span className={`${styles.badge} ${styles.badgeDanger}`}>V2c · Cancelled</span>
      </header>

      <div className={`${styles.hero} ${styles.heroDanger}`}>
        <span className={styles.heroTag}>Do not depart</span>
        <h3 className={styles.heroHeading}>Cancelled. Stay put.</h3>
        <p className={styles.heroLead}>
          {b.transportRecovery === 'withdrawn'
            ? 'Route withdrawn after release. Cancellations never count against you.'
            : 'The offer or delivery window closed. No alternative fits tonight.'}
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Food stays at Harbourview Hotel</h3>
        <p className={styles.bodyText}>
          Nuwan is told · not donated tonight. Your mission is safe — cancellations never count
          against you.
        </p>
        <p className={styles.bodyText}>
          <strong>Already on the way?</strong> Stop and call the night operator (simulated).
        </p>
        <p className={styles.bodyText}>December mission · {s.mission}/8 runs</p>
      </div>
    </section>
  )
}

/**
 * V5 `V4h` bag help & manual simulated code entry.
 * Disputed, damaged, or wrong-batch bags never count as verified.
 */
export function VolunteerBagHelp({
  batch: b,
  send,
  onBack,
}: RoleProps & { onBack: () => void }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const submitCode = () => {
    const trimmed = code.trim() as BagId
    if (trimmed !== '214-1' && trimmed !== '214-2') {
      setError('Wrong batch or damaged label: hand it back to Nuwan. Cannot verify.')
      return
    }
    if (b.scans.includes(trimmed)) {
      setError('Same bag scanned twice — counts once. Enter or scan the other bag.')
      return
    }
    setError('')
    send({ type: 'scan', id: trimmed })
    setCode('')
  }

  return (
    <section className={styles.shell} aria-label="Volunteer bag help">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
          <h2 className={styles.title}>Bag problem</h2>
        </div>
        <span className={styles.badge}>V4h · Bag help</span>
      </header>

      <div className={styles.hero}>
        <span className={styles.heroTag}>Bag check</span>
        <h3 className={styles.heroHeading}>Don&apos;t take a bag that doesn&apos;t match</h3>
        <p className={styles.heroLead}>
          Pickup stays unconfirmed until both bags match. Every case is recorded with who acted
          and when.
        </p>
      </div>

      <div className={styles.card}>
        <div className={styles.helpItem}>
          <span className={styles.helpTitle}>Label won&apos;t scan (simulated)</span>
          <span className={styles.helpDesc}>
            Nuwan reads the code aloud; you type 214-1 or 214-2 (simulated).
          </span>
          <div className={styles.codeRow}>
            <input
              type="text"
              className={styles.codeInput}
              aria-label="Enter bag code"
              placeholder="e.g. 214-2"
              value={code}
              onChange={e => setCode(e.target.value)}
            />
            <button type="button" className={styles.secondaryBtn} onClick={submitCode}>
              Verify code
            </button>
          </div>
          {error && <p className={styles.errorText}>{error}</p>}
        </div>

        <div className={styles.helpItem}>
          <span className={styles.helpTitle}>Same bag scanned twice</span>
          <span className={styles.helpDesc}>Counts once. Scan the other bag.</span>
        </div>

        <div className={styles.helpItem}>
          <span className={styles.helpTitle}>Wrong batch</span>
          <span className={styles.helpDesc}>Hand it back. Nuwan checks the release.</span>
        </div>

        <div className={styles.helpItem}>
          <span className={styles.helpTitle}>Seal open or damaged</span>
          <span className={styles.helpDesc}>
            Leave it with Nuwan. He re-packs or keeps it. A disputed bag never counts as verified.
          </span>
        </div>

        <button type="button" className={styles.primaryBtn} onClick={onBack}>
          Back to scanning
        </button>
      </div>
    </section>
  )
}
