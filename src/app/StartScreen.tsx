import type { ReactNode } from 'react'
import accountPhoto from '../assets/shared/account.jpg'
import introPhoto from '../assets/shared/intro.jpg'
import type { Role } from '../domain/batch'
import { Icon, type IconName } from '../ui/icons'
import { scenarios, type ScenarioKey } from './guide'
import styles from './StartScreen.module.css'

export type StartRoute = 'welcome' | 'roles' | 'guide' | 'login' | 'signup'

export const roleNames: Record<Role, string> = {
  donor: 'Donor',
  recipient: 'Recipient',
  volunteer: 'Volunteer',
}

const roleCards = [
  { role: 'donor', user: 'Nuwan', description: 'Harbourline Hotel, with surplus food tonight' },
  { role: 'volunteer', user: 'Sanduni', description: 'Carries food on the way home' },
  { role: 'recipient', user: 'Mrs Kamala', description: 'Temple Community Kitchen, serving meals' },
] as const

const roleIcons: Record<Role, IconName> = { donor: 'pot', volunteer: 'bike', recipient: 'heart' }

/** The photo behind the header, cut by a wave into the green page. */
function Photo({ welcome }: { welcome: boolean }) {
  return <div className={styles.photo}>
    <img src={welcome ? introPhoto : accountPhoto}
      alt={welcome ? 'A hotel cook hands a FoodLoop box to a volunteer with a delivery backpack.' : 'A FoodLoop box full of fresh croissants.'} />
    <svg viewBox="0 0 390 56" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 14C50-4 92 10 140 30s110 26 160 4 70-22 90-18v41H0z" fill="var(--forest)" />
      <path d="M0 14C50-4 92 10 140 30s110 26 160 4 70-22 90-18" fill="none" stroke="#5f9a80" strokeWidth="1.2" />
    </svg>
  </div>
}

/** Shows the account screens only. Fields are never read, stored or sent. */
function AccountForm({ signup, onContinue }: { signup: boolean; onContinue: () => void }) {
  return <main className={styles.account}>
    <div>
      <h1 id="screen-title" tabIndex={-1}>{signup ? 'Join FoodLoop' : 'Welcome back'}</h1>
      <p>{signup ? 'Share, carry or receive good food tonight.' : 'Log in to see tonight’s food.'}</p>
    </div>
    <form autoComplete="off" onSubmit={e => {
      e.preventDefault()
      e.currentTarget.reset()
      onContinue()
      location.hash = '/roles'
    }}>
      {signup && <>
        <fieldset>
          <legend>I am a</legend>
          <div className={styles.accountRoles}>
            {roleCards.map(({ role }, i) => <label key={role}>
              <input type="radio" name="role" defaultChecked={i === 0} />
              <span><Icon name={roleIcons[role]} size={20} />{roleNames[role]}</span>
            </label>)}
          </div>
        </fieldset>
        <label>Name or organisation<input type="text" autoComplete="off" placeholder="Harbourline Hotel" /></label>
      </>}
      <label>Email<input type="email" autoComplete="off" placeholder="name@example.com" /></label>
      <label>Password<input type="password" autoComplete="off" placeholder="••••••••" /></label>
      <p className={styles.accountNote}><Icon name="shield" size={15} />Design preview. Nothing you type is checked, saved or sent.</p>
      <button type="submit" className={styles.primary}>{signup ? 'Create account' : 'Log in'}</button>
    </form>
    <a className={styles.lightLink} href={signup ? '#/login' : '#/signup'}>
      {signup ? 'Already have an account? Log in' : 'New here? Sign up'}<Icon name="chevronRight" size={14} />
    </a>
  </main>
}

function SmsLink({ label }: { label: string }) {
  return <a href="#/recipient/sms" className={styles.sms}><Icon name="chat" size={18} />{label}</a>
}

type Props = {
  route: StartRoute
  onStartOver: () => void
  onStart: () => void
  onPlay: () => void
  onUnassisted: () => void
  onScenario: (key: ScenarioKey) => void
  storageWarning?: ReactNode
}

