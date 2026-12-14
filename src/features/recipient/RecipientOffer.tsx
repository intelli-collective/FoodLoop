import { useState } from 'react'
import type { RoleProps } from '../../domain/batch'
import { summarizePlanning } from '../../domain/planning'
import styles from './RecipientOffer.module.css'
import {
  BackSvg,
  BikeSvg,
  CheckSvg,
  ClockSvg,
  HeartSvg,
  KitchenPotSvg,
  LeafSvg,
  MiniRouteMapSvg,
  PastrySvg,
  RingsSvg,
  RollSvg,
  ShieldSvg,
} from './RecipientOfferIcons'

type OfferView = 'offer' | 'plan'
type BackupChoice = 'tonight-1130' | 'morning-730' | 'no-collection'

const backupOptions: readonly { id: BackupChoice; title: string; subtitle: string }[] = [
  { id: 'tonight-1130', title: 'We collect tonight, before 11:30 pm', subtitle: 'Needs our own transport' },
  { id: 'morning-730', title: 'Hotel keeps it chilled · we collect by 7:30 am', subtitle: 'Our helper comes at 7:00 am · default' },
  { id: 'no-collection', title: 'We cannot collect', subtitle: 'Food stays at the hotel and is not donated' },
]

function BottomNav() {
  return (
    <nav aria-label="Recipient sections" className={styles.bottomNav}>
      <span aria-current="page" className={styles.navTabActive}>
        <span className={styles.navPillActive}><KitchenPotSvg /></span>
        Offers
      </span>
      <span className={styles.navTab}>
        <span className={styles.navPill}><ClockSvg size={20} /></span>
        Deliveries
      </span>
      <span className={styles.navTab}>
        <span className={styles.navPill}><HeartSvg size={20} /></span>
        Profile
      </span>
    </nav>
  )
}

export function RecipientDeclined({ batch: b }: { batch: RoleProps['batch'] }) {
  return (
    <section className={styles.frame} aria-label="Offer closed">
      <div className={styles.content}>
        <header className={styles.topBar}>
          <span className={styles.topBarSpacer} />
          <div className={styles.topBarCenter}>
            <p className={styles.topBarTitle}>Offer closed</p>
            <p className={styles.topBarSub}>
              <span className={styles.dotGreen} />
              Recipient · Batch #{b.id}
            </p>
          </div>
          <span className={styles.topBarSpacer} />
        </header>

        <div className={styles.heroDark}>
          <RingsSvg className={styles.rings} stroke="rgba(255,255,255,0.08)" />
          <div className={styles.heroBody}>
            <div className={styles.pillRow}>
              <span className={styles.iconBoxDark}><CheckSvg size={22} /></span>
              <span className={styles.pillDark}>
                <span className={styles.dotOrange} />
                Closed
              </span>
            </div>
            <h1 className={styles.heroTitle}>You said not tonight. The offer is closed.</h1>
          </div>
        </div>

        <div className={styles.listCard}>
          <div className={styles.listRow}>
            <span className={styles.listIconMint}><ShieldSvg size={17} /></span>
            <div>
              <p className={styles.listLabel}>Reason</p>
              <p className={styles.listText}>None needed</p>
            </div>
          </div>
          <div className={styles.listRowBorder}>
            <span className={styles.listIconMint}><KitchenPotSvg /></span>
            <div>
              <p className={styles.listLabel}>Donor</p>
              <p className={styles.listText}>Nuwan is told; the food stays at the hotel</p>
            </div>
          </div>
          <div className={styles.listRowBorder}>
            <span className={styles.listIconMint}><BikeSvg /></span>
            <div>
              <p className={styles.listLabel}>Volunteer</p>
              <p className={styles.listText}>No run is booked or the hold is released</p>
            </div>
          </div>
          <div className={styles.listRowBorder}>
            <span className={styles.listIconMint}><HeartSvg size={17} /></span>
            <div>
              <p className={styles.listLabel}>Future</p>
              <p className={styles.listText}>Saying no never reduces future offers</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </section>
  )
}

