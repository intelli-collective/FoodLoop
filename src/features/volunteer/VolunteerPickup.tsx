import { useState } from 'react'
import type { BagId, RoleProps } from '../../domain/batch'
import { canPickup, summary } from '../../domain/selectors'
import styles from './VolunteerPickup.module.css'
import { VolunteerBagHelp } from './VolunteerRecovery'

const BAGS: readonly BagId[] = ['214-1', '214-2']

/**
 * Volunteer dispatch route (`V3`), simulated bag scans (`V4`, `V4b`),
 * and carrying custody confirmation (`V4c`).
 */
export function VolunteerPickup({ batch: b, send }: RoleProps) {
  const [helpOpen, setHelpOpen] = useState(false)
  const s = summary(b)
  const pastries = b.approved?.pastries ?? b.counted.pastries
  const rolls = b.approved?.rolls ?? b.counted.rolls
  const totalItems = pastries + rolls

  if (b.phase === 'released' && helpOpen) {
    return <VolunteerBagHelp batch={b} send={send} onBack={() => setHelpOpen(false)} />
  }

  if (b.phase === 'carrying') {
    return (
      <section className={styles.shell} aria-label="Volunteer carrying batch">
        <header className={styles.topBar}>
          <div className={styles.crewMeta}>
            <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
            <h2 className={styles.title}>Sanduni · Crew UoM</h2>
          </div>
          <span className={`${styles.badge} ${styles.badgeForest}`}>V4c · Carrying</span>
        </header>

        <div className={styles.hero}>
          <span className={styles.heroTag}>On the way</span>
          <h3 className={styles.heroHeading}>You have 2 bags</h3>
          <p className={styles.heroLead}>
            You have both bags. The recipient confirms the count at delivery. Keep bags sealed and
            upright until handover.
          </p>
          <div className={styles.metricsRow}>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>{totalItems}</span>
              <span className={styles.metricLabel}>Items</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>10:40 pm</span>
              <span className={styles.metricLabel}>ETA</span>
            </div>
            <div className={styles.metricBox}>
              <span className={styles.metricValue}>8:00 am</span>
              <span className={styles.metricLabel}>Good until</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Destination &amp; custody</h3>
          <p className={styles.bodyText}>
            <strong>Temple Community Kitchen:</strong> Side door · receives until 11:00 pm.
          </p>
          <p className={styles.bodyText}>
            <strong>Load:</strong> {pastries} pastries · {rolls} rolls. You are responsible until
            the recipient confirms.
          </p>
          <p className={styles.bodyText}>
            <strong>Can&apos;t continue?</strong> Stop safely and call the night operator
            (simulated relay).
          </p>
          <p className={styles.bodyText}>December mission · {s.mission}/8 runs</p>
        </div>
      </section>
    )
  }

  const allScanned = canPickup(b)

  return (
    <section className={styles.shell} aria-label="Volunteer go and bag scan">
      <header className={styles.topBar}>
        <div className={styles.crewMeta}>
          <span className={styles.eyebrow}>Volunteer · Batch #{b.id}</span>
          <h2 className={styles.title}>Sanduni · Crew UoM</h2>
        </div>
        <span className={`${styles.badge} ${allScanned ? styles.badgeForest : styles.badgeAmber}`}>
          {allScanned ? 'V4b · 2 of 2 scanned' : `V3/V4 · ${b.scans.length} of 2 scanned`}
        </span>
      </header>

      <div className={`${styles.hero} ${allScanned ? '' : styles.heroDark}`}>
        <span className={styles.heroTag}>
          {allScanned ? 'Both labels match this release' : 'Go now · Simulated scan'}
        </span>
        <h3 className={styles.heroHeading}>
          {allScanned ? 'Ready for pickup confirmation' : 'Go to the hotel. Verify both bags at pickup.'}
        </h3>
        <p className={styles.heroLead}>
          {allScanned
            ? '2 of 2 bags verified. Confirm pickup to take custody.'
            : 'Pickup not confirmed until both bag identifiers are scanned.'}
        </p>
        <div className={styles.metricsRow}>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{b.scans.length}/2</span>
            <span className={styles.metricLabel}>Scanned</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>3.4 km</span>
            <span className={styles.metricLabel}>12 min</span>
          </div>
          <div className={styles.metricBox}>
            <span className={styles.metricValue}>{totalItems}</span>
            <span className={styles.metricLabel}>Items</span>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>V3 · Dispatch route (simulated directions)</h3>
        <div className={styles.directionPill}>
          400 m · Turn right onto Galle Road · Arrive 10:12 pm
        </div>
        <p className={styles.bodyText}>
          <strong>Pickup:</strong> Harbourview Hotel · Service entrance · ask for Nuwan (by 10:30
          pm).
        </p>
        <p className={styles.bodyText}>
          <strong>Drop-off:</strong> Temple Community Kitchen · Side door · receives until 11:00
          pm.
        </p>
        <p className={styles.bodyText}>
          <strong>Allergens &amp; calls:</strong> Contains wheat, milk, egg, sesame. Donor /
          Recipient / WhatsApp calls are simulated.
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>V4 · Simulated bag scans</h3>
        {BAGS.map((id, idx) => {
          const verified = b.scans.includes(id)
          const detail = idx === 0 ? `${pastries} pastries` : `${rolls} rolls`
          return (
            <div
              key={id}
              className={`${styles.bagRow} ${verified ? styles.bagRowVerified : ''}`}
            >
              <div>
                <div className={styles.bagTitle}>
                  Bag {idx + 1} · #{id}
                </div>
                <div className={styles.bagMeta}>
                  {detail} · {verified ? 'matched' : 'not scanned'}
                </div>
              </div>
              <span className={`${styles.bagBadge} ${verified ? '' : styles.bagBadgePending}`}>
                {verified ? 'Verified' : 'Pending'}
              </span>
            </div>
          )
        })}

        <div className={styles.actions}>
          {BAGS.map((id, i) => (
            <button
              key={id}
              type="button"
              className={styles.secondaryBtn}
              disabled={b.scans.includes(id)}
              onClick={() => send({ type: 'scan', id })}
            >
              {b.scans.includes(id) ? 'Verified' : 'Simulate scan'} · bag {i + 1}
            </button>
          ))}
          <button
            type="button"
            className={styles.primaryBtn}
            disabled={!allScanned}
            onClick={() => send({ type: 'pickup' })}
          >
            Confirm pickup
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => setHelpOpen(true)}
          >
            Problem with a bag or label?
          </button>
        </div>
        <p className={styles.bodyText}>December mission · {s.mission}/8 runs</p>
      </div>
    </section>
  )
}
