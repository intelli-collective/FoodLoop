import { useEffect, useReducer, useRef, useState } from 'react'
import { roles, type Role, type Phase, type RoleProps } from '../domain/batch'
import * as Donor from '../features/donor'
import * as Recipient from '../features/recipient'
import * as Volunteer from '../features/volunteer'
import { V5Icon } from '../ui/V5Icon'
import { BatchOverview } from './BatchOverview'
import { PlanningStep } from './PlanningStep'
import { TransportRecoveryPanel } from './TransportRecoveryPanel'
import { ReviseCount } from './ReviseCount'
import { roleNames, StartScreen, type StartRoute } from './StartScreen'
import { emptySession, reduceSession, restore, serialize, storageKey } from './session'
import { roleScreen, type RoleFeature } from './roleScreen'
import styles from './App.module.css'

const views: Record<Role, RoleFeature> = { donor: Donor, recipient: Recipient, volunteer: Volunteer }
const next: Record<Phase, Role> = {
  estimate: 'donor', offered: 'recipient', reserved: 'volunteer', count: 'donor',
  review: 'recipient', ready: 'donor', released: 'volunteer',
  carrying: 'recipient', received: 'donor', refused: 'recipient', declined: 'donor',
}
const pageTitle: Record<Role | StartRoute | 'recipient-sms', string> = {
  welcome: 'FoodLoop',
  roles: 'Choose a role · FoodLoop',
  guide: 'Reviewer guide · FoodLoop',
  donor: 'Donor workspace · FoodLoop',
  recipient: 'Recipient workspace · FoodLoop',
  volunteer: 'Volunteer workspace · FoodLoop',
  'recipient-sms': 'Recipient by SMS · FoodLoop',
}

function readRoute(): Role | StartRoute | 'recipient-sms' {
  if (location.hash === '#/roles') return 'roles'
  if (location.hash === '#/guide') return 'guide'
  if (location.hash === '#/recipient/sms') return views.recipient.SmsEntry ? 'recipient-sms' : 'roles'
  return roles.find(r => location.hash === '#/' + r) ?? 'welcome'
}
function init() {
  try { return restore(sessionStorage.getItem(storageKey)) } catch { return emptySession }
}

export default function App() {
  const [session, dispatch] = useReducer(reduceSession, undefined, init)
  const [route, setRoute] = useState(readRoute)
  const previousRoute = useRef(route)
  const workspace = useRef<HTMLElement>(null)
  const [temporary, setTemporary] = useState(false)
  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    document.title = pageTitle[route]
    if (previousRoute.current === route) return
    previousRoute.current = route
    const target = document.getElementById('screen-title') ?? document.getElementById('workspace')
    target?.focus()
  }, [route])
  useEffect(() => {
    try { sessionStorage.setItem(storageKey, serialize(session)) }
    catch { setTemporary(true) }
  }, [session])
  const b = session.batch
  const started = session.scenario !== 'seeded'
  const suggested = b.paused || (b.phase === 'reserved' && b.assignmentId) ? 'donor'
    : b.phase === 'count' && !b.assignmentId ? 'volunteer' : next[b.phase]
  const storageWarning = temporary && <p role="status">Storage unavailable. Refresh resets this exercise.</p>
  function start(scenario: 'guided' | 'unassisted', role: Role) {
    dispatch({ start: scenario })
    location.hash = '/' + role
  }

  const isStartRoute = route === 'welcome' || route === 'guide' || route === 'roles'
  const SmsEntry = views.recipient.SmsEntry
  if (isStartRoute) return <StartScreen route={route} started={started}
    onStartGuide={() => start('guided', started ? suggested : 'donor')}
    onChooseRole={role => start('unassisted', role)} storageWarning={storageWarning}
    smsAvailable={!!SmsEntry} />

  const role = route === 'recipient-sms' ? 'recipient' : route
  const feature = views[role]
  const View = route === 'recipient-sms' && SmsEntry ? SmsEntry : feature.default
  const screen = route === 'recipient-sms' ? 'owned' : roleScreen(b.phase, feature)
  const showSharedOverview = screen !== 'owned'
  const showForecastFirst = screen === 'planning-fallback' && role === 'donor' && b.phase === 'estimate'
  const send: RoleProps['send'] = command => dispatch({ actor: role, revision: b.revision, command })

  return <div className={styles.frame}>
    <button className={styles.skipWorkspace} onClick={() => workspace.current?.focus()}>
      Skip to workspace
    </button>
    <header className={styles.topbar}>
      <a className={styles.brand} href="#/"><span className={styles.brandMark}><V5Icon name="leaf" /></span>FoodLoop</a>
      <div className={styles.headerActions}>
        <a href="#/guide" aria-label="Reviewer guide">Guide</a>
        <button className="secondary" onClick={() => {
          dispatch('reset')
          const resetRoute = started && session.scenario === 'guided' ? 'donor'
            : started ? 'roles' : 'recipient'
          if (route === resetRoute) workspace.current?.focus()
          else location.hash = '/' + resetRoute
        }}>{started ? 'Reset workspace' : 'Reset demo'}</button>
      </div>
    </header>
    <main ref={workspace} id="workspace" tabIndex={-1} aria-label={roleNames[role] + ' workspace'} className={styles.shell}>
      {showSharedOverview && <div className={styles.intro}>
        <p className={styles.label}>{roleNames[role]} workspace</p>
        <h1 id="screen-title" tabIndex={-1}>{screen === 'planning-fallback' ? 'Tonight’s donation' : 'Tonight’s handover'}</h1>
      </div>}
      <nav aria-label="Switch role" className={styles.roleNav}>
        {roles.map(r => <a key={r} data-role={r} aria-current={role === r ? 'page' : undefined} href={'#/' + r}>
          <V5Icon name={r} size={19} />{roleNames[r]}
        </a>)}
      </nav>
      {showSharedOverview && !showForecastFirst && <BatchOverview batch={b} />}
      {!(showSharedOverview && role === 'volunteer' && b.volunteerOffline) &&
        (screen === 'planning-fallback' ? <PlanningStep batch={b} role={role} send={send} />
          : (screen === 'owned' || b.phase !== 'refused') && <View key={role} batch={b} send={send} />)}
      {showSharedOverview && role === 'recipient' && b.phase === 'carrying' &&
        <button className="secondary" onClick={() => send({ type: 'refuseDelivery' })}>Refuse this delivery</button>}
      {showSharedOverview && <TransportRecoveryPanel key={`transport-${role}`} batch={b} role={role} send={send} />}
      {showSharedOverview && role === 'donor' && b.planning &&
        (b.phase === 'count' || b.phase === 'review' || b.phase === 'ready') &&
        <ReviseCount key={b.revision} batch={b} send={send} />}
      {showForecastFirst && <BatchOverview batch={b} />}
      {session.scenario !== 'unassisted' && suggested !== role &&
        <a className={styles.switch} href={'#/' + suggested}>View as {roleNames[suggested]} →</a>}
      {storageWarning}
      {!started && <footer>This demo starts after count and recipe review.</footer>}
    </main>
  </div>
}
