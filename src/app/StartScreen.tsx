import type { ReactNode } from 'react'
import routeArtwork from '../assets/shared/v5-welcome-route.svg'
import type { Role } from '../domain/batch'
import { V5Icon } from '../ui/V5Icon'
import styles from './StartScreen.module.css'

export type StartRoute = 'welcome' | 'roles' | 'guide'

export const roleNames: Record<Role, string> = {
  donor: 'Donor',
  recipient: 'Recipient',
  volunteer: 'Volunteer',
}

const roleCards = [
  { role: 'donor', description: 'Hotel kitchen with surplus food tonight' },
  { role: 'volunteer', description: 'Carry food on my way home' },
  { role: 'recipient', description: 'Kitchen, shelter or care home serving meals' },
] as const

const exceptions = [
  { title: 'Missing allergen record', role: 'Donor',
    steps: 'In the guided journey, record the count and mark either recipe unknown. The kitchen review stays blocked.' },
  { title: 'No volunteer says yes', role: 'Donor' },
  { title: 'Backup collection fails', role: 'Recipient' },
  { title: 'Recipient closes early', role: 'Volunteer' },
  { title: 'Poor connection', role: 'Volunteer' },
  { title: 'Bag label or seal problem', role: 'Volunteer' },
  { title: 'Damaged bag on arrival', role: 'Recipient',
    steps: 'After both bags are picked up, switch to Recipient and choose the damaged bag receipt option.' },
  { title: 'One roll missing', role: 'Recipient',
    steps: 'After pickup, switch to Recipient, report one roll missing, then open Donor to check the final record.' },
]

function WelcomeArtwork() {
  return <div className={styles.artwork} role="img"
    aria-label="Example donation route from a donor, through a volunteer, to Temple Community Kitchen.">
    <img src={routeArtwork} alt="" width={390} height={380} />
    <div className={styles.artworkOverlay} aria-hidden="true">
      {roleCards.map(({ role }) => <div key={role} className={styles.artworkRole} data-role={role}>
        <span className={styles.roleIcon} data-role={role}><V5Icon name={role} size={30} /></span>
        <span>{roleNames[role]}</span>
      </div>)}
      <div className={styles.exampleItems}>
        <svg width="30" height="30" viewBox="0 0 64 64">
          <path d="M8 40c2-14 12-24 24-24s22 10 24 24c-4 2-8 1-10-2-2 4-6 6-14 6s-12-2-14-6c-2 3-6 4-10 2z" fill="#F2B44E" />
          <path d="M20 20c3 6 4 14 2 22M32 16v28M44 20c-3 6-4 14-2 22" stroke="#C9822A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M12 38c3 1 6 0 8-2" stroke="#FFE3A6" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
        <div><b>50 items</b><span>example only</span></div>
      </div>
      <div className={styles.exampleReceipt}>
        <span className={styles.checkIcon}><V5Icon name="check" size={16} /></span>
        <div><b>Example receipt</b><span>Temple Community Kitchen</span></div>
      </div>
    </div>
  </div>
}

function SmsLink({ welcomeLabel, available }: { welcomeLabel: boolean; available: boolean }) {
  const label = welcomeLabel ? 'No smartphone? Recipient by SMS' : 'SMS-only recipient'
  if (available) return <a href="#/recipient/sms" className={styles.sms}>
    <V5Icon name="sms" size={18} />{label}
  </a>
  return <button className={styles.sms} disabled>
    <V5Icon name="sms" size={18} />
    <span>{label}
      <small>Coming later</small>
    </span>
  </button>
}

type Props = {
  route: StartRoute
  started: boolean
  onChooseRole: (role: Role) => void
  onStartGuide: () => void
  storageWarning?: ReactNode
  smsAvailable: boolean
}

