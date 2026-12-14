import { useState } from 'react'
import type { DeclarationStatus, Quantity, RoleProps } from '../../domain/batch'
import { canSubmitCount, total } from '../../domain/selectors'
import {
  BackArrow,
  CameraIcon,
  CheckMark,
  ChevronRight,
  ClockIcon,
  CountRings,
  PastrySvg,
  PersonIcon,
  RollSvg,
  ShieldIcon,
  SparkleIcon,
} from './DonorCountIcons'
import styles from './DonorCount.module.css'

type CountScreen = 'overview' | 'declarations' | 'hold' | 'verified'
type ItemKey = keyof Quantity

interface RecipeMeta {
  title: string
  itemNumber: string
  subtitle: string
  estimate: string
  contains: readonly string[]
  mayContain: readonly string[]
  notPresent: readonly string[]
  evidenceTitle: string
  evidenceSub: string
  disclaimer: string
}

const recipeData: Record<ItemKey, RecipeMeta> = {
  pastries: {
    title: 'Pastries',
    itemNumber: 'Item 1 of 2',
    subtitle: 'Chef Ruwan’s record. Nothing counts as absent until checked.',
    estimate: 'Estimate 20–30',
    contains: ['Gluten (wheat)', 'Milk', 'Eggs'],
    mayContain: ['Tree nuts', 'Peanuts', 'Soy', 'Sesame'],
    notPresent: ['Fish', 'Crustaceans', 'Molluscs', 'Mustard', 'Celery', 'Lupin', 'Sulphites'],
    evidenceTitle: 'Recipe card + flour supplier label',
    evidenceSub: 'Checked by Chef Ruwan · 9:35 pm · almond pastries share the bench',
    disclaimer: 'The donor supplies this. FoodLoop does not test food or confirm cross-contact. Anything not verified holds that item.',
  },
  rolls: {
    title: 'Rolls',
    itemNumber: 'Item 2 of 2',
    subtitle: 'Recorded by Chef Ruwan at 9:37 pm, after the label check.',
    estimate: 'Estimate 15–25',
    contains: ['Gluten (wheat)', 'Sesame'],
    mayContain: [],
    notPresent: [
      'Milk', 'Eggs', 'Peanuts', 'Tree nuts', 'Soy', 'Fish',
      'Crustaceans', 'Molluscs', 'Mustard', 'Celery', 'Lupin', 'Sulphites',
    ],
    evidenceTitle: 'Bakery recipe card + new roll labels',
    evidenceSub: 'Checked by Chef Ruwan · 9:37 pm',
    disclaimer: 'Saving keeps both records with the batch. The recipient sees them before accepting the final count.',
  },
}

function declarationBadge(status: DeclarationStatus): string {
  if (status === 'verified') return 'verified'
  if (status === 'unknown') return 'on hold'
  return 'to review'
}

