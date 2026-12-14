import type { Batch } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import styles from './DonorAccount.module.css'

export type DonorTab = 'tonight' | 'history' | 'impact' | 'profile'

interface HistoryEntry {
  day: string
  date: string
  items: number
  kitchen: string
  isCurrent?: boolean
}

const priorEntries: readonly HistoryEntry[] = [
  { day: '7', date: 'Dec 7', items: 38, kitchen: 'Harbour Road Night Shelter' },
  { day: '6', date: 'Dec 6', items: 35, kitchen: 'Temple Community Kitchen' },
  { day: '5', date: 'Dec 5', items: 41, kitchen: 'Seaside Elders’ Home' },
  { day: '4', date: 'Dec 4', items: 24, kitchen: 'Temple Community Kitchen' },
  { day: '3', date: 'Dec 3', items: 27, kitchen: 'Harbour Road Night Shelter' },
  { day: '2', date: 'Dec 2', items: 30, kitchen: 'Seaside Elders’ Home' },
  { day: '1', date: 'Dec 1', items: 22, kitchen: 'Temple Community Kitchen' },
]

function DonorBottomNav({
  active,
  onNavigate,
}: {
  active: DonorTab
  onNavigate?: (tab: DonorTab) => void
}) {
  return (
    <nav aria-label="Donor sections" className={styles.bottomNav}>
      <button
        type="button"
        aria-current={active === 'tonight' ? 'page' : undefined}
        className={active === 'tonight' ? styles.navTabActive : styles.navTab}
        onClick={() => onNavigate?.('tonight')}
      >
        <span className={active === 'tonight' ? styles.navPillActive : styles.navPill}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active === 'tonight' ? 1.9 : 1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
          </svg>
        </span>
        Tonight
      </button>
      <button
        type="button"
        aria-current={active === 'history' ? 'page' : undefined}
        className={active === 'history' ? styles.navTabActive : styles.navTab}
        onClick={() => onNavigate?.('history')}
      >
        <span className={active === 'history' ? styles.navPillActive : styles.navPill}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active === 'history' ? 1.9 : 1.6} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </svg>
        </span>
        History
      </button>
      <button
        type="button"
        aria-current={active === 'impact' ? 'page' : undefined}
        className={active === 'impact' ? styles.navTabActive : styles.navTab}
        onClick={() => onNavigate?.('impact')}
      >
        <span className={active === 'impact' ? styles.navPillActive : styles.navPill}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active === 'impact' ? 1.9 : 1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          </svg>
        </span>
        Impact
      </button>
      <button
        type="button"
        aria-current={active === 'profile' ? 'page' : undefined}
        className={active === 'profile' ? styles.navTabActive : styles.navTab}
        onClick={() => onNavigate?.('profile')}
      >
        <span className={active === 'profile' ? styles.navPillActive : styles.navPill}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active === 'profile' ? 1.9 : 1.6} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8.5" r="3.5" />
            <path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5" />
          </svg>
        </span>
        Profile
      </button>
    </nav>
  )
}

export function DonorHistory({
  batch,
  onOpenRecord,
  onNavigate,
}: {
  batch: Batch
  onOpenRecord?: () => void
  onNavigate?: (tab: DonorTab) => void
}) {
  const s = summary(batch)
  const hasReceipt = batch.receipt !== null && s.received !== null

  const entries: readonly HistoryEntry[] = hasReceipt
    ? [{ day: '8', date: 'Dec 8', items: s.received!, kitchen: 'Temple Community Kitchen', isCurrent: true }, ...priorEntries]
    : priorEntries

  const chartEntries = [...entries].reverse()
  const totalItems = entries.reduce((sum, entry) => sum + entry.items, 0)
  const rangeTitle = hasReceipt ? 'Dec 1–8' : 'Dec 1–7'

  return (
    <section className={styles.frame} aria-label="History">
      <div className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.title}>History</h1>
          <span className={styles.badge}>Sample ledger</span>
        </header>

        <div className={styles.chartHero}>
          <p className={styles.chartEyebrow}>{rangeTitle} · items accepted per handover</p>
          <p className={styles.chartTotal}>{totalItems} items · {entries.length} handovers</p>
          <div
            role="img"
            aria-label={`Items per day: ${chartEntries.map(e => `${e.date} ${e.items}`).join(', ')}`}
            className={styles.chartBars}
          >
            {chartEntries.map(entry => (
              <div key={entry.date} className={styles.barCol}>
                <span className={styles.barVal}>{entry.items}</span>
                <span
                  className={entry.isCurrent ? styles.barFillToday : styles.barFill}
                  style={{ height: `${Math.round(entry.items * 1.4)}px` }}
                />
                <span className={styles.barDay}>{entry.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.ledgerCard}>
          {!hasReceipt && (
            <div className={styles.ledgerRow}>
              <span className={styles.ledgerDate}>Dec 8</span>
              <span className={styles.ledgerBody}>
                <span className={styles.ledgerCount}>Batch #{batch.id} · in progress</span>
                <span className={styles.ledgerKitchen}>Temple Community Kitchen</span>
              </span>
              <span className={styles.ledgerStatus}>Pending receipt</span>
            </div>
          )}

          {entries.map((entry, idx) => (
            <div
              key={entry.date}
              className={idx === 0 && hasReceipt ? styles.ledgerRow : styles.ledgerRowBorder}
            >
              <span className={styles.ledgerDate}>{entry.date}</span>
              <span className={styles.ledgerBody}>
                <span className={styles.ledgerCount}>{entry.items} items</span>
                <span className={styles.ledgerKitchen}>{entry.kitchen}</span>
              </span>
              {entry.isCurrent ? (
                <button type="button" className={styles.recordPillButton} onClick={onOpenRecord}>
                  Record
                </button>
              ) : (
                <span className={styles.ledgerStatus}>Received</span>
              )}
            </div>
          ))}
        </div>

        <p className={styles.disclaimer}>
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0B3D2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 1 }}>
            <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
          </svg>
          <span>
            {hasReceipt
              ? `Synthetic sample data. Only Dec 8 (Batch #${batch.id}) has a full record in this demo.`
              : `Synthetic sample data. Tonight’s Batch #${batch.id} appears as received only after delivery is confirmed.`}
          </span>
        </p>
      </div>

      <DonorBottomNav active="history" onNavigate={onNavigate} />
    </section>
  )
}