export function StartScreen({ route, started, onChooseRole, onStartGuide, storageWarning, smsAvailable }: Props) {
  return <div className={styles.screen} data-screen={route}>
    <header className={styles.header}>
      <a className={styles.brand} href="#/">
        <span className={styles.brandIcon}><V5Icon name={route === 'welcome' ? 'loop' : 'leaf'} /></span>
        FoodLoop
      </a>
      {route === 'welcome' && <span className={styles.language} lang="en"><V5Icon name="globe" size={15} />English</span>}
      {route === 'roles' && <a className={styles.headerLink} href="#/guide">Guide <V5Icon name="chevron" size={14} /></a>}
      {route === 'guide' && <span className={styles.guideLabel}>Reviewer guide</span>}
    </header>

    {route === 'welcome' && <main className={styles.welcome}>
      <WelcomeArtwork />
      <div className={styles.welcomeCopy}>
        <p className={styles.location}>Colombo · every night</p>
        <h1 id="screen-title" tabIndex={-1}>Good food<br />shouldn’t go to waste.</h1>
        <p>Donors, volunteers and recipients share one plan every night.</p>
      </div>
      <div className={styles.welcomeActions}>
        <a className={styles.primary} href="#/roles">{started ? 'Choose a role' : 'Get started'}</a>
        <a className={styles.lightLink} href="#/guide">Back to guide <V5Icon name="chevron" size={14} /></a>
      </div>
      {storageWarning}
    </main>}

    {route === 'roles' && <main className={styles.content}>
      <div className={styles.intro}>
        <h1 id="screen-title" tabIndex={-1}>Who are you in this demo?</h1>
        <p>Pick a role. You can switch roles at each handoff.</p>
      </div>
      <ul className={styles.roleCards}>
        {roleCards.map(({ role, description }) => <li key={role}>
          <button onClick={() => onChooseRole(role)}>
            <span className={styles.roleIcon} data-role={role}><V5Icon name={role} size={24} /></span>
            <span className={styles.roleCardCopy}><b>{roleNames[role]}</b><span>{description}</span></span>
            <V5Icon name="chevron" />
          </button>
        </li>)}
      </ul>
      <SmsLink welcomeLabel available={smsAvailable} />
      {storageWarning}
    </main>}

    {route === 'guide' && <main className={styles.content}>
      <div className={styles.intro}>
        <h1 id="screen-title" tabIndex={-1}>Follow one donation</h1>
        <p>Batch #214 · Tue 8 Dec · sample data</p>
      </div>
      <section className={styles.journey} aria-labelledby="journey-title">
        <h2 id="journey-title">Test 1 · Normal journey</h2>
        <p>Estimate → reserve → hold → count → the recipient decides how much travels → release → two-bag pickup → receipt → record.</p>
        <button className={styles.primary} onClick={onStartGuide}>
          <V5Icon name="chevron" size={19} />{started ? 'Continue guided journey' : 'Play the full journey'}
        </button>
        <a className={styles.lightLink} href="#/roles">Unassisted test: start at the role screen <V5Icon name="chevron" size={14} /></a>
      </section>
      <section className={styles.exceptions} aria-labelledby="exceptions-title">
        <h2 id="exceptions-title">Test 2 · Exceptions</h2>
        <ul>
          {exceptions.map(({ title, role, steps }) => <li key={title}>
            {steps ? <details>
              <summary><span>{title}</span><small>{role}</small><V5Icon name="chevron" size={15} /></summary>
              <p>{steps}</p>
            </details> : <div className={styles.unavailable}>
              <span>{title}</span><small>{role} · Pending</small>
            </div>}
          </li>)}
        </ul>
      </section>
      <SmsLink welcomeLabel={false} available={smsAvailable} />
      <p className={styles.disclosure}><V5Icon name="spark" size={15} />
        Simulated: forecast, matching, scans and impact. Use this guide or your browser’s back button to return.
      </p>
      {!started && <a className={styles.shortcut} href="#/recipient">Open the handover demo after counting</a>}
      {storageWarning}
    </main>}
  </div>
}
