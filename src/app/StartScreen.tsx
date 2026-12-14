import handoverPhoto from '../assets/shared/food-handover.webp'
import { roles, type Role } from '../domain/batch'
import { Panel } from '../ui/Panel'
import styles from './App.module.css'

export type StartRoute = 'welcome' | 'roles' | 'guide'

export const roleNames: Record<Role, string> = {
  donor: 'Donor',
  recipient: 'Recipient',
  volunteer: 'Volunteer',
}

const roleDescriptions: Record<Role, string> = {
  donor: 'List surplus food and prepare it for collection.',
  recipient: 'Plan what your kitchen can receive.',
  volunteer: 'Collect and deliver food to a local kitchen.',
}

type Props = {
  route: StartRoute
  started: boolean
  onChooseRole: (role: Role) => void
  onStartGuide: () => void
}

export function StartScreen({ route, started, onChooseRole, onStartGuide }: Props) {
  if (route === 'welcome') return <section className={styles.welcome}>
    <div className={styles.welcomeCopy}>
      <h1 id="screen-title" tabIndex={-1}>Share surplus food with a local kitchen</h1>
      <p>FoodLoop connects donors, community kitchens and volunteers to plan collections and track handovers.</p>
      <a className={styles.primaryLink} href="#/roles">{started ? 'Choose a role' : 'Get started'}</a>
      <p className={styles.sampleNote}>This workspace uses fictional food donations.</p>
    </div>
    <div className={styles.welcomePhoto}>
      <img src={handoverPhoto} alt="" width={1200} height={800} />
    </div>
  </section>

  if (route === 'roles') return <section className={styles.startContent}>
    <div className={styles.intro}>
      <h1 id="screen-title" tabIndex={-1}>How are you taking part?</h1>
      <p>Choose a role. You can switch at any time during a donation.</p>
    </div>
    <ul className={styles.roleCards}>
      {roles.map(role => <li key={role}>
        <button data-role={role} onClick={() => onChooseRole(role)}>
          <span className={styles.roleCardCopy}>
            <b>{roleNames[role]}</b>
            <span>{roleDescriptions[role]}</span>
          </span>
          <span className={styles.roleArrow} aria-hidden="true">→</span>
        </button>
      </li>)}
    </ul>
  </section>

  return <section className={styles.startContent}>
    <div className={styles.intro}>
      <h1 id="screen-title" tabIndex={-1}>Reviewer guide</h1>
      <p>Follow a donation from the first surplus estimate through the kitchen’s receipt.</p>
    </div>
    <Panel title="Review the workflow">
      <p>The guided journey suggests who acts next. Open role selection to explore without those hints.</p>
      <button onClick={onStartGuide}>{started ? 'Continue guided journey' : 'Start guided journey'}</button>
      <a className={styles.switch} href="#/roles">Choose a role for unassisted testing</a>
      {!started && <a className={styles.switch} href="#/recipient">Open the handover demo after counting</a>}
    </Panel>
    <p className={styles.sampleNote}>Forecasts, matching, scans and impact use simulated data.</p>
  </section>
}