export function RecipientOffer({ batch: b, send }: RoleProps) {
  const [view, setView] = useState<OfferView>('offer')
  const [backup, setBackup] = useState<BackupChoice>('morning-730')

  const high = b.planning ? summarizePlanning(b.planning).forecast.high : 55
  const offerId = b.offerId

  // R1c — Delivery plan
  if (view === 'plan') {
    return (
      <section className={styles.frame} aria-label="Delivery plan">
        <div className={styles.content}>
          <header className={styles.topBar}>
            <button
              type="button"
              aria-label="Back"
              className={styles.backButton}
              onClick={() => setView('offer')}
            >
              <BackSvg />
            </button>
            <div className={styles.topBarCenter}>
              <p className={styles.topBarTitle}>Delivery plan</p>
              <p className={styles.topBarSub}>
                <span className={styles.dotGreen} />
                Recipient · Batch #{b.id}
              </p>
            </div>
            <span className={styles.topBarSpacer} />
          </header>

          <div className={styles.heroForest}>
            <RingsSvg className={styles.rings} />
            <div className={styles.heroBody}>
              <div className={styles.pillRow}>
                <span className={styles.iconBoxDark}><ClockSvg size={22} /></span>
                <span className={styles.pillDark}>
                  <span className={styles.dotOrange} />
                  Delivery plan
                </span>
              </div>
              <h1 className={styles.heroTitle}>When can you receive it?</h1>
              <p className={styles.heroSub}>Reserving up to 30 pastries and 25 rolls</p>
            </div>
            <div className={styles.heroArt}>
              <span className={styles.artSingle}><PastrySvg size={58} /></span>
              <span className={styles.artOverlap}><RollSvg size={58} /></span>
            </div>
          </div>

          <div className={styles.card}>
            <p className={styles.windowHeading}>Your receiving window</p>
            <div className={styles.windowBoxes}>
              <div className={styles.windowBox}>
                <p className={styles.windowLabel}>From</p>
                <p className={styles.windowVal}>10:15 pm</p>
              </div>
              <span style={{ color: '#59635d' }}>–</span>
              <div className={styles.windowBox}>
                <p className={styles.windowLabel}>To</p>
                <p className={styles.windowVal}>11:00 pm</p>
              </div>
            </div>
            <p className={styles.windowNote}>
              Separate from the food’s limit (good until 8:00 am). That never moves.
            </p>
          </div>

          <div role="radiogroup" aria-label="Backup if no volunteer" className={styles.radioGroup}>
            <p className={styles.radioHeading}>
              If no volunteer can come <span className={styles.radioHint}>· choose one</span>
            </p>
            {backupOptions.map(option => {
              const selected = backup === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={selected ? styles.radioOptionActive : styles.radioOption}
                  onClick={() => setBackup(option.id)}
                >
                  <span className={selected ? styles.radioCircleActive : styles.radioCircle}>
                    {selected && <CheckSvg size={12} strokeWidth={2.8} />}
                  </span>
                  <span>
                    <span className={styles.radioLabel}>{option.title}</span>
                    <span className={styles.radioSub}>{option.subtitle}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <p className={styles.noteLine}>
            <ShieldSvg size={15} stroke="#0B3D2E" />
            <span>
              Photos and the final count arrive at 9:45 pm (confirm final quantity by 9:50 pm); you can still take less then.
            </span>
          </p>
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.primaryFull}
            disabled={!offerId}
            onClick={() => offerId && send({ type: 'reserve', offerId })}
          >
            <CheckSvg />
            Confirm plan · reserve up to {high}
          </button>
        </div>
        <BottomNav />
      </section>
    )
  }

  // R1 — New offer
  return (
    <section className={styles.frame} aria-label="New offer">
      <div className={styles.content}>
        <header className={styles.header}>
          <span className={styles.kitchenAvatar}><KitchenPotSvg /></span>
          <div className={styles.headerBody}>
            <p className={styles.headerSub}>Temple Community Kitchen</p>
            <p className={styles.headerTitle}>Hello, Mrs Kamala</p>
          </div>
        </header>

        <div className={styles.offerCard}>
          <div className={styles.offerBanner}>
            <span className={styles.offerEyebrow}>
              <span className={styles.pulseWrap}>
                <span className={styles.pulseRing} />
                <span className={styles.pulseCore} />
              </span>
              New offer · #{b.id}
            </span>
            <span className={styles.deadline}>Reserve by 5:30 pm</span>
          </div>

          <div className={styles.offerBody}>
            <div>
              <h1 className={styles.offerTitle}>Fresh bakery food for tonight</h1>
              <p className={styles.offerSubtitle}>From Harbourline Hotel · arrives ~10:45 pm</p>
            </div>

            <div className={styles.foodRow}>
              <span className={styles.foodIconBox}><PastrySvg /></span>
              <div className={styles.rowBody}>
                <p className={styles.foodTitle}>Pastries</p>
                <p className={styles.foodSub}>Contains wheat, milk, egg</p>
              </div>
              <span className={styles.qtyPill}>≤ 30</span>
            </div>

            <div className={styles.foodDivider} />

            <div className={styles.foodRow}>
              <span className={styles.foodIconBox}><RollSvg /></span>
              <div className={styles.rowBody}>
                <p className={styles.foodTitle}>Rolls</p>
                <p className={styles.foodSub}>Contains wheat, sesame</p>
              </div>
              <span className={styles.qtyPill}>≤ 25</span>
            </div>

            <div className={styles.tagRow}>
              <span className={styles.tagForest}><HeartSvg />Free · donated</span>
              <span className={styles.tagMint}><ClockSvg />Good until 8 am</span>
              <span className={styles.tagMint}><LeafSvg />Vegetarian</span>
            </div>

            <div className={styles.allergenBox}>
              <span className={styles.allergenIcon}><ShieldSvg /></span>
              <div>
                <p className={styles.allergenMain}>
                  <b>Contains</b> wheat, milk, egg, sesame · <b>May contain</b> tree nuts, peanuts, soy
                </p>
                <p className={styles.allergenSub}>
                  Provisional until the 9:40 pm declaration. Not tested by FoodLoop.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.volunteerCard}>
          <span className={styles.avatarWrap}>
            <span className={styles.avatarCircle}>SF</span>
            <span className={styles.avatarBadge}><BikeSvg /></span>
          </span>
          <div className={styles.rowBody}>
            <p className={styles.rowTitle}>Suggested volunteer: Sanduni</p>
            <p className={styles.rowSub}>Not confirmed yet · Crew UoM</p>
          </div>
          <span className={styles.miniMap}><MiniRouteMapSvg /></span>
        </div>

        <p className={styles.noteLine}>
          <ShieldSvg stroke="#0B3D2E" />
          <span>Reserve by 5:30 pm. Photos and final count at 9:45 pm. Saying no needs no reason.</span>
        </p>
      </div>

      <div className={styles.actionRow}>
        <button
          type="button"
          className={styles.declineButton}
          onClick={() => send({ type: 'decline' })}
        >
          Not tonight
        </button>
        <button
          type="button"
          className={styles.primaryButton}
          disabled={!offerId}
          onClick={() => setView('plan')}
        >
          <CheckSvg />
          Reserve up to {high}
        </button>
      </div>
      <BottomNav />
    </section>
  )
}
