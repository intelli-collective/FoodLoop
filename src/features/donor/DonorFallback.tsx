import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './DonorFallback.module.css'

type FallbackScreen = 'no-volunteer' | 'expired'

function Rings({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="220" height="220" viewBox="0 0 220 220" className={className}>
      <circle cx="110" cy="110" r="30" fill="none" stroke="rgba(122,82,0,0.12)" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="55" fill="none" stroke="rgba(122,82,0,0.12)" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="80" fill="none" stroke="rgba(122,82,0,0.12)" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="105" fill="none" stroke="rgba(122,82,0,0.12)" strokeWidth="1.5" />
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

function ChevronRightSvg() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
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

export function DonorFallback({ batch: b }: RoleProps) {
  const initialScreen: FallbackScreen = !b.windowFits ? 'expired' : 'no-volunteer'
  const [screen, setScreen] = useState<FallbackScreen>(initialScreen)
  const [notice, setNotice] = useState<string | null>(null)
  const s = summary(b)

  // D3e — Expired / Backup pending
  if (screen === 'expired') {
    return (
      <section className={styles.frame} aria-label="Backup pending">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <button
              type="button"
              aria-label="Back"
              className={styles.backButton}
              onClick={() => setScreen('no-volunteer')}
            >
              <BackSvg />
            </button>
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Backup pending</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{b.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroAmber}>
            <Rings className={styles.rings} />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.iconBoxLight}>
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>
                </span>
                <span className={styles.pillLight}>
                  <span className={styles.dot} />
                  Waiting
                </span>
              </div>
              <h1 className={styles.heroTitle}>No volunteer. The recipient’s backup applies.</h1>
            </div>
          </div>

          <div className={styles.listCard}>
            <div className={styles.row}>
              <span className={styles.rowIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="9" r="3.2" />
                  <path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6" />
                  <circle cx="17" cy="8" r="2.6" />
                  <path d="M16 13.6c2.4.1 4 1.6 4.6 4.4" />
                </svg>
              </span>
              <div>
                <p className={styles.rowLabel}>Offers</p>
                <p className={styles.rowText}>Kasun: expired 5:31 · Dilan: cancelled 5:46 · no pickup open</p>
              </div>
            </div>
            <div className={styles.rowBorder}>
              <span className={styles.rowIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
                </svg>
              </span>
              <div>
                <p className={styles.rowLabel}>Backup</p>
                <p className={styles.rowText}>Temple collects from the hotel by 7:30 am Wed (chosen at 5:12 pm)</p>
              </div>
            </div>
            <div className={styles.rowBorder}>
              <span className={styles.rowIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <div>
                <p className={styles.rowLabel}>Custody</p>
                <p className={styles.rowText}>Harbourline keeps it chilled and stays responsible</p>
              </div>
            </div>
            <div className={styles.rowBorder}>
              <span className={styles.rowIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 8h14l-1 12H6z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
              </span>
              <div>
                <p className={styles.rowLabel}>Quantity</p>
                <p className={styles.rowText}>
                  {b.approved
                    ? `${s.approved} approved · ${s.retained} retained at hotel`
                    : 'Provisional until the 9:40 pm count'}
                </p>
              </div>
            </div>
            <div className={styles.rowBorder}>
              <span className={styles.rowIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
                  <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6" />
                </svg>
              </span>
              <div>
                <p className={styles.rowLabel}>Credit</p>
                <p className={styles.rowText}>No volunteer credit for self-collection</p>
              </div>
            </div>
          </div>

          {notice && <p className={styles.inlineNotice} role="status">{notice}</p>}
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setNotice('Switch to Recipient to review the 7:30 am self-collection backup.')}
          >
            <ChevronRightSvg />
            Tell the recipient
          </button>
        </div>
        <BottomNav />
      </section>
    )
  }

  // D3b — No volunteer yet
  return (
    <section className={styles.frame} aria-label="No volunteer yet">
      <div className={styles.content}>
        <header className={styles.topBar}>
          <span className={styles.topBarSpacer} />
          <div className={styles.topBarCenter}>
            <p className={styles.topBarTitle}>Finding a volunteer</p>
            <p className={styles.topBarSub}>
              <span className={styles.dot} />
              Donor · Batch #{b.id}
            </p>
          </div>
          <span className={styles.topBarSpacer} />
        </header>

        <div className={styles.heroAmber}>
          <Rings className={styles.rings} />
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
                Finding a volunteer
              </span>
            </div>
            <h1 className={styles.heroTitle}>No one has said yes yet</h1>
            <p className={styles.heroSubAmber}>
              One request is open at a time, so only one pickup can ever be assigned.
              {b.approved ? ` Approved load: ${s.approved} items.` : ''}
            </p>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.timeline}>
            <div className={styles.tlRow}>
              <div className={styles.tlTrack}>
                <span className={styles.tlDotDeclined} />
                <span className={styles.tlLine} />
              </div>
              <div className={styles.tlBody}>
                <div>
                  <p className={styles.tlTitle}>Sanduni can’t make it</p>
                  <p className={styles.tlSub}>Declined in the app · no penalty</p>
                </div>
                <span className={styles.tlTime}>5:15</span>
              </div>
            </div>

            <div className={styles.tlRow}>
              <div className={styles.tlTrack}>
                <span className={styles.tlDotActive} />
                <span className={styles.tlLine} />
              </div>
              <div className={styles.tlBody}>
                <div>
                  <p className={styles.tlTitle}>Offered to Kasun · 2.1 km</p>
                  <p className={styles.tlSub}>Pending · 15 min to reply</p>
                </div>
                <span className={styles.tlTime}>5:16</span>
              </div>
            </div>

            <div className={styles.tlRow}>
              <div className={styles.tlTrack}>
                <span className={styles.tlDotPending} />
                <span className={styles.tlLine} />
              </div>
              <div className={styles.tlBody}>
                <div>
                  <p className={styles.tlTitleMuted}>Then Dilan · 3.0 km</p>
                  <p className={styles.tlSub}>Only if Kasun does not reply</p>
                </div>
                <span className={styles.tlTime}>5:31</span>
              </div>
            </div>

            <div className={styles.tlRow}>
              <div className={styles.tlTrack}>
                <span className={styles.tlDotPending} />
              </div>
              <div className={styles.tlBodyLast}>
                <div>
                  <p className={styles.tlTitleMuted}>Then the recipient’s backup</p>
                  <p className={styles.tlSub}>Hotel keeps it chilled · collect by 7:30 am</p>
                </div>
                <span className={styles.tlTime}>5:46</span>
              </div>
            </div>
          </div>
        </div>

        <p className={styles.disclaimer}>
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A84E12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 1 }}>
            <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
          </svg>
          <span>
            Simulated rule: 15 minutes per volunteer, closest first. A late reply after expiry cannot create a second pickup.
          </span>
        </p>

        {notice && <p className={styles.inlineNotice} role="status">{notice}</p>}
      </div>

      <div className={styles.footer}>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => setScreen('expired')}
        >
          <ChevronRightSvg />
          Preview expired backup
        </button>
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={() => setNotice('Release remains blocked until a volunteer or valid backup is confirmed.')}
        >
          Keep waiting
        </button>
      </div>
      <BottomNav />
    </section>
  )
}