export function DonorCount({ batch, send }: RoleProps) {
  const [screen, setScreen] = useState<CountScreen>('overview')
  const [activeItem, setActiveItem] = useState<ItemKey>('pastries')
  const [draftCount, setDraftCount] = useState<Quantity>({ pastries: 30, rolls: 24 })

  const declarations = batch.declarations ?? { pastries: 'pending', rolls: 'pending' }
  const pastriesStatus = declarations.pastries
  const rollsStatus = declarations.rolls
  const verifiedCount = (pastriesStatus === 'verified' ? 1 : 0) + (rollsStatus === 'verified' ? 1 : 0)
  const holdItem: ItemKey = rollsStatus === 'unknown' ? 'rolls' : 'pastries'
  const readyToSubmit = canSubmitCount(batch)

  // Reserved phase with volunteer route held: allow confirming/editing the final count (D2 entry)
  if (batch.phase === 'reserved') {
    const validDraft =
      Number.isInteger(draftCount.pastries) &&
      draftCount.pastries >= 0 &&
      Number.isInteger(draftCount.rolls) &&
      draftCount.rolls >= 24

    return (
      <section className={styles.frame} aria-label="Final count">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <span className={styles.topBarSpacer} />
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Final count</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{batch.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroDark}>
            <CountRings className={styles.rings} />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.pillDark}>
                  <span className={styles.dot} />
                  Final count
                </span>
              </div>
              <h1 className={styles.heroTitle}>What’s left tonight?</h1>
              <p className={styles.heroSubDark}>
                {batch.assignmentId
                  ? 'Volunteer route held. Confirm tonight’s final count before checking recipes.'
                  : 'Waiting for a volunteer to hold the route before recording the final count.'}
              </p>
            </div>
            <div className={styles.heroArt}>
              <span className={styles.artSingle}><PastrySvg size={58} /></span>
              <span className={styles.artOverlap}><RollSvg size={58} /></span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.itemRow}>
              <span className={styles.itemThumbPastry}><PastrySvg /></span>
              <div className={styles.rowBody}>
                <label htmlFor="donor-pastries-count" className={styles.itemName}>Pastries</label>
                <p className={styles.itemMeta}>Estimate 20–30</p>
              </div>
              <input
                id="donor-pastries-count"
                type="number"
                min={0}
                className={styles.countInput}
                value={draftCount.pastries}
                onChange={e => setDraftCount(c => ({ ...c, pastries: Number(e.currentTarget.value) }))}
              />
            </div>
            <div className={styles.rowDivider} />
            <div className={styles.itemRow}>
              <span className={styles.itemThumbRoll}><RollSvg /></span>
              <div className={styles.rowBody}>
                <label htmlFor="donor-rolls-count" className={styles.itemName}>Rolls</label>
                <p className={styles.itemMeta}>Estimate 15–25 · min 24</p>
              </div>
              <input
                id="donor-rolls-count"
                type="number"
                min={24}
                className={styles.countInput}
                value={draftCount.rolls}
                onChange={e => setDraftCount(c => ({ ...c, rolls: Number(e.currentTarget.value) }))}
              />
            </div>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Counted</span>
              <span className={styles.totalValue}>{draftCount.pastries + draftCount.rolls} items</span>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.primaryButton}
            disabled={!batch.assignmentId || !validDraft}
            onClick={() => send({ type: 'confirmCount', counted: draftCount })}
          >
            <CheckMark />
            Record {draftCount.pastries} pastries and {draftCount.rolls} rolls
          </button>
        </div>
      </section>
    )
  }

  // D2b — On hold (unknown or missing declaration)
  if (screen === 'hold') {
    const itemName = recipeData[holdItem].title
    const otherName = holdItem === 'rolls' ? 'Pastries' : 'Rolls'
    return (
      <section className={styles.frame} aria-label="Record missing">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <button
              type="button"
              aria-label="Back"
              className={styles.backButton}
              onClick={() => setScreen('overview')}
            >
              <BackArrow />
            </button>
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Final count</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{batch.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroHold}>
            <CountRings className={styles.rings} stroke="rgba(168,78,18,0.14)" />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.holdIconBox}><ShieldIcon size={22} /></span>
                <span className={styles.pillLight}>
                  <span className={styles.dot} />
                  On hold
                </span>
              </div>
              <h1 className={styles.heroTitle}>Required record missing</h1>
              <p className={styles.heroSubHold}>
                {itemName} ({batch.counted[holdItem]}): allergen declaration not verified, so they cannot be released.
              </p>
            </div>
            <div className={styles.heroArt}>
              <span className={styles.artSingle}>
                {holdItem === 'rolls' ? <RollSvg size={56} /> : <PastrySvg size={56} />}
              </span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.allergenGroups}>
              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} />
                  Contains <span className={styles.allergenCount}>(0)</span>
                </span>
                <span className={styles.noneLabel}>None</span>
              </div>
              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} style={{ background: '#b07a00' }} />
                  May contain <span className={styles.allergenCount}>(0)</span>
                </span>
                <span className={styles.noneLabel}>None</span>
              </div>
              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} style={{ background: '#2f7a55' }} />
                  Checked: not present <span className={styles.allergenCount}>(0)</span>
                </span>
                <span className={styles.noneLabel}>None</span>
              </div>
              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} style={{ background: '#8a3a0b' }} />
                  Not verified <span className={styles.allergenCount}>(1)</span>
                </span>
                <div className={styles.chipList}>
                  <span className={styles.chipUnknown}>All 14 allergens</span>
                </div>
              </div>
            </div>
            <p className={styles.itemMeta} style={{ marginTop: 10 }}>
              Nothing is treated as absent. {otherName} are unaffected.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.itemRow}>
              <span className={styles.evidenceIconAmber}><PersonIcon /></span>
              <div className={styles.rowBody}>
                <p className={styles.evidenceTitle}>Who can fix it</p>
                <p className={styles.evidenceSub}>
                  Chef Ruwan records the declaration. Going back keeps this hold.
                </p>
              </div>
            </div>
          </div>

          <p className={styles.disclaimer}>
            <ShieldIcon size={15} stroke="#0B3D2E" />
            <span>Release stays unavailable until a recorded correction exists.</span>
          </p>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => {
              setActiveItem(holdItem)
              setScreen('declarations')
            }}
          >
            <ShieldIcon size={19} />
            Review missing declaration
          </button>
        </div>
      </section>
    )
  }

  // D2c / D2d — Shared item declarations panel (Pastries & Rolls)
  if (screen === 'declarations') {
    const meta = recipeData[activeItem]
    const currentStatus = declarations[activeItem]
    const isUnknown = currentStatus === 'unknown'

    return (
      <section className={styles.frame} aria-label={`${meta.title} declaration`}>
        <div className={styles.content}>
          <header className={styles.topBar}>
            <button
              type="button"
              aria-label="Back"
              className={styles.backButton}
              onClick={() => setScreen('overview')}
            >
              <BackArrow />
            </button>
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Item declarations</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{batch.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroAmber}>
            <CountRings className={styles.rings} stroke="rgba(122,82,0,0.12)" />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.pillLight}>
                  <span className={styles.dot} />
                  {meta.itemNumber}
                </span>
              </div>
              <h1 className={styles.heroTitle}>{meta.title} · {batch.counted[activeItem]}</h1>
              <p className={styles.heroSubAmber}>{meta.subtitle}</p>
            </div>
            <div className={styles.heroArt}>
              <span className={styles.artSingle}>
                {activeItem === 'pastries' ? <PastrySvg size={66} /> : <RollSvg size={66} />}
              </span>
            </div>
          </div>

          <div role="tablist" aria-label="Items" className={styles.tabList}>
            {(['pastries', 'rolls'] as const).map(key => {
              const selected = activeItem === key
              const st = declarations[key]
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={selected ? styles.tabActive : styles.tab}
                  onClick={() => setActiveItem(key)}
                >
                  {key === 'pastries' ? <PastrySvg size={18} /> : <RollSvg size={18} />}
                  {recipeData[key].title}
                  {st === 'verified' ? (
                    <span className={styles.tabVerified}><CheckMark size={14} strokeWidth={2.6} /></span>
                  ) : (
                    <span className={styles.tabPending}>{declarationBadge(st)}</span>
                  )}
                </button>
              )
            })}
          </div>

          <div className={styles.card}>
            <div className={styles.allergenGroups}>
              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} />
                  Contains <span className={styles.allergenCount}>({isUnknown ? 0 : meta.contains.length})</span>
                </span>
                <div className={styles.chipList}>
                  {isUnknown || meta.contains.length === 0 ? (
                    <span className={styles.noneLabel}>None</span>
                  ) : (
                    meta.contains.map(a => <span key={a} className={styles.chipContains}>{a}</span>)
                  )}
                </div>
              </div>

              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} style={{ background: '#b07a00' }} />
                  May contain <span className={styles.allergenCount}>({isUnknown ? 0 : meta.mayContain.length})</span>
                </span>
                <div className={styles.chipList}>
                  {isUnknown || meta.mayContain.length === 0 ? (
                    <span className={styles.noneLabel}>None</span>
                  ) : (
                    meta.mayContain.map(a => <span key={a} className={styles.chipMay}>{a}</span>)
                  )}
                </div>
              </div>

              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} style={{ background: '#2f7a55' }} />
                  Checked: not present{' '}
                  <span className={styles.allergenCount}>({isUnknown ? 0 : meta.notPresent.length})</span>
                </span>
                <div className={styles.chipList}>
                  {isUnknown || meta.notPresent.length === 0 ? (
                    <span className={styles.noneLabel}>None</span>
                  ) : (
                    meta.notPresent.map(a => <span key={a} className={styles.chipClear}>{a}</span>)
                  )}
                </div>
              </div>

              <div className={styles.allergenGroup}>
                <span className={styles.allergenHeading}>
                  <span className={styles.dot} style={{ background: '#8a3a0b' }} />
                  Not verified <span className={styles.allergenCount}>({isUnknown ? 1 : 0})</span>
                </span>
                <div className={styles.chipList}>
                  {isUnknown ? (
                    <span className={styles.chipUnknown}>All 14 allergens</span>
                  ) : (
                    <span className={styles.noneLabel}>None</span>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.declarationControls}>
              <button
                type="button"
                disabled={batch.paused}
                className={currentStatus === 'verified' ? styles.choiceButtonActive : styles.choiceButton}
                onClick={() => send({ type: 'declare', item: activeItem, status: 'verified' })}
              >
                Verify {meta.title.toLowerCase()}
              </button>
              <button
                type="button"
                disabled={batch.paused}
                className={currentStatus === 'unknown' ? styles.choiceHoldActive : styles.choiceButton}
                onClick={() => {
                  send({ type: 'declare', item: activeItem, status: 'unknown' })
                  setScreen('hold')
                }}
              >
                Recipe unknown
              </button>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.itemRow}>
              <span className={styles.evidenceIcon}><PersonIcon /></span>
              <div className={styles.rowBody}>
                <p className={styles.evidenceTitle}>{meta.evidenceTitle}</p>
                <p className={styles.evidenceSub}>{meta.evidenceSub}</p>
              </div>
            </div>
          </div>

          <p className={styles.disclaimer}>
            <ShieldIcon size={15} stroke="#0B3D2E" />
            <span>{meta.disclaimer}</span>
          </p>

          {batch.paused && (
            <p className={styles.pauseNotice} role="status">
              Batch is paused. Resume count on the Final count screen to update declarations.
            </p>
          )}
        </div>

        <div className={styles.footer}>
          {activeItem === 'pastries' ? (
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => setActiveItem('rolls')}
            >
              <ChevronRight size={19} />
              Review rolls
            </button>
          ) : (
            <button
              type="button"
              className={styles.primaryButton}
              disabled={!readyToSubmit}
              onClick={() => setScreen('verified')}
            >
              <CheckMark />
              Save both declarations
            </button>
          )}
        </div>
      </section>
    )
  }

  // D2v — Count ready (both declarations verified)
  if (screen === 'verified') {
    return (
      <section className={styles.frame} aria-label="Count ready">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <button
              type="button"
              aria-label="Back"
              className={styles.backButton}
              onClick={() => {
                setActiveItem('rolls')
                setScreen('declarations')
              }}
            >
              <BackArrow />
            </button>
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Final count</p>
              <p className={styles.topBarSub}>
                <span className={styles.dot} />
                Donor · Batch #{batch.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroForest}>
            <CountRings className={styles.rings} stroke="rgba(255,255,255,0.10)" />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.pillDark}>
                  <span className={styles.dot} />
                  Both records saved
                </span>
              </div>
              <h1 className={styles.heroTitle}>{total(batch.counted)} items ready for review</h1>
              <p className={styles.heroSubForest}>Counted 9:40 pm · due by 9:45 pm</p>
            </div>
            <div className={styles.heroArt}>
              <span className={styles.artSingle}><PastrySvg size={58} /></span>
              <span className={styles.artOverlap}><RollSvg size={58} /></span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.itemRow}>
              <span className={styles.itemThumbPastry}><PastrySvg /></span>
              <div className={styles.rowBody}>
                <p className={styles.itemName}>Pastries</p>
                <p className={styles.itemMeta}>Bag 1 when released</p>
              </div>
              <span className={styles.countValue}>{batch.counted.pastries}</span>
            </div>
            <div style={{ height: 12 }} />
            <div className={styles.itemRow}>
              <span className={styles.itemThumbRoll}><RollSvg /></span>
              <div className={styles.rowBody}>
                <p className={styles.itemName}>Rolls</p>
                <p className={styles.itemMeta}>Bag 2 when released</p>
              </div>
              <span className={styles.countValue}>{batch.counted.rolls}</span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.itemRow}>
              <span className={styles.checkIconMint}><ShieldIcon size={18} /></span>
              <div className={styles.rowBody}>
                <p className={styles.evidenceTitle}>Declarations saved</p>
                <p className={styles.evidenceSub}>Pastries and rolls · Chef Ruwan, 9:35 and 9:37 pm</p>
              </div>
              <span className={styles.mintPill}>{verifiedCount} of 2</span>
            </div>
            <div style={{ height: 10 }} />
            <div className={styles.itemRow}>
              <span className={styles.checkIconMint}><CameraIcon /></span>
              <div className={styles.rowBody}>
                <p className={styles.evidenceTitle}>Food photos</p>
                <p className={styles.evidenceSub}>2 taken · bag photo skipped (optional)</p>
              </div>
              <span className={styles.mintPill}>Done</span>
            </div>
            <div style={{ height: 10 }} />
            <div className={styles.itemRow}>
              <span className={styles.checkIconMint}><ClockIcon /></span>
              <div className={styles.rowBody}>
                <p className={styles.evidenceTitle}>Good until 8:00 am, Wed 9 Dec</p>
                <p className={styles.evidenceSub}>Chef Ruwan · never extended</p>
              </div>
            </div>
          </div>

          <p className={styles.disclaimer}>
            <SparkleIcon />
            <span>
              Next: Mrs Kamala checks the final count. Nothing leaves until she accepts and you release.
            </span>
          </p>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.primaryButton}
            disabled={!readyToSubmit}
            onClick={() => send({ type: 'submitCount' })}
          >
            <ChevronRight size={19} />
            Send final count for review
          </button>
        </div>
      </section>
    )
  }

  // D2 — Final count overview
  const hasHold = pastriesStatus === 'unknown' || rollsStatus === 'unknown'

  return (
    <section className={styles.frame} aria-label="Final count">
      <div className={styles.content}>
        <header className={styles.topBar}>
          <span className={styles.topBarSpacer} />
          <div className={styles.topBarCenter}>
            <p className={styles.topBarTitle}>Final count</p>
            <p className={styles.topBarSub}>
              <span className={styles.dot} />
              Donor · Batch #{batch.id}
            </p>
          </div>
          <span className={styles.topBarSpacer} />
        </header>

        <div className={styles.heroDark}>
          <CountRings className={styles.rings} />
          <div className={styles.heroBody}>
            <div className={styles.pillRow}>
              <span className={styles.pillDark}>
                <span className={styles.dot} />
                {batch.paused ? 'Paused' : hasHold ? 'On hold' : 'Final count'}
              </span>
            </div>
            <h1 className={styles.heroTitle}>What’s left tonight?</h1>
            <p className={styles.heroSubDark}>Counted by Nuwan at 9:40 pm · fixed in this demo</p>
          </div>
          <div className={styles.heroArt}>
            <span className={styles.artSingle}><PastrySvg size={58} /></span>
            <span className={styles.artOverlap}><RollSvg size={58} /></span>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.itemRow}>
            <span className={styles.itemThumbPastry}><PastrySvg /></span>
            <div className={styles.rowBody}>
              <p className={styles.itemName}>Pastries</p>
              <p className={styles.itemMeta}>Estimate 20–30</p>
            </div>
            <span className={styles.countValue}>{batch.counted.pastries}</span>
          </div>
          <div className={styles.rowDivider} />
          <div className={styles.itemRow}>
            <span className={styles.itemThumbRoll}><RollSvg /></span>
            <div className={styles.rowBody}>
              <p className={styles.itemName}>Rolls</p>
              <p className={styles.itemMeta}>Estimate 15–25</p>
            </div>
            <span className={styles.countValue}>{batch.counted.rolls}</span>
          </div>
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Counted</span>
            <span className={styles.totalValue}>{total(batch.counted)} items</span>
          </div>
        </div>

        <div className={styles.sectionWrap}>
          <p className={styles.sectionHeading}>Before release</p>
          <div className={styles.checklistCard}>
            <div className={styles.checkRow}>
              <span className={styles.checkIconPeach}><CameraIcon /></span>
              <span className={styles.rowBody}>
                <span className={styles.checkLabel}>Food photos</span>
                <span className={styles.checkSub}>2 taken · bag photo optional</span>
              </span>
            </div>
            <div className={`${styles.checkRow} ${styles.checkRowBorder}`}>
              <span className={styles.checkIconPeach}><ClockIcon /></span>
              <span className={styles.rowBody}>
                <span className={styles.checkLabel}>Good until 8:00 am, Wed 9 Dec</span>
                <span className={styles.checkSub}>Set by Chef Ruwan · never extended</span>
              </span>
            </div>
            <button
              type="button"
              className={`${styles.checkRowButton} ${styles.checkRowBorder}`}
              onClick={() => setScreen(hasHold ? 'hold' : 'declarations')}
            >
              <span className={styles.checkIconPeach}><ShieldIcon /></span>
              <span className={styles.rowBody}>
                <span className={styles.checkLabel}>Item declarations</span>
                <span className={styles.checkSub}>
                  {hasHold
                    ? 'On hold · missing declaration'
                    : `${verifiedCount} of 2 verified · Chef Ruwan`}
                </span>
              </span>
              <ChevronRight stroke="#59635D" />
            </button>
          </div>
        </div>

        {batch.paused && (
          <p className={styles.pauseNotice} role="status">
            Batch paused. Resume count to continue recipe checks.
          </p>
        )}
      </div>

      <div className={styles.footer}>
        {readyToSubmit ? (
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setScreen('verified')}
          >
            <CheckMark />
            Review ready count
          </button>
        ) : (
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setScreen(hasHold ? 'hold' : 'declarations')}
          >
            <ShieldIcon size={19} />
            {hasHold ? 'Review missing declaration' : 'Review declarations'}
          </button>
        )}
        <button
          type="button"
          className={styles.ghostButton}
          onClick={() => send({ type: batch.paused ? 'resume' : 'pause' })}
        >
          {batch.paused ? 'Resume count' : 'Pause this batch'}
          <ChevronRight size={14} />
        </button>
      </div>
    </section>
  )
}
