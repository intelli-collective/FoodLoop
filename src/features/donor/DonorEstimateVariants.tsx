import type { Batch } from '../../domain/batch'
import styles from './DonorEstimateVariants.module.css'

export type EstimateVariant = 'review' | 'review-requested' | 'no-surplus'

function Rings({ className, stroke }: { className?: string; stroke: string }) {
  return (
    <svg aria-hidden="true" width="220" height="220" viewBox="0 0 220 220" className={className}>
      <circle cx="110" cy="110" r="30" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="55" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="80" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="105" fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  )
}

function BackSvg() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  )
}

function CheckSvg() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function BottomNav() {
  return (
    <nav aria-label="Donor sections" className={styles.bottomNav}>
      <span aria-current="page" className={styles.navTabActive}>
        <span className={styles.navPillActive}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
          </svg>
        </span>
        Tonight
      </span>
      <span className={styles.navTab}>
        <span className={styles.navPill}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        </span>
        History
      </span>
      <span className={styles.navTab}>
        <span className={styles.navPill}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          </svg>
        </span>
        Impact
      </span>
      <span className={styles.navTab}>
        <span className={styles.navPill}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8.5" r="3.5" />
            <path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5" />
          </svg>
        </span>
        Profile
      </span>
    </nav>
  )
}

export function DonorMatchReview({
  batch,
  onKeep,
  onRequestOperator,
  onBack,
}: {
  batch: Batch
  onKeep: () => void
  onRequestOperator: () => void
  onBack: () => void
}) {
  return (
    <section className={styles.frame} aria-label="Match review">
      <div className={styles.content}>
        <header className={styles.topBar}>
          <button type="button" aria-label="Back" className={styles.backButton} onClick={onBack}>
            <BackSvg />
          </button>
          <div className={styles.topBarCenter}>
            <p className={styles.topBarTitle}>Match review</p>
            <p className={styles.topBarSub}>
              <span className={styles.dot} />
              Donor · Batch #{batch.id}
            </p>
          </div>
          <span className={styles.topBarSpacer} />
        </header>

        <div className={styles.heroAmber}>
          <Rings className={styles.rings} stroke="rgba(122,82,0,0.12)" />
          <div className={styles.heroBody}>
            <div className={styles.pillRow}>
              <span className={styles.iconBoxLight}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="9" r="3.2" />
                  <path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6" />
                  <circle cx="17" cy="8" r="2.6" />
                  <path d="M16 13.6c2.4.1 4 1.6 4.6 4.4" />
                </svg>
              </span>
              <span className={styles.pillLight}>
                <span className={styles.dot} />
                Waiting
              </span>
            </div>
            <h1 className={styles.heroTitle}>No other recipient fits tonight</h1>
          </div>
        </div>

        <div className={styles.listCard}>
          <div className={styles.row}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Seaside Elders’ Home</p>
              <p className={styles.rowText}>Room for 20 · fewer than tonight’s estimate</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Harbour Road Shelter</p>
              <p className={styles.rowText}>Closes 10:00 pm · arrival 10:45 pm would fail</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Next step</p>
              <p className={styles.rowText}>Keep the suggestion, or ask the night operator to review</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Simulated</p>
              <p className={styles.rowText}>Rules only; no model</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <button type="button" className={styles.primaryButton} onClick={onKeep}>
          <CheckSvg />
          Keep Temple Community Kitchen
        </button>
        <button type="button" className={styles.secondaryButton} onClick={onRequestOperator}>
          Ask operator to review
        </button>
      </div>
      <BottomNav />
    </section>
  )
}

