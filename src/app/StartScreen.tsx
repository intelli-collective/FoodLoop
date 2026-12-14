import type { ReactNode } from 'react'
import routeArtwork from '../assets/shared/v5-welcome-route.svg'
import type { Role } from '../domain/batch'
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

const artwork = {
  loop: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" />
    <path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" /></>,
  leaf: <><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z" />
    <path d="M5 19c3-4 6-6 9-7.5" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z" /></>,
  donor: <><path d="M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
    <path d="M2.5 10h19M9 6.5c0-1 1-1.5 1-2.5M13 6.5c0-1 1-1.5 1-2.5" /></>,
  volunteer: <><circle cx="6" cy="16" r="3.5" /><circle cx="18" cy="16" r="3.5" />
    <path d="M6 16l4-7h5l3 7M9 9h3M12 16l3-7" /></>,
  recipient: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  chevron: <path d="M9 6l6 6-6 6" />,
  sms: <path d="M4 5h16v11H9l-5 4z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5" />,
}

function Icon({ name, size = 20 }: { name: keyof typeof artwork; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {artwork[name]}
  </svg>
}

function WelcomeArtwork() {
  return <div className={styles.artwork} role="img"
    aria-label="Example donation route from a donor, through a volunteer, to Temple Community Kitchen.">
    <img src={routeArtwork} alt="" width={390} height={380} />
    <div className={styles.artworkOverlay} aria-hidden="true">
      {roleCards.map(({ role }) => <div key={role} className={styles.artworkRole} data-role={role}>
        <span className={styles.roleIcon} data-role={role}><Icon name={role} size={30} /></span>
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
        <span className={styles.checkIcon}><Icon name="check" size={16} /></span>
        <div><b>Example receipt</b><span>Temple Community Kitchen</span></div>
      </div>
    </div>
  </div>
}

function SmsUnavailable({ welcomeLabel }: { welcomeLabel: boolean }) {
  return <button className={styles.sms} disabled>
    <Icon name="sms" size={18} />
    <span>{welcomeLabel ? 'No smartphone? Recipient by SMS' : 'SMS-only recipient'}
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
}

export function StartScreen({ route, started, onChooseRole, onStartGuide, storageWarning }: Props) {
  return <div className={styles.screen} data-screen={route}>
    <header className={styles.header}>
      <a className={styles.brand} href="#/">
        <span className={styles.brandIcon}><Icon name={route === 'welcome' ? 'loop' : 'leaf'} /></span>
        FoodLoop
      </a>
      {route === 'welcome' && <span className={styles.language} lang="en"><Icon name="globe" size={15} />English</span>}
      {route === 'roles' && <a className={styles.headerLink} href="#/guide">Guide <Icon name="chevron" size={14} /></a>}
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
        <a className={styles.lightLink} href="#/guide">Back to guide <Icon name="chevron" size={14} /></a>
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
            <span className={styles.roleIcon} data-role={role}><Icon name={role} size={24} /></span>
            <span className={styles.roleCardCopy}><b>{roleNames[role]}</b><span>{description}</span></span>
            <Icon name="chevron" />
          </button>
        </li>)}
      </ul>
      <SmsUnavailable welcomeLabel />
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
          <Icon name="chevron" size={19} />{started ? 'Continue guided journey' : 'Play the full journey'}
        </button>
        <a className={styles.lightLink} href="#/roles">Unassisted test: start at the role screen <Icon name="chevron" size={14} /></a>
      </section>
      <section className={styles.exceptions} aria-labelledby="exceptions-title">
        <h2 id="exceptions-title">Test 2 · Exceptions</h2>
        <ul>
          {exceptions.map(({ title, role, steps }) => <li key={title}>
            {steps ? <details>
              <summary><span>{title}</span><small>{role}</small><Icon name="chevron" size={15} /></summary>
              <p>{steps}</p>
            </details> : <div className={styles.unavailable}>
              <span>{title}</span><small>{role} · Pending</small>
            </div>}
          </li>)}
        </ul>
      </section>
      <SmsUnavailable welcomeLabel={false} />
      <p className={styles.disclosure}><Icon name="spark" size={15} />
        Simulated: forecast, matching, scans and impact. Use this guide or your browser’s back button to return.
      </p>
      {!started && <a className={styles.shortcut} href="#/recipient">Open the handover demo after counting</a>}
      {storageWarning}
    </main>}
  </div>
}