export function StartScreen({ route, onStartOver, onStart, onPlay, onUnassisted, onScenario, storageWarning }: Props) {
  return <div className={styles.screen} data-screen={route}>
    {(route === 'welcome' || route === 'login' || route === 'signup') && <Photo key={route} welcome={route === 'welcome'} />}
    <header className={styles.header}>
      <a className={styles.brand} href="#/">
        <span className={styles.brandIcon}><Icon name="route" /></span>
        FoodLoop
      </a>
      {route === 'welcome' && <span className={styles.language} lang="en"><Icon name="globe" size={15} />English</span>}
      {route === 'roles' && <a className={styles.headerLink} href="#/guide">Guide <Icon name="chevronRight" size={14} /></a>}
      {(route === 'login' || route === 'signup') && <a className={styles.headerLink} href="#/">Close</a>}
      {route === 'guide' && <span className={styles.guideLabel}>Reviewer guide</span>}
    </header>

    {route === 'welcome' && <main className={styles.welcome}>
      <div className={styles.welcomeCopy}>
        <p className={styles.location}>Colombo · every night</p>
        <h1 id="screen-title" tabIndex={-1}>Good food<br />shouldn’t go to waste.</h1>
        <p>Donors, volunteers and recipients share one plan every night.</p>
      </div>
      <div className={styles.welcomeActions}>
        <a className={styles.primary} href="#/roles" onClick={onStart}>Try it yourself
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
        </a>
        <div className={styles.accountLinks}>
          <a href="#/login">Log in</a>
          <a href="#/signup">Sign up</a>
        </div>
        <a className={styles.lightLink} href="#/guide">See the guided demo <Icon name="chevronRight" size={14} /></a>
      </div>
      {storageWarning}
    </main>}

    {(route === 'login' || route === 'signup') && <AccountForm key={route} signup={route === 'signup'} onContinue={onStart} />}

    {route === 'roles' && <main className={styles.content}>
      <div className={styles.intro}>
        <h1 id="screen-title" tabIndex={-1}>Choose a test user</h1>
        <p>No login needed. All three share the same night, so what one does shows up for the others. Start with the donor.</p>
      </div>
      <ul className={styles.roleCards}>
        {roleCards.map(({ role, user, description }) => <li key={role}>
          <a href={'#/' + role}>
            <span className={styles.roleIcon} data-role={role}><Icon name={roleIcons[role]} size={24} /></span>
            <span className={styles.roleCardCopy}><b>{roleNames[role]} · {user}</b><span>{description}</span></span>
            <Icon name="chevronRight" />
          </a>
        </li>)}
      </ul>
      <SmsLink label="No smartphone? Recipient by SMS" />
      <button type="button" className={styles.shortcut} onClick={onStartOver}>Start tonight over</button>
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
        <button className={styles.primary} onClick={onPlay}>
          <Icon name="chevronRight" size={19} />Play the full journey
        </button>
        <button type="button" className={styles.lightLink} onClick={onUnassisted}>
          Test it freely: choose a user <Icon name="chevronRight" size={14} />
        </button>
      </section>
      <section className={styles.exceptions} aria-labelledby="exceptions-title">
        <h2 id="exceptions-title">Test 2 · Exceptions</h2>
        <ul>
          {(Object.keys(scenarios) as ScenarioKey[]).map(key => <li key={key}>
            <button type="button" onClick={() => onScenario(key)}>
              <span>{scenarios[key].title}</span><small>{scenarios[key].role}</small><Icon name="chevronRight" size={15} />
            </button>
          </li>)}
        </ul>
      </section>
      <SmsLink label="SMS-only recipient" />
      <p className={styles.disclosure}><Icon name="spark" size={15} />
        Simulated: forecast, matching, scans, SMS, calls and connectivity. Dark DEMO buttons stand in for another person.
      </p>
      {storageWarning}
    </main>}
  </div>
}