export function DonorReviewRequested({
  batch,
  onBackToTonight,
  onBack,
}: {
  batch: Batch
  onBackToTonight: () => void
  onBack: () => void
}) {
  return (
    <section className={styles.frame} aria-label="Review requested">
      <div className={styles.content}>
        <header className={styles.topBar}>
          <button type="button" aria-label="Back" className={styles.backButton} onClick={onBack}>
            <BackSvg />
          </button>
          <div className={styles.topBarCenter}>
            <p className={styles.topBarTitle}>Review requested</p>
            <p className={styles.topBarSub}>
              <span className={styles.dot} />
              Donor · Batch #{batch.id}
            </p>
          </div>
          <span className={styles.topBarSpacer} />
        </header>

        <div className={styles.heroDark}>
          <Rings className={styles.rings} stroke="rgba(255,255,255,0.08)" />
          <div className={styles.heroBody}>
            <div className={styles.pillRow}>
              <span className={styles.iconBoxDark}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 2" />
                </svg>
              </span>
              <span className={styles.pillDark}>
                <span className={styles.dot} />
                Closed
              </span>
            </div>
            <h1 className={styles.heroTitle}>Review requested. The offer is not sent yet.</h1>
          </div>
        </div>

        <div className={styles.listCard}>
          <div className={styles.row}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Owner</p>
              <p className={styles.rowText}>FoodLoop night operator (proposed role)</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5V12l3 2" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Reply by</p>
              <p className={styles.rowText}>5:30 pm · simulated</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Status</p>
              <p className={styles.rowText}>Estimate held; no volunteer booked</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <button type="button" className={styles.secondaryButton} onClick={onBackToTonight}>
          Back to tonight
        </button>
      </div>
      <BottomNav />
    </section>
  )
}

export function DonorNoSurplus({
  batch,
  onBackToTonight,
  onBack,
}: {
  batch: Batch
  onBackToTonight: () => void
  onBack: () => void
}) {
  return (
    <section className={styles.frame} aria-label="No surplus">
      <div className={styles.content}>
        <header className={styles.topBar}>
          <button type="button" aria-label="Back" className={styles.backButton} onClick={onBack}>
            <BackSvg />
          </button>
          <div className={styles.topBarCenter}>
            <p className={styles.topBarTitle}>No surplus</p>
            <p className={styles.topBarSub}>
              <span className={styles.dot} />
              Donor · Batch #{batch.id}
            </p>
          </div>
          <span className={styles.topBarSpacer} />
        </header>

        <div className={styles.heroDark}>
          <Rings className={styles.rings} stroke="rgba(255,255,255,0.08)" />
          <div className={styles.heroBody}>
            <div className={styles.pillRow}>
              <span className={styles.iconBoxDark}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
                </svg>
              </span>
              <span className={styles.pillDark}>
                <span className={styles.dot} />
                Closed
              </span>
            </div>
            <h1 className={styles.heroTitle}>No surplus tonight. Nothing is sent.</h1>
          </div>
        </div>

        <div className={styles.listCard}>
          <div className={styles.row}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
                <path d="M2.5 10h19M9 6.5c0-1 1-1.5 1-2.5M13 6.5c0-1 1-1.5 1-2.5" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Offer</p>
              <p className={styles.rowText}>No offer to any recipient</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="16" r="3.5" />
                <circle cx="18" cy="16" r="3.5" />
                <path d="M6 16l4-7h5l3 7M9 9h3M12 16l3-7" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Volunteer</p>
              <p className={styles.rowText}>No run is created</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <CheckSvg />
            </span>
            <div>
              <p className={styles.rowLabel}>Record</p>
              <p className={styles.rowText}>Logged as “no surplus”, not as a failure</p>
            </div>
          </div>
          <div className={styles.rowBorder}>
            <span className={styles.rowIcon}>
              <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5V12l3 2" />
              </svg>
            </span>
            <div>
              <p className={styles.rowLabel}>Tomorrow</p>
              <p className={styles.rowText}>A new estimate at 5:00 pm</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <button type="button" className={styles.secondaryButton} onClick={onBackToTonight}>
          Back to tonight
        </button>
      </div>
      <BottomNav />
    </section>
  )
}
