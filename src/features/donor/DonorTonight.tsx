import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summarizePlanning, type CandidateMatch } from '../../domain/planning'
import {
  BackIcon,
  BagIcon,
  BikeIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  HeartNavIcon,
  HistoryNavIcon,
  HomeNavIcon,
  KitchenPotIcon,
  LeafIcon,
  NavigationIcon,
  PastryIllustration,
  PeopleIcon,
  ProfileNavIcon,
  RingsWatermark,
  RollIllustration,
  ShieldCheckIcon,
  SparkleIcon,
  StarIcon,
} from './DonorIcons'
import styles from './DonorTonight.module.css'

type SubView = 'tonight' | 'forecast' | 'why-match'

const tuesdayLabels = ['27', '3', '10', '17', '24', '1']
const tuesdayDates = ['27 Oct', '3 Nov', '10 Nov', '17 Nov', '24 Nov', '1 Dec']

function formatTime(minutes: number): string {
  const hour = Math.floor(minutes / 60)
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour >= 12 ? 'pm' : 'am'}`
}

function formatWindow(opensAt: number, closesAt: number): string {
  const openHour = Math.floor(opensAt / 60) % 12 || 12
  const openMin = String(opensAt % 60).padStart(2, '0')
  const closeHour = Math.floor(closesAt / 60) % 12 || 12
  const closeMin = String(closesAt % 60).padStart(2, '0')
  return `${openHour}:${openMin}–${closeHour}:${closeMin}`
}

function exclusionLabel(match: CandidateMatch): string {
  if (match.reasons.includes('arrival after closing')) return 'Closes too early'
  if (match.reasons.includes('arrival before opening')) return 'Opens later'
  if (match.reasons.includes('capacity')) return 'Too small tonight'
  if (match.reasons.includes('dietary needs')) return 'Dietary mismatch'
  return 'Transport unavailable'
}

export function DonorTonight({ batch, send }: RoleProps) {
  const [view, setView] = useState<SubView>('tonight')
  const [navNotice, setNavNotice] = useState<string | null>(null)

  if (!batch.planning) return null

  const { forecast, matches } = summarizePlanning(batch.planning)
  const recommended = matches.find(m => m.eligible) ?? null
  const excluded = matches.filter(m => !m.eligible)
  const rangeLabel = `${forecast.low}–${forecast.high}`
  const counts = batch.planning.sampleCounts

  if (view === 'forecast') {
    return (
      <section className={styles.frame} aria-label="Tonight’s estimate">
        <div className={styles.contentLoose}>
          <header className={styles.subHeader}>
            <button
              type="button"
              className={styles.backButton}
              aria-label="Back"
              onClick={() => setView('tonight')}
            >
              <BackIcon />
            </button>
            <span className={styles.subHeaderTitle}>Tonight’s estimate</span>
            <span className={styles.subHeaderSpacer} />
          </header>

          <div className={styles.headingBlock}>
            <span className={styles.simTag}>
              <span className={styles.simDot} />
              Simulated · simple average · sample data
            </span>
            <h1 className={styles.subTitle}>Why we expect {rangeLabel} items tonight</h1>
          </div>

          <div className={styles.chartCard}>
            <p className={styles.chartHeading}>Bakery left over on past Tuesdays</p>
            <div className={styles.chartBars}>
              {counts.map((count, index) => (
                <div key={tuesdayDates[index] ?? index} className={styles.barCol}>
                  <span className={styles.barVal}>{count}</span>
                  <span className={styles.barFill} style={{ height: `${count * 2}px` }} />
                  <span className={styles.barDate}>{tuesdayDates[index] ?? `W${index + 1}`}</span>
                </div>
              ))}
              <div className={styles.barColTonight}>
                <span className={styles.barValTonight}>{rangeLabel}</span>
                <span className={styles.barTonightStack}>
                  <span className={styles.barTonightBase} />
                  <span className={styles.barTonightRange} />
                </span>
                <span className={styles.barDateTonight}>Tonight</span>
              </div>
            </div>
          </div>

          <div className={styles.listCard}>
            <div className={styles.listRow}>
              <span className={styles.listIcon}><ClockIcon size={17} /></span>
              <div className={styles.rowBody}>
                <p className={styles.greeting}>Past {counts.length} Tuesdays</p>
                <p className={styles.rowTitle}>Average left over</p>
              </div>
              <span className={styles.listValue}>{forecast.sampleMean}</span>
            </div>
            <div className={styles.listDivider} />
            <div className={styles.listRow}>
              <span className={styles.listIcon}><PeopleIcon /></span>
              <div className={styles.rowBody}>
                <p className={styles.greeting}>Banquet tonight · 120 guests</p>
                <p className={styles.rowTitle}>Demo assumption: banquets add a little</p>
              </div>
              <span className={styles.listValue}>+{forecast.assumedAdjustment}</span>
            </div>
            <div className={styles.listDivider} />
            <div className={styles.listRow}>
              <span className={styles.listIcon}><SparkleIcon size={17} /></span>
              <div className={styles.rowBody}>
                <p className={styles.greeting}>Range</p>
                <p className={styles.rowTitle}>Demo assumption: spread of past Tuesdays</p>
              </div>
              <span className={styles.listValue}>± {forecast.uncertainty}</span>
            </div>
          </div>

          <div className={styles.infoBanner}>
            <ShieldCheckIcon size={18} stroke="#0B3D2E" />
            <p>
              <b>Your 9:45 pm count always wins.</b> The estimate only gives the recipient and volunteer
              early notice. Nothing is released from an estimate. With no history, staff enter a range by hand.
            </p>
          </div>
        </div>

        <div className={styles.subFooterSingle}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setView('tonight')}
          >
            <CheckIcon size={19} />
            Use {rangeLabel}
          </button>
          <button
            type="button"
            className={styles.ghostButton}
            onClick={() => setNavNotice('No-surplus path is planned in follow-up work.')}
          >
            No surplus tonight
            <ChevronRightIcon />
          </button>
          {navNotice && <p className={styles.inlineNotice} role="status">{navNotice}</p>}
        </div>
      </section>
    )
  }

  if (view === 'why-match') {
    const top = recommended?.candidate
    return (
      <section className={styles.frame} aria-label="Why this match">
        <div className={styles.contentLoose}>
          <header className={styles.subHeader}>
            <button
              type="button"
              className={styles.backButton}
              aria-label="Back"
              onClick={() => setView('tonight')}
            >
              <BackIcon />
            </button>
            <span className={styles.subHeaderTitle}>Why this match</span>
            <span className={styles.subHeaderSpacer} />
          </header>

          <div className={styles.headingBlock}>
            <span className={styles.simTag}>
              <span className={styles.simDot} />
              Simulated · rule-based matching
            </span>
            <h1 className={styles.subTitle}>
              {top ? `${top.name} is the best fit tonight` : 'No eligible kitchen tonight'}
            </h1>
          </div>

          {top && (
            <div className={styles.listCard}>
              <div className={styles.listRow}>
                <span className={styles.listIcon}><NavigationIcon /></span>
                <div className={styles.rowBody}>
                  <p className={styles.greeting}>Distance</p>
                  <p className={styles.rowTitle}>3.4 km</p>
                </div>
                <span className={styles.noteRight}>Closest open recipient</span>
                <span className={styles.checkCircle}><CheckIcon size={12} strokeWidth={2.6} /></span>
              </div>
              <div className={styles.listDivider} />
              <div className={styles.listRow}>
                <span className={styles.listIcon}><BagIcon /></span>
                <div className={styles.rowBody}>
                  <p className={styles.greeting}>Room tonight</p>
                  <p className={styles.rowTitle}>30 + 25 items</p>
                </div>
                <span className={styles.noteRight}>Fits {rangeLabel} expected</span>
                <span className={styles.checkCircle}><CheckIcon size={12} strokeWidth={2.6} /></span>
              </div>
              <div className={styles.listDivider} />
              <div className={styles.listRow}>
                <span className={styles.listIcon}><ClockIcon size={17} /></span>
                <div className={styles.rowBody}>
                  <p className={styles.greeting}>Arrival vs window</p>
                  <p className={styles.rowTitle}>~{formatTime(top.arrivalAt)}</p>
                </div>
                <span className={styles.noteRight}>
                  Window {formatWindow(top.opensAt, top.closesAt)} · fits
                </span>
                <span className={styles.checkCircle}><CheckIcon size={12} strokeWidth={2.6} /></span>
              </div>
              <div className={styles.listDivider} />
              <div className={styles.listRow}>
                <span className={styles.listIcon}><LeafIcon /></span>
                <div className={styles.rowBody}>
                  <p className={styles.greeting}>Dietary fit</p>
                  <p className={styles.rowTitle}>Vegetarian · egg OK</p>
                </div>
                <span className={styles.noteRight}>Matches its needs list</span>
                <span className={styles.checkCircle}><CheckIcon size={12} strokeWidth={2.6} /></span>
              </div>
              <div className={styles.listDivider} />
              <div className={styles.listRow}>
                <span className={styles.listIcon}><PeopleIcon /></span>
                <div className={styles.rowBody}>
                  <p className={styles.greeting}>Fair turn</p>
                  <p className={styles.rowTitle}>Seaside is next in turn</p>
                </div>
                <span className={styles.noteRight}>Ineligible tonight, so Temple</span>
                <span className={styles.checkCircle}><CheckIcon size={12} strokeWidth={2.6} /></span>
              </div>
            </div>
          )}

          {top && (
            <div className={styles.driverMiniCard}>
              <span className={styles.driverAvatarWrap}>
                <span className={styles.driverAvatar} style={{ width: 38, height: 38, fontSize: 14 }}>SF</span>
                <span className={styles.driverBadge} style={{ width: 17, height: 17 }}>
                  <BikeIcon size={9} />
                </span>
              </span>
              <div className={styles.rowBody}>
                <p className={styles.rowTitle}>Sanduni · already on this route</p>
                <p className={styles.rowSubtitle}>
                  {top.detourMinutes} min detour · location shared only during the run
                </p>
              </div>
            </div>
          )}

          {excluded.length > 0 && (
            <div className={styles.alsoChecked}>
              <span className={styles.alsoCheckedTitle}>Also checked</span>
              {excluded.map((match, idx) => (
                <div key={match.candidate.id}>
                  {idx > 0 && <div className={styles.alsoDivider} />}
                  <div className={styles.alsoCheckedRow}>
                    <div className={styles.rowBody}>
                      <p className={styles.rowTitle}>{match.candidate.name}</p>
                      <p className={styles.rowSubtitle}>
                        Arrival {formatTime(match.candidate.arrivalAt)} · closes {formatTime(match.candidate.closesAt)}
                      </p>
                    </div>
                    <span className={styles.excludedPill}>{exclusionLabel(match)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className={styles.disclaimer}>
            <ShieldCheckIcon size={15} stroke="#0B3D2E" />
            <span>
              Simulated rules, not a trained model. Past refusals and game scores are never used. Sample data only.
            </span>
          </p>
        </div>

        <div className={styles.subFooterDual}>
          <button
            type="button"
            className={styles.secondaryFlexButton}
            onClick={() => setNavNotice('Alternative review options are covered in follow-up work.')}
          >
            Other options
          </button>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setView('tonight')}
          >
            <CheckIcon size={19} />
            Keep match
          </button>
        </div>
        {navNotice && (
          <div style={{ padding: '0 20px 14px' }}>
            <p className={styles.inlineNotice} role="status">{navNotice}</p>
          </div>
        )}
      </section>
    )
  }

  return (
    <section className={styles.frame} aria-label="Hotel tonight">
      <div className={styles.content}>
        <header className={styles.header}>
          <span className={styles.avatar}>NP</span>
          <div className={styles.headerText}>
            <p className={styles.greeting}>Good evening, Nuwan</p>
            <span className={styles.hotelName}>
              Harbourline Hotel
              <ChevronDownIcon />
            </span>
          </div>
        </header>

        <div className={styles.heroCard}>
          <RingsWatermark className={styles.rings} />
          <div className={styles.heroTop}>
            <span className={styles.heroEyebrow}>Tonight’s surplus</span>
            <span className={styles.deadlinePill}>
              <ClockIcon size={13} />
              Count by 9:45 pm
            </span>
          </div>

          <div className={styles.heroMain}>
            <div className={styles.heroNumberGroup}>
              <span className={styles.heroRange}>{rangeLabel}</span>
              <span className={styles.heroUnit}>items expected</span>
            </div>
            <div className={styles.miniChart}>
              <svg
                role="img"
                aria-label="Surplus on the past six Tuesdays and tonight’s estimate"
                width="141"
                height="65"
                viewBox="0 0 141 65"
              >
                {counts.map((count, index) => {
                  const h = Math.round(count * 1.02)
                  return (
                    <rect
                      key={index}
                      x={index * 21}
                      y={64 - h}
                      width="15"
                      height={h}
                      rx="5"
                      fill="rgba(255,255,255,0.16)"
                    />
                  )
                })}
                <rect x="126" y="9" width="15" height="20" rx="5" fill="#E26B22" opacity="0.35" />
                <rect x="126" y="19" width="15" height="45" rx="5" fill="#E26B22" />
                <line x1="0" y1="64.5" x2="141" y2="64.5" stroke="rgba(255,255,255,0.18)" />
              </svg>
              <div className={styles.miniChartLabels}>
                {tuesdayLabels.map((lbl, idx) => <span key={idx}>{lbl}</span>)}
                <span>Tdy</span>
              </div>
            </div>
          </div>

          <div className={styles.heroItems}>
            <div className={styles.heroItem}>
              <PastryIllustration />
              <span>
                20–30 <span className={styles.heroItemLabel}>pastries</span>
              </span>
            </div>
            <div className={styles.heroItem}>
              <RollIllustration />
              <span>
                15–25 <span className={styles.heroItemLabel}>rolls</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            className={styles.whyLink}
            onClick={() => setView('forecast')}
          >
            <SparkleIcon size={13} />
            <span>
              Simulated estimate · past Tuesdays + banquet ·{' '}
              <span className={styles.whyLinkUnderline}>Why?</span>
            </span>
          </button>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>Suggested for tonight</span>
            <button
              type="button"
              className={styles.inlineAction}
              onClick={() => setView('why-match')}
            >
              Why
              <ChevronRightIcon />
            </button>
          </div>

          {recommended ? (
            <>
              <div className={styles.matchRow}>
                <span className={styles.kitchenIcon}><KitchenPotIcon /></span>
                <div className={styles.rowBody}>
                  <p className={styles.rowTitle}>{recommended.candidate.name}</p>
                  <p className={styles.rowSubtitle}>3.4 km · room for 30 + 25</p>
                </div>
                <span className={styles.awaitingPill}>
                  <CheckIcon size={14} />
                  Awaiting
                </span>
              </div>
              <div className={styles.dividerIndented} />
              <div className={styles.matchRow}>
                <span className={styles.driverAvatarWrap}>
                  <span className={styles.driverAvatar}>SF</span>
                  <span className={styles.driverBadge}><BikeIcon size={10} /></span>
                </span>
                <div className={styles.rowBody}>
                  <p className={styles.rowTitle}>Sanduni · Crew UoM</p>
                  <p className={styles.rowSubtitle}>
                    On her route · {recommended.candidate.detourMinutes} min detour
                  </p>
                </div>
                <span className={styles.runsPill}>
                  <StarIcon />
                  24 runs
                </span>
              </div>
            </>
          ) : (
            <p className={styles.rowSubtitle}>No eligible kitchen matches tonight’s constraints.</p>
          )}
        </div>

        <div className={styles.timelineCard}>
          <div className={styles.timelineStep}>
            <span className={styles.timelineDotActive}>
              <span className={styles.timelineDotInner} />
            </span>
            <span className={styles.timelineLabel}>
              Plan
              <span className={styles.timelineTime}>5:00 pm</span>
            </span>
          </div>
          <span className={styles.timelineLine} />
          <div className={styles.timelineStep}>
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>
              Count
              <span className={styles.timelineTime}>9:45 pm</span>
            </span>
          </div>
          <span className={styles.timelineLine} />
          <div className={styles.timelineStep}>
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>
              Release
              <span className={styles.timelineTime}>9:55 pm</span>
            </span>
          </div>
          <span className={styles.timelineLine} />
          <div className={styles.timelineStep}>
            <span className={styles.timelineDot} />
            <span className={styles.timelineLabel}>
              Pickup
              <span className={styles.timelineTime}>10:15 pm</span>
            </span>
          </div>
        </div>

        <div className={styles.safetyCard}>
          <span className={styles.safetyIcon}><ShieldCheckIcon size={19} stroke="#7A5200" /></span>
          <div className={styles.rowBody}>
            <p className={styles.rowTitle}>Safety check</p>
            <p className={styles.rowSubtitle}>Recorded at the 9:40 count</p>
          </div>
          <div className={styles.safetyBars} aria-hidden="true">
            <span className={styles.safetyBar} />
            <span className={styles.safetyBar} />
            <span className={styles.safetyBar} />
            <span className={styles.safetyBar} />
          </div>
          <ChevronRightIcon size={18} stroke="#59635D" />
        </div>

        {navNotice && <p className={styles.inlineNotice} role="status">{navNotice}</p>}
      </div>

      <div className={styles.actionRow}>
        <button
          type="button"
          className={styles.editButton}
          onClick={() => setView('forecast')}
        >
          Edit
        </button>
        <button
          type="button"
          className={styles.primaryButton}
          disabled={!recommended}
          onClick={() => recommended && send({ type: 'listOffer', candidateId: recommended.candidate.id })}
        >
          <CheckIcon size={19} />
          Send estimate
        </button>
      </div>

      <nav aria-label="Donor sections" className={styles.bottomNav}>
        <button
          type="button"
          aria-current="page"
          className={styles.navTabActive}
          onClick={() => setNavNotice(null)}
        >
          <span className={styles.navPillActive}><HomeNavIcon /></span>
          Tonight
        </button>
        <button
          type="button"
          className={styles.navTab}
          onClick={() => setNavNotice('Past donations appear in History after delivery.')}
        >
          <span className={styles.navPill}><HistoryNavIcon /></span>
          History
        </button>
        <button
          type="button"
          className={styles.navTab}
          onClick={() => setNavNotice('Current-batch impact appears after receipt is confirmed.')}
        >
          <span className={styles.navPill}><HeartNavIcon /></span>
          Impact
        </button>
        <button
          type="button"
          className={styles.navTab}
          onClick={() => setNavNotice('Harbourline Hotel profile is planned in follow-up work.')}
        >
          <span className={styles.navPill}><ProfileNavIcon /></span>
          Profile
        </button>
      </nav>
    </section>
  )
}
