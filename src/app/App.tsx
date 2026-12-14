import { useEffect, useReducer, useRef, useState } from 'react'
import { roles, type Role, type Phase, type RoleProps } from '../domain/batch'
import { summary, total } from '../domain/selectors'
import Donor from '../features/donor'
import Recipient from '../features/recipient'
import Volunteer from '../features/volunteer'
import { PlanningStep } from './PlanningStep'
import { roleNames, StartScreen, type StartRoute } from './StartScreen'
import { emptySession, reduceSession, restore, serialize, storageKey } from './session'
import styles from './App.module.css'

const views = { donor: Donor, recipient: Recipient, volunteer: Volunteer }
const next: Record<Phase, Role> = {
  estimate: 'donor', offered: 'recipient', reserved: 'volunteer', count: 'donor',
  review: 'recipient', ready: 'donor', released: 'volunteer',
  carrying: 'recipient', received: 'donor', declined: 'donor',
}
const status: Record<Phase, string> = {
  estimate: 'Estimate and match', offered: 'Offer sent', reserved: 'Preparing handover', count: 'Recipe review',
  review: 'Kitchen review', ready: 'Ready for release', released: 'Pickup authorized',
  carrying: 'In transit', received: 'Receipt recorded', declined: 'Declined',
}
function readRoute(): Role | StartRoute {
  if (location.hash === '#/roles') return 'roles'
  if (location.hash === '#/guide') return 'guide'
  return roles.find(r => location.hash === '#/' + r) ?? 'welcome'
}
function init() {
  try { return restore(sessionStorage.getItem(storageKey)) } catch { return emptySession }
}

export default function App() {
  const [session, dispatch] = useReducer(reduceSession, undefined, init)
  const [route, setRoute] = useState(readRoute)
  const previousRoute = useRef(route)
  const [temporary, setTemporary] = useState(false)
  useEffect(() => {
    const sync = () => setRoute(readRoute())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    if (previousRoute.current === route) return
    previousRoute.current = route
    document.getElementById('screen-title')?.focus()
  }, [route])
  useEffect(() => {
    try { sessionStorage.setItem(storageKey, serialize(session)) }
    catch { setTemporary(true) }
  }, [session])
  const b = session.batch
  const started = session.scenario !== 'seeded'
  const suggested = b.paused || (b.phase === 'reserved' && b.assignmentId) ? 'donor' : next[b.phase]
  const storageWarning = temporary && <p role="status">Storage unavailable. Refresh resets this exercise.</p>
  function start(scenario: 'guided' | 'unassisted', role: Role) {
    dispatch({ start: scenario })
    location.hash = '/' + role
  }

  const isStartRoute = route === 'welcome' || route === 'guide' || route === 'roles'
  if (isStartRoute) return <div className={styles.frame}>
    <header className={styles.topbar}>
      <a className={styles.brand} href="#/">FoodLoop</a>
      {route !== 'guide' && <a href="#/guide">Reviewer guide</a>}
    </header>
    <main className={styles.shell}>
      <StartScreen route={route} started={started}
        onStartGuide={() => start('guided', started ? suggested : 'donor')}
        onChooseRole={role => start('unassisted', role)} />
      {storageWarning}
    </main>
  </div>

  const role = route
  const s = summary(b)
  const View = views[role]
  const planning = b.phase === 'estimate' || b.phase === 'offered' || b.phase === 'reserved' || b.phase === 'count'
  const send: RoleProps['send'] = command => dispatch({ actor: role, revision: b.revision, command })

  return <div className={styles.frame}>
    <header className={styles.topbar}>
      <a className={styles.brand} href="#/">FoodLoop</a>
      <div className={styles.headerActions}>
        <a href="#/guide">Reviewer guide</a>
        <button className="secondary" onClick={() => {
          dispatch('reset')
          location.hash = started && session.scenario === 'guided' ? '/donor'
            : started ? '/roles' : '/recipient'
        }}>{started ? 'Reset workspace' : 'Reset demo'}</button>
      </div>
    </header>
    <main className={styles.shell}>
      <div className={styles.intro}>
        <p className={styles.label}>{roleNames[role]} workspace</p>
        <h1 id="screen-title" tabIndex={-1}>{planning ? 'Tonight’s donation' : 'Tonight’s handover'}</h1>
      </div>
      <nav aria-label="Switch role" className={styles.roleNav}>
        {roles.map(r => <a key={r} aria-current={role === r ? 'page' : undefined} href={'#/' + r}>{roleNames[r]}</a>)}
      </nav>
      <section className={styles.summary} aria-live="polite">
        <div className={styles.batchMeta}>
          <small>Batch #{b.id} · Revision {b.revision}</small>
          <small>Sample data</small>
        </div>
        <h2>{b.paused ? 'Paused' : status[b.phase]}</h2>
        {(!started || total(b.counted) > 0) &&
          <div>{total(b.counted)} counted · {b.approved ? s.approved + ' approved' : 'Approval pending'}</div>}
        {b.receipt && <div>{s.received} received · {s.unresolved} unresolved</div>}
      </section>
      {planning ? <PlanningStep batch={b} role={role} send={send} /> : <View batch={b} send={send} />}
      {session.scenario !== 'unassisted' && suggested !== role &&
        <a className={styles.switch} href={'#/' + suggested}>View as {roleNames[suggested]} →</a>}
      {storageWarning}
      {!started && <footer>This demo starts after count and recipe review.</footer>}
    </main>
  </div>
}
