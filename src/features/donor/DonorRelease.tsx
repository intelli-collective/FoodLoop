import { useState } from 'react'
import type { Batch, RoleProps } from '../../domain/batch'
import { canRelease, summary } from '../../domain/selectors'
import {
  BagSvg,
  BikeSvg,
  CheckSvg,
  ChevronRightSvg,
  ClockSvg,
  HeartNavSvg,
  HeartSvg,
  HistoryNavSvg,
  HomeNavSvg,
  PeopleSvg,
  ProfileNavSvg,
  ReasonSvg,
  ReleaseRings,
  ShieldSvg,
} from './DonorReleaseIcons'
import styles from './DonorRelease.module.css'

function releaseBlockers(b: Batch): string[] {
  const missing: string[] = []
  if (!b.approved) missing.push('Kitchen approval is still pending.')
  if (!b.verified) missing.push('Recipe declarations must be verified.')
  if (!b.assigned) missing.push('No volunteer transport is assigned.')
  if (!b.windowFits) missing.push('Receiving window does not fit the arrival time.')
  if (b.planning && (b.assignmentId === undefined || b.loadRevision !== b.revision)) {
    missing.push('Transport assignment does not match the current load revision.')
  }
  return missing
}

export function DonorRelease({ batch: b, send }: RoleProps) {
  const [navNotice, setNavNotice] = useState<string | null>(null)
  const s = summary(b)

  // D3c — Paused (for review or ready phase)
  if (b.paused) {
    const isReview = b.phase === 'review'
    return (
      <section className={styles.frame} aria-label="Release paused">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <span className={styles.topBarSpacer} />
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>{isReview ? 'Review paused' : 'Release paused'}</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{b.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroAmber}>
            <ReleaseRings className={styles.rings} stroke="rgba(122,82,0,0.12)" />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.pauseIconBox}><ClockSvg size={22} /></span>
                <span className={styles.pillLight}>
                  <span className={styles.dot} />
                  Waiting
                </span>
              </div>
              <h1 className={styles.heroTitle}>
                {isReview ? 'Review paused by Nuwan' : 'Release paused by Nuwan'}
              </h1>
            </div>
          </div>

          <div className={styles.pauseCard}>
            <div className={styles.pauseRow}>
              <span className={styles.pauseIcon}><ReasonSvg /></span>
              <div>
                <p className={styles.pauseLabel}>Reason</p>
                <p className={styles.pauseText}>Manual hold by the donor (no reason required)</p>
              </div>
            </div>
            <div className={`${styles.pauseRow} ${styles.pauseRowBorder}`}>
              <span className={styles.pauseIcon}><BikeSvg size={17} /></span>
              <div>
                <p className={styles.pauseLabel}>Volunteer</p>
                <p className={styles.pauseText}>Sanduni is told not to leave</p>
              </div>
            </div>
            <div className={`${styles.pauseRow} ${styles.pauseRowBorder}`}>
              <span className={styles.pauseIcon}><HeartSvg /></span>
              <div>
                <p className={styles.pauseLabel}>Recipient</p>
                <p className={styles.pauseText}>Mrs Kamala sees “Paused · waiting for donor”</p>
              </div>
            </div>
            <div className={`${styles.pauseRow} ${styles.pauseRowBorder}`}>
              <span className={styles.pauseIcon}><ShieldSvg size={17} stroke="#A84E12" /></span>
              <div>
                <p className={styles.pauseLabel}>Custody</p>
                <p className={styles.pauseText}>Food stays with Harbourline Hotel</p>
              </div>
            </div>
            <div className={`${styles.pauseRow} ${styles.pauseRowBorder}`}>
              <span className={styles.pauseIcon}><ClockSvg size={17} /></span>
              <div>
                <p className={styles.pauseLabel}>Deadline</p>
                <p className={styles.pauseText}>Good until 8:00 am Wed · never extended</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => send({ type: 'resume' })}
          >
            <ChevronRightSvg size={19} />
            {isReview ? 'Resume review' : 'Resume release'}
          </button>
        </div>
      </section>
    )
  }

  // Review phase — waiting for kitchen approval before release
  if (b.phase === 'review') {
    const blockers = releaseBlockers(b)
    return (
      <section className={styles.frame} aria-label="Awaiting kitchen review">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <span className={styles.topBarSpacer} />
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Release</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{b.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.amberBanner}>
            <PeopleSvg />
            <p>
              <b>Wait for the kitchen to confirm how much it can receive.</b>{' '}
              Temple Community Kitchen is reviewing {b.counted.pastries} pastries and {b.counted.rolls} rolls.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.bagsGrid}>
              <div className={styles.bagBox}>
                <BagSvg size={30} />
                <div>
                  <p className={styles.bagTitle}>Bag 1</p>
                  <p className={styles.bagSub}>{b.counted.pastries} pastries</p>
                </div>
              </div>
              <div className={styles.bagBox}>
                <BagSvg size={30} />
                <div>
                  <p className={styles.bagTitle}>Bag 2</p>
                  <p className={styles.bagSub}>{b.counted.rolls} rolls</p>
                </div>
              </div>
            </div>

            <div className={styles.infoRows}>
              <div className={styles.infoRow}>
                <span className={styles.infoIcon}><ClockSvg /></span>
                <div className={styles.rowBody}>
                  <p className={styles.rowTitle}>Kitchen approval</p>
                  <p className={styles.rowSub}>Pending · Mrs Kamala confirms 50 or 54 items</p>
                </div>
                <span className={styles.blockedPill}>Pending</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoIcon}><ShieldSvg size={18} stroke="#0F1A15" /></span>
                <div className={styles.rowBody}>
                  <p className={styles.rowTitle}>Recipe declarations</p>
                  <p className={styles.rowSub}>{b.verified ? 'Both recipes verified' : 'Verification missing'}</p>
                </div>
                <span className={b.verified ? styles.readyPill : styles.blockedPill}>
                  {b.verified ? 'Ready' : 'Blocked'}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoIcon}><BikeSvg /></span>
                <div className={styles.rowBody}>
                  <p className={styles.rowTitle}>Sanduni · Crew UoM</p>
                  <p className={styles.rowSub}>{b.assigned ? 'Route held · waiting for approval' : 'No volunteer assigned'}</p>
                </div>
                <span className={b.assigned ? styles.readyPill : styles.blockedPill}>
                  {b.assigned ? 'Held' : 'Missing'}
                </span>
              </div>
            </div>
          </div>

          {blockers.length > 0 && (
            <p className={styles.disclaimer}>
              <ShieldSvg />
              <span>Release stays unavailable: {blockers[0]}</span>
            </p>
          )}
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => send({ type: 'pause' })}
          >
            Pause batch
          </button>
        </div>
      </section>
    )
  }

  // D3t — Released / Carrying
  if (b.phase === 'released' || b.phase === 'carrying') {
    const isCarrying = b.phase === 'carrying'
    const retained = s.retained ?? 0
    return (
      <section className={styles.frame} aria-label="Released">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <span className={styles.topBarSpacer} />
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Tonight</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{b.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroForest}>
            <ReleaseRings className={styles.rings} />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.pillDark}>
                  <span className={styles.dot} />
                  Revision {b.revision} released
                </span>
              </div>
              <h1 className={styles.heroTitle}>
                {isCarrying ? 'Sanduni has both bags.' : 'Released. Sanduni is on her way.'}
              </h1>
              <p className={styles.heroSubForest}>
                {isCarrying
                  ? 'Awaiting the kitchen’s count at Temple Community Kitchen.'
                  : 'Have the 2 sealed bags ready at the service entrance.'}
              </p>
            </div>
            <div className={styles.heroArt}>
              <span className={styles.bagSingle}><BagSvg size={52} /></span>
              <span className={styles.bagOverlap}><BagSvg size={52} /></span>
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
                    <p className={styles.tlTitle}>Mrs Kamala accepted {s.approved}</p>
                    <p className={styles.tlSub}>
                      {retained > 0 ? `Rolls ${b.counted.rolls} → ${b.approved?.rolls}` : 'Full capacity kept'}
                    </p>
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
                    <p className={styles.tlTitle}>You released {s.approved} in 2 bags</p>
                    <p className={styles.tlSub}>
                      {retained > 0 ? `${retained} rolls stay with you` : 'All counted items included'}
                    </p>
                  </div>
                  <span className={styles.tlTime}>9:55</span>
                </div>
              </div>

              <div className={styles.tlRow}>
                <div className={styles.tlTrack}>
                  <span className={isCarrying ? styles.tlDotDone : styles.tlDotCurrent} />
                  <span className={isCarrying ? styles.tlLineDone : styles.tlLinePending} />
                </div>
                <div className={styles.tlBody}>
                  <div>
                    <p className={styles.tlTitle}>Sanduni picks up</p>
                    <p className={styles.tlSub}>
                      {isCarrying
                        ? 'Confirmed · both bags scanned at the service entrance'
                        : 'Expected · two bag scans at the service entrance'}
                    </p>
                  </div>
                  <span className={styles.tlTime}>10:12</span>
                </div>
              </div>

              <div className={styles.tlRow}>
                <div className={styles.tlTrack}>
                  <span className={isCarrying ? styles.tlDotCurrent : styles.tlDotPending} />
                </div>
                <div className={styles.tlBodyLast}>
                  <div>
                    <p className={isCarrying ? styles.tlTitle : styles.tlTitleMuted}>Recipient confirms receipt</p>
                    <p className={styles.tlSub}>Expected · window 10:15–11:00 pm</p>
                  </div>
                  <span className={styles.tlTime}>10:45</span>
                </div>
              </div>
            </div>

            <div className={styles.cardDivider} />

            <div className={styles.infoRow}>
              <span className={styles.infoIconAmber}><BikeSvg /></span>
              <div className={styles.rowBody}>
                <p className={styles.rowTitle}>Sanduni · Crew UoM</p>
                <p className={styles.rowSub}>ETA at the hotel 10:05 pm · pickup by 10:30</p>
              </div>
              <span className={styles.readyPill}>{isCarrying ? 'Carrying' : 'En route'}</span>
            </div>
          </div>

          {navNotice && <p className={styles.inlineNotice} role="status">{navNotice}</p>}
        </div>

        <nav aria-label="Donor sections" className={styles.bottomNav}>
          <button
            type="button"
            aria-current="page"
            className={styles.navTabActive}
            onClick={() => setNavNotice(null)}
          >
            <span className={styles.navPillActive}><HomeNavSvg /></span>
            Tonight
          </button>
          <button
            type="button"
            className={styles.navTab}
            onClick={() => setNavNotice('Past donations appear in History after delivery.')}
          >
            <span className={styles.navPill}><HistoryNavSvg /></span>
            History
          </button>
          <button
            type="button"
            className={styles.navTab}
            onClick={() => setNavNotice('Current-batch impact appears after receipt is confirmed.')}
          >
            <span className={styles.navPill}><HeartNavSvg /></span>
            Impact
          </button>
          <button
            type="button"
            className={styles.navTab}
            onClick={() => setNavNotice('Harbourline Hotel profile is planned in follow-up work.')}
          >
            <span className={styles.navPill}><ProfileNavSvg /></span>
            Profile
          </button>
        </nav>
      </section>
    )
  }

  // D3 — Ready to release
  const allowed = canRelease(b)
  const blockers = releaseBlockers(b)
  const retained = s.retained ?? 0

  return (
    <section className={styles.frame} aria-label="Release">
      <div className={styles.content}>
        <header className={styles.topBar}>
          <span className={styles.topBarSpacer} />
          <div className={styles.topBarCenter}>
            <p className={styles.topBarTitle}>Release</p>
            <p className={styles.topBarSub}>
              <span className={styles.dot} />
              Donor · Batch #{b.id}
            </p>
          </div>
          <span className={styles.topBarSpacer} />
        </header>

        <div className={styles.amberBanner}>
          <PeopleSvg />
          <p>
            <b>Mrs Kamala accepted {s.approved} at 9:50 pm.</b>{' '}
            {retained > 0
              ? `Rolls ${b.counted.rolls} → ${b.approved?.rolls}. Arrival window unchanged.`
              : `Full ${b.counted.rolls} rolls kept. Arrival window unchanged.`}
          </p>
        </div>

        <div className={styles.heroForest}>
          <ReleaseRings className={styles.rings} />
          <div className={styles.heroBody}>
            <div className={styles.pillRow}>
              <span className={styles.pillDark}>
                <span className={styles.dot} />
                {allowed ? 'Ready to release' : 'Release blocked'}
              </span>
            </div>
            <h1 className={styles.heroTitle}>Release {s.approved} items</h1>
            <p className={styles.heroSubForest}>
              Only revision {b.revision} is released.{' '}
              {retained > 0
                ? `Keep ${retained} rolls at the hotel — not counted.`
                : 'All counted items are included.'}
            </p>
          </div>
          <div className={styles.heroArt}>
            <span className={styles.bagSingle}><BagSvg /></span>
            <span className={styles.bagOverlap}><BagSvg /></span>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.bagsGrid}>
            <div className={styles.bagBox}>
              <BagSvg size={30} />
              <div>
                <p className={styles.bagTitle}>Bag 1</p>
                <p className={styles.bagSub}>{b.approved?.pastries ?? 0} pastries</p>
              </div>
            </div>
            <div className={styles.bagBox}>
              <BagSvg size={30} />
              <div>
                <p className={styles.bagTitle}>Bag 2</p>
                <p className={styles.bagSub}>{b.approved?.rolls ?? 0} rolls</p>
              </div>
            </div>
          </div>

          <div className={styles.infoRows}>
            <div className={styles.infoRow}>
              <span className={styles.infoIcon}><ClockSvg /></span>
              <div className={styles.rowBody}>
                <p className={styles.rowTitle}>Recipient window 10:15–11:00 pm</p>
                <p className={styles.rowSub}>
                  {b.windowFits
                    ? 'Pickup 10:00–10:30 pm · good until 8:00 am Wed'
                    : 'Blocked · arrival window does not fit'}
                </p>
              </div>
              {!b.windowFits && <span className={styles.blockedPill}>Blocked</span>}
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoIcon}><BikeSvg /></span>
              <div className={styles.rowBody}>
                <p className={styles.rowTitle}>Sanduni · held at 5:20 pm</p>
                <p className={styles.rowSub}>
                  {b.assigned ? 'Waiting for your release' : 'Blocked · no volunteer assigned'}
                </p>
              </div>
              <span className={b.assigned ? styles.readyPill : styles.blockedPill}>
                {b.assigned ? 'Ready' : 'Missing'}
              </span>
            </div>
          </div>
        </div>

        {blockers.length > 0 && (
          <div className={styles.amberBanner} role="status">
            <ShieldSvg size={18} stroke="#7A5200" />
            <p>
              <b>Cannot release yet:</b> {blockers.join(' ')}
            </p>
          </div>
        )}

        <p className={styles.disclaimer}>
          <ShieldSvg />
          <span>If capacity or the route changes again, release freezes until the new revision is reviewed.</span>
        </p>
      </div>

      <div className={styles.footer}>
        <button
          type="button"
          className={styles.primaryButton}
          disabled={!allowed}
          onClick={() => send({ type: 'release' })}
        >
          <CheckSvg />
          Release {s.approved} items to Sanduni
        </button>
        <button
          type="button"
          className={styles.ghostButton}
          onClick={() => send({ type: 'pause' })}
        >
          Pause release
          <ChevronRightSvg />
        </button>
      </div>
    </section>
  )
}
