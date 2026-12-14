import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import styles from './RecipientPostReceipt.module.css'

/**
 * V5 `R3t` optional thank-you note after receipt.
 * Nothing is pre-selected; skipping sends no message.
 */
export function RecipientThanks({
  batch: b,
  send,
  onSkip,
}: RoleProps & { onSkip?: () => void }) {
  const [skipped, setSkipped] = useState(false)

  if (b.phase !== 'received') {
    return null
  }

  return (
    <div className={styles.card} aria-label="Optional thank-you">
      <h3 className={styles.cardTitle}>R3t · Send a short note?</h3>
      <p className={styles.bodyText}>
        Optional. Nothing is pre-selected; nothing about guests is shared.
      </p>

      {b.thanks ? (
        <p className={styles.bodyText}>
          <strong>Sent:</strong>{' '}
          {b.thanks === 'receivedSafely'
            ? '“Thank you, received safely.” (To Nuwan and Sanduni)'
            : '“Thank you for the late run.” (To Sanduni only)'}
        </p>
      ) : skipped ? (
        <p className={styles.bodyText}>
          <strong>Skipped:</strong> No thank-you message sent.
        </p>
      ) : (
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => send({ type: 'sendThanks', choice: 'receivedSafely' })}
          >
            “Thank you, received safely.” · To Nuwan and Sanduni
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => send({ type: 'sendThanks', choice: 'lateRun' })}
          >
            “Thank you for the late run.” · To Sanduni only
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => {
              setSkipped(true)
              onSkip?.()
            }}
          >
            Skip · No message
          </button>
        </div>
      )}
    </div>
  )
}

/**
 * V5 `R5` guest notice draft & `R5s` shared notice (Print only OR SMS 24 opted-in).
 * Only available after a delivery is received.
 */
export function RecipientGuestNotice({ batch: b, send }: RoleProps) {
  if (b.phase !== 'received') {
    return null
  }

  if (b.noticeChannel) {
    return (
      <div className={styles.card} aria-label="Guest notice shared">
        <h3 className={styles.cardTitle}>R5s · Notice ready (simulated)</h3>
        {b.noticeChannel === 'print' ? (
          <p className={styles.bodyText}>
            <strong>Print:</strong> A4 notice, large type.
          </p>
        ) : (
          <p className={styles.bodyText}>
            <strong>SMS:</strong> 24 opted-in numbers · simulated, nothing was sent.
          </p>
        )}
        <p className={styles.bodyText}>
          <strong>Privacy:</strong> No guest names or photos are stored.
        </p>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => send({ type: 'withdrawGuestNotice' })}
        >
          Change or withdraw notice
        </button>
      </div>
    )
  }

  return (
    <div className={styles.card} aria-label="Guest notice draft">
      <h3 className={styles.cardTitle}>R5 · Guest notice (sample)</h3>
      <p className={styles.bodyText}>
        Breakfast · 7:30 am Wed · side door. Guests never need an account, proof of need, or a
        photo.
      </p>
      <div className={styles.allergenBox}>
        <span className={styles.allergenTag}>Complete per-item allergens</span>
        <p className={styles.allergenText}>
          Free bakery food at breakfast, 7:30 am, side door. Pastries contain wheat, milk, egg
          and may contain tree nuts, peanuts, soy, sesame. Rolls contain wheat, sesame. Ask staff
          about allergens.
        </p>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => send({ type: 'prepareGuestNotice', channel: 'print' })}
        >
          Print only
        </button>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() => send({ type: 'prepareGuestNotice', channel: 'sms' })}
        >
          SMS 24 opted-in
        </button>
      </div>
    </div>
  )
}

/**
 * V5 `R4` simulated SMS mode for recipients with a basic phone (`#/recipient/sms`).
 */
export function RecipientSms({ batch: b }: RoleProps) {
  return (
    <section className={styles.shell} aria-label="Recipient SMS mode">
      <header className={styles.topBar}>
        <div className={styles.kitchenMeta}>
          <span className={styles.eyebrow}>Recipient · Batch #{b.id}</span>
          <h2 className={styles.title}>Temple Community Kitchen</h2>
        </div>
        <span className={`${styles.badge} ${styles.badgeForest}`}>R4 · SMS mode</span>
      </header>

      <div className={`${styles.hero} ${styles.heroForest}`}>
        <span className={styles.heroTag}>SMS mode</span>
        <h3 className={styles.heroHeading}>Same decisions by text</h3>
        <p className={styles.heroLead}>
          For a recipient with a basic phone. Simulated; nothing is sent.
        </p>
      </div>

      <div className={styles.card}>
        <div className={styles.smsCard}>
          <div className={styles.smsHeader}>
            <span>1 · Plan</span>
            <span>5:00 pm</span>
          </div>
          <p className={styles.smsQuote}>
            #{b.id} Harbourview offers up to 30 pastries + 25 rolls tonight. Arrive 10:15–11:00 pm.
            Reply 1 YES, 2 LESS, 3 NO, 9 HELP
          </p>
          <p className={styles.bodyText}>
            2 LESS → a person calls to set a lower limit. 3 NO needs no reason.
          </p>
        </div>

        <div className={styles.smsCard}>
          <div className={styles.smsHeader}>
            <span>2 · Change</span>
            <span>9:45 pm</span>
          </div>
          <p className={styles.smsQuote}>
            #{b.id} FINAL 30 pastries + 24 rolls, good until 8am. Reply 1 all 54, 2 call me to
            change, 3 NO
          </p>
          <p className={styles.bodyText}>Replies only count for this stage and batch.</p>
        </div>

        <div className={styles.smsCard}>
          <div className={styles.smsHeader}>
            <span>3 · Received</span>
            <span>after arrival</span>
          </div>
          <p className={styles.smsQuote}>
            #{b.id} Volunteer has {b.approved ? b.approved.pastries + b.approved.rolls : 50} items.
            AFTER counting reply R{b.approved ? b.approved.pastries + b.approved.rolls : 50}, or R +
            the number counted, or 9 HELP
          </p>
          <p className={styles.bodyText}>
            An old reply (like &ldquo;1&rdquo; from 5 pm) can never confirm receipt.
          </p>
        </div>
      </div>
    </section>
  )
}