export function DonorProfile({
  onNavigate,
}: {
  onNavigate?: (tab: DonorTab) => void
}) {
  return (
    <section className={styles.frame} aria-label="Profile">
      <div className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.title}>Profile</h1>
          <span className={styles.badge}>Sample settings</span>
        </header>

        <div className={styles.profileHero}>
          <svg aria-hidden="true" width="220" height="220" viewBox="0 0 220 220" className={styles.rings}>
            <circle cx="110" cy="110" r="30" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
            <circle cx="110" cy="110" r="55" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
            <circle cx="110" cy="110" r="80" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
            <circle cx="110" cy="110" r="105" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1.5" />
          </svg>
          <span className={styles.hotelMonogram}>HH</span>
          <div className={styles.profileHeroBody}>
            <p className={styles.hotelTitle}>Harbourline Hotel</p>
            <p className={styles.hotelSub}>Colombo 03 · bakery surplus donor</p>
            <span className={styles.verifiedPill}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              Verified donor
            </span>
          </div>
        </div>

        <div className={styles.sectionWrap}>
          <p className={styles.sectionTitle}>Team</p>
          <div className={styles.settingsCard}>
            <div className={styles.settingsRow}>
              <span className={styles.settingsIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8.5" r="3.5" />
                  <path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5" />
                </svg>
              </span>
              <span>
                <span className={styles.settingsLabel}>Nuwan Perera · F&amp;B manager</span>
                <span className={styles.settingsVal}>Sends estimates, counts and releases</span>
              </span>
            </div>
            <div className={styles.settingsRowBorder}>
              <span className={styles.settingsIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <span>
                <span className={styles.settingsLabel}>Chef Ruwan · kitchen</span>
                <span className={styles.settingsVal}>Records item declarations and the good-until time</span>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.sectionWrap}>
          <p className={styles.sectionTitle}>Pickup</p>
          <div className={styles.settingsCard}>
            <div className={styles.settingsRow}>
              <span className={styles.settingsIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
                </svg>
              </span>
              <span>
                <span className={styles.settingsLabel}>Pickup point</span>
                <span className={styles.settingsVal}>Service entrance, Galle Road side</span>
              </span>
            </div>
            <div className={styles.settingsRowBorder}>
              <span className={styles.settingsIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M12 7.5V12l3 2" />
                </svg>
              </span>
              <span>
                <span className={styles.settingsLabel}>Usual count time</span>
                <span className={styles.settingsVal}>By 9:45 pm · release by 10:00 pm</span>
              </span>
            </div>
            <div className={styles.settingsRowBorder}>
              <span className={styles.settingsIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 8h14l-1 12H6z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
              </span>
              <span>
                <span className={styles.settingsLabel}>Usual surplus</span>
                <span className={styles.settingsVal}>Pastries and rolls · Tue and Fri</span>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.sectionWrap}>
          <p className={styles.sectionTitle}>Food safety</p>
          <div className={styles.settingsCard}>
            <div className={styles.settingsRow}>
              <span className={styles.settingsIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <span>
                <span className={styles.settingsLabel}>Item declarations</span>
                <span className={styles.settingsVal}>Required for every item before release</span>
              </span>
            </div>
            <div className={styles.settingsRowBorder}>
              <span className={styles.settingsIcon}>
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z" />
                  <circle cx="12" cy="13.2" r="3.4" />
                </svg>
              </span>
              <span>
                <span className={styles.settingsLabel}>Food photos</span>
                <span className={styles.settingsVal}>At the final count · bag photo optional</span>
              </span>
            </div>
          </div>
        </div>

        <p className={styles.disclaimer}>
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0B3D2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none', marginTop: 1 }}>
            <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
          </svg>
          <span>Editing settings is not part of this demo.</span>
        </p>
      </div>

      <DonorBottomNav active="profile" onNavigate={onNavigate} />
    </section>
  )
}
