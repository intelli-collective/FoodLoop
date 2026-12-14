import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import {
  BackSvg,
  BagArt,
  BagIcon,
  ClockIcon,
  HeartIcon,
  HeartNavIcon,
  HistoryNavIcon,
  HomeNavIcon,
  ImpactRings,
  ProfileNavIcon,
  ShieldIcon,
  SparkleIcon,
} from './DonorImpactIcons'
import styles from './DonorImpact.module.css'

type ImpactView = 'impact' | 'record'

export function DonorImpact({ batch: b }: RoleProps) {
  const [view, setView] = useState<ImpactView>('impact')
  const [navNotice, setNavNotice] = useState<string | null>(null)

  const s = summary(b)
  if (!b.receipt || s.received === null || s.unresolved === null || s.meals === null || s.kilograms === null) {
    return null
  }

  const retained = s.retained ?? 0
  const approvedRolls = b.approved?.rolls ?? b.counted.rolls

  // D6 — Handover record
  if (view === 'record') {
    return (
      <section className={styles.frame} aria-label="Handover record">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <button
              type="button"
              aria-label="Back"
              className={styles.backButton}
              onClick={() => setView('impact')}
            >
              <BackSvg />
            </button>
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Handover record</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{b.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroRecord}>
            <ImpactRings className={styles.rings} />
            <div className={styles.heroBody}>
              <span className={styles.pillDark}>
                <span className={styles.dot} />
                {s.unresolved > 0 ? 'Partial · 10:45 pm' : 'Complete · 10:45 pm'}
              </span>
              <h1 className={styles.heroTitle}>{s.received} items received</h1>
              <p className={styles.heroSubForest}>
                Batch #{b.id} · the same record for every role
              </p>
            </div>
            <div className={styles.heroArt}>
              <span className={styles.bagSingle}><BagArt /></span>
              <span className={styles.bagOverlap}><BagArt /></span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.timeline}>
              <div className={styles.tlRow}>
                <div className={styles.tlTrack}>
                  <span className={styles.tlDotDone} />
                  <span className={styles.tlLineDone} />
                </div>
                <div className={styles.tlBody}>
                  <div>
                    <p className={styles.tlTitle}>Counted {b.counted.pastries + b.counted.rolls} · 2 food photos</p>
                    <p className={styles.tlSub}>Nuwan · {b.counted.pastries} pastries, {b.counted.rolls} rolls</p>
                  </div>
                  <span className={styles.tlTime}>9:40</span>
                </div>
              </div>

              <div className={styles.tlRow}>
                <div className={styles.tlTrack}>
                  <span className={styles.tlDotDone} />
                  <span className={styles.tlLineDone} />
                </div>
                <div className={styles.tlBody}>
                  <div>
                    <p className={styles.tlTitle}>
                      {retained > 0
                        ? `Rolls ${b.counted.rolls} → ${approvedRolls} · accepted ${s.approved}`
                        : `Full ${s.approved} accepted`}
                    </p>
                    <p className={styles.tlSub}>Mrs Kamala · reason left blank</p>
                  </div>
                  <span className={styles.tlTime}>9:50</span>
                </div>
              </div>

              <div className={styles.tlRow}>
                <div className={styles.tlTrack}>
                  <span className={styles.tlDotDone} />
                  <span className={styles.tlLineDone} />
                </div>
                <div className={styles.tlBody}>
                  <div>
                    <p className={styles.tlTitle}>
                      Released {s.approved} · {retained} rolls retained
                    </p>
                    <p className={styles.tlSub}>Nuwan</p>
                  </div>
                  <span className={styles.tlTime}>9:55</span>
                </div>
              </div>

              <div className={styles.tlRow}>
                <div className={styles.tlTrack}>
                  <span className={styles.tlDotDone} />
                  <span className={styles.tlLineDone} />
                </div>
                <div className={styles.tlBody}>
                  <div>
                    <p className={styles.tlTitle}>Bag 1 and bag 2 scanned · pickup confirmed</p>
                    <p className={styles.tlSub}>Sanduni takes custody</p>
                  </div>
                  <span className={styles.tlTime}>10:12</span>
                </div>
              </div>

              <div className={styles.tlRow}>
                <div className={styles.tlTrack}>
                  <span className={s.unresolved > 0 ? styles.tlDotWarn : styles.tlDotDone} />
                </div>
                <div className={styles.tlBodyLast}>
                  <div>
                    <p className={styles.tlTitle}>
                      Received {s.received} · {s.unresolved} unresolved
                    </p>
                    <p className={styles.tlSub}>Mrs Kamala takes custody</p>
                  </div>
                  <span className={styles.tlTime}>10:45</span>
                </div>
              </div>
            </div>
          </div>

          <p className={styles.disclaimer}>
            <ShieldIcon />
            <span>Every role sees the same record. Service time is pending until the recipient reports it.</span>
          </p>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setView('impact')}
          >
            <HeartIcon size={19} />
            View this handover’s impact
          </button>
        </div>

        <nav aria-label="Donor sections" className={styles.bottomNav}>
          <button type="button" className={styles.navTab} onClick={() => setNavNotice('Handover complete for tonight.')}>
            <span className={styles.navPill}><HomeNavIcon /></span>
            Tonight
          </button>
          <button type="button" aria-current="page" className={styles.navTabActive} onClick={() => setView('record')}>
            <span className={styles.navPillActive}><HistoryNavIcon active /></span>
            History
          </button>
          <button type="button" className={styles.navTab} onClick={() => setView('impact')}>
            <span className={styles.navPill}><HeartNavIcon /></span>
            Impact
          </button>
          <button type="button" className={styles.navTab} onClick={() => setNavNotice('Harbourline Hotel profile is planned in follow-up work.')}>
            <span className={styles.navPill}><ProfileNavIcon /></span>
            Profile
          </button>
        </nav>
      </section>
    )
  }

  // D4 — Estimated impact
  return (
    <section className={styles.frame} aria-label="Impact">
      <div className={styles.content}>
        <header className={styles.impactHeader}>
          <h1 className={styles.impactTitle}>Impact</h1>
          <span className={styles.samplePill}>Sample data</span>
        </header>

        <div className={styles.segmentBar} role="tablist" aria-label="Impact scope">
          <button type="button" role="tab" aria-selected="true" className={styles.segmentActive}>
            This handover
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="false"
            className={styles.segment}
            onClick={() => setView('record')}
          >
            Record
          </button>
        </div>

        <div className={styles.heroForest}>
          <span className={styles.eyebrowMint}>Received 10:45 pm · Temple Community Kitchen</span>
          <div>
            <span className={styles.bigCount}>{s.received}</span>
            <span className={styles.bigUnit}> items accepted</span>
          </div>
          <div className={styles.heroDivider} />
          <div className={styles.metricsGrid}>
            <div className={styles.metricCol}>
              <p className={styles.metricVal}>≈ {s.meals} meal equivalents</p>
              <p className={styles.metricLabel}>0.9 per item</p>
            </div>
            <div className={styles.metricColBorder}>
              <p className={styles.metricVal}>≈ {s.kilograms} kg</p>
              <p className={styles.metricLabel}>not binned</p>
            </div>
            <div className={styles.metricColBorder}>
              <p className={styles.metricVal}>50 min</p>
              <p className={styles.metricLabel}>release → receipt</p>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.infoRow}>
            <span className={styles.infoIcon}><BagIcon /></span>
            <div className={styles.rowBody}>
              <p className={styles.rowTitle}>
                {retained} rolls retained by the donor
              </p>
              <p className={styles.rowSub}>Not delivered, so not counted in impact</p>
            </div>
          </div>

          {s.unresolved > 0 && (
            <>
              <div style={{ height: 10 }} />
              <div className={styles.infoRow}>
                <span className={styles.infoIconWarn}><ClockIcon /></span>
                <div className={styles.rowBody}>
                  <p className={styles.rowTitle}>{s.unresolved} unresolved</p>
                  <p className={styles.rowSub}>Excluded from accepted impact until reconciled</p>
                </div>
              </div>
            </>
          )}

          <div style={{ height: 10 }} />
          <div className={styles.infoRow}>
            <span className={styles.infoIcon}><HeartIcon /></span>
            <div className={styles.rowBody}>
              <p className={styles.rowTitle}>Thank-you</p>
              <p className={styles.rowSub}>Optional · only shown if the recipient chooses to send one</p>
            </div>
          </div>
        </div>

        <p className={styles.disclaimer}>
          <SparkleIcon />
          <span>
            Estimates use our assumptions: 0.9 meal and 0.08 kg per accepted item. They are not measured outcomes or people fed.
          </span>
        </p>

        <button
          type="button"
          className={styles.secondaryButton}
          onClick={() => setView('record')}
        >
          <ClockIcon />
          View handover record
        </button>

        {navNotice && <p className={styles.inlineNotice} role="status">{navNotice}</p>}
      </div>

      <nav aria-label="Donor sections" className={styles.bottomNav}>
        <button type="button" className={styles.navTab} onClick={() => setNavNotice('Handover complete for tonight.')}>
          <span className={styles.navPill}><HomeNavIcon /></span>
          Tonight
        </button>
        <button type="button" className={styles.navTab} onClick={() => setView('record')}>
          <span className={styles.navPill}><HistoryNavIcon /></span>
          History
        </button>
        <button type="button" aria-current="page" className={styles.navTabActive} onClick={() => setNavNotice(null)}>
          <span className={styles.navPillActive}><HeartNavIcon active /></span>
          Impact
        </button>
        <button type="button" className={styles.navTab} onClick={() => setNavNotice('Harbourline Hotel profile is planned in follow-up work.')}>
          <span className={styles.navPill}><ProfileNavIcon /></span>
          Profile
        </button>
      </nav>
    </section>
  )
}
