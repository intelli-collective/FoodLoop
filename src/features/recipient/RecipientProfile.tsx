import type { Batch } from '../../domain/batch'
import styles from './RecipientProfile.module.css'

export type RecipientTab = 'offers' | 'deliveries' | 'profile'

/**
 * V5 `R6` empty deliveries view before a batch is received or refused.
 */
export function RecipientEmptyDeliveries({
  batch: b,
  onBackToOffer,
}: {
  batch: Batch
  onBackToOffer: () => void
}) {
  return (
    <section className={styles.shell} aria-label="Temple Community Kitchen deliveries">
      <header className={styles.topBar}>
        <div className={styles.kitchenMeta}>
          <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
          <h2 className={styles.title}>Deliveries</h2>
        </div>
        <span className={styles.badge}>R6 · Empty</span>
      </header>

      <div className={styles.hero}>
        <h3 className={styles.heroHeading}>No deliveries yet</h3>
        <p className={styles.heroLead}>
          Batch #{b.id} is{' '}
          {b.phase === 'ready' || b.phase === 'released'
            ? 'reserved, not released'
            : 'in progress'}
          . Receipts and thanks appear here after it arrives.
        </p>
      </div>

      <div className={styles.card}>
        <button type="button" className={styles.primaryBtn} onClick={onBackToOffer}>
          Back to the offer
        </button>
      </div>
    </section>
  )
}

/**
 * V5 `R7` kitchen profile and sample settings.
 * Strictly read-only: visiting the profile never changes receipt, guest, or approval state.
 */
export function RecipientProfile({
  batch: b,
  onOpenSms,
}: {
  batch: Batch
  onOpenSms?: () => void
}) {
  return (
    <section className={styles.shell} aria-label="Temple Community Kitchen profile">
      <header className={styles.topBar}>
        <div className={styles.kitchenMeta}>
          <span className={styles.eyebrow}>Sample settings</span>
          <h2 className={styles.title}>Profile</h2>
        </div>
        <span className={styles.badge}>R7 · Verified recipient</span>
      </header>

      <div className={styles.hero}>
        <div className={styles.profileRow}>
          <div className={styles.avatar} aria-hidden="true">
            TK
          </div>
          <div>
            <h3 className={styles.heroHeading}>Temple Community Kitchen</h3>
            <p className={styles.heroLead}>Colombo 10 · contact Mrs Kamala</p>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Receiving</h3>
        <p className={styles.bodyText}>
          <strong>Usual receiving window:</strong> 10:15–11:00 pm · side door
        </p>
        <p className={styles.bodyText}>
          <strong>Storage:</strong> Shelf for about 30 pastries and 20 rolls · one fridge
        </p>
        <div className={styles.assumptionBox}>
          <span className={styles.assumptionTag}>Capacity explanation</span>
          <p className={styles.assumptionText}>
            The provisional 25-roll capacity assumed an extra cooling shelf; when that shelf
            became unavailable, evening roll capacity dropped to the 20-roll choice.
          </p>
        </div>
        <p className={styles.bodyText}>
          <strong>Food we accept:</strong> Vegetarian · eggs are fine
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>If no volunteer comes</h3>
        <p className={styles.bodyText}>
          <strong>Default backup:</strong> Hotel keeps it chilled · we collect by 7:30 am
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Tools</h3>
        <p className={styles.bodyText}>
          <strong>Guest notice:</strong>{' '}
          {b.phase === 'received'
            ? 'Ready on your receipt screen after delivery.'
            : 'Available after a delivery is received.'}
        </p>
        {onOpenSms ? (
          <button type="button" className={styles.secondaryBtn} onClick={onOpenSms}>
            SMS mode · Use FoodLoop from a basic phone
          </button>
        ) : (
          <p className={styles.bodyText}>
            <strong>SMS mode:</strong> Use FoodLoop from a basic phone
          </p>
        )}
      </div>
    </section>
  )
}

/**
 * V5 recipient bottom navigation (`Offers`, `Deliveries`, `Profile`).
 */
export function RecipientNav({
  activeTab,
  onSelect,
}: {
  activeTab: RecipientTab
  onSelect: (tab: RecipientTab) => void
}) {
  return (
    <nav className={styles.bottomNav} aria-label="Recipient views">
      {(
        [
          ['offers', 'Offers'],
          ['deliveries', 'Deliveries'],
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
