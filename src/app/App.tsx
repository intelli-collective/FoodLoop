import { useEffect, useReducer, useRef, useState, type ComponentType } from 'react'
import { roles, type Role, type RoleProps } from '../domain/batch'
import Donor from '../features/donor'
import Recipient from '../features/recipient'
import Volunteer from '../features/volunteer'
import { scenarios } from './guide'
import { StartScreen, type StartRoute } from './StartScreen'
import { createSession, reduceSession, restore, serialize, storageKey } from './session'
import { trackHistory } from '../ui/nav'
import { ShellContext } from '../ui/shell'
import styles from './App.module.css'

const views: Record<Role, ComponentType<RoleProps>> = { donor: Donor, recipient: Recipient, volunteer: Volunteer }
const titles: Record<Role | StartRoute, string> = {
  welcome: 'FoodLoop',
  roles: 'Choose a role · FoodLoop',
  guide: 'Reviewer guide · FoodLoop',
  login: 'Log in · FoodLoop',
  signup: 'Sign up · FoodLoop',
  donor: 'Donor · FoodLoop',
  recipient: 'Recipient · FoodLoop',
  volunteer: 'Volunteer · FoodLoop',
}

function readRoute(): Role | StartRoute {
  const first = location.hash.split('/')[1]
  if (first === 'roles' || first === 'guide' || first === 'login' || first === 'signup') return first
  return roles.find(r => r === first) ?? 'welcome'
}

// A new visit begins at the 5 pm estimate. Saved sessions replay their own actions.
function init() {
  try {
    const raw = sessionStorage.getItem(storageKey)
    return raw ? restore(raw) : createSession('guided')
  } catch { return createSession('guided') }
}

export default function App() {
  const [session, dispatch] = useReducer(reduceSession, undefined, init)
  const [hash, setHash] = useState(location.hash)
  const [temporary, setTemporary] = useState(false)
  const route = readRoute()
  const b = session.batch
  const screenKey = `${hash}|${b.phase}|${b.paused}|${b.transportRecovery}`
  const previous = useRef(screenKey)

  useEffect(trackHistory, [])
  useEffect(() => {
    const sync = () => setHash(location.hash)
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    document.title = titles[route]
    if (previous.current === screenKey) return
    previous.current = screenKey
    window.scrollTo(0, 0)
    document.getElementById('screen-title')?.focus({ preventScroll: true })
  }, [route, screenKey])
  useEffect(() => {
    try { sessionStorage.setItem(storageKey, serialize(session)) }
    catch { setTemporary(true) }
  }, [session])

  const storageWarning = temporary &&
    <p role="status" className={styles.warning}>Storage unavailable. Refreshing starts tonight again.</p>
  const restart = (scenario: 'guided' | 'unassisted', path: string) => {
    dispatch({ load: [], scenario })
    location.hash = path
  }

  if (route === 'welcome' || route === 'guide' || route === 'roles' || route === 'login' || route === 'signup') {
    return <StartScreen route={route} storageWarning={storageWarning}
      onStartOver={() => restart(session.scenario === 'guided' ? 'guided' : 'unassisted', '/')}
      onStart={() => dispatch({ start: 'unassisted' })}
      onPlay={() => restart('guided', '/donor')}
      onUnassisted={() => restart('unassisted', '/roles')}
      onScenario={key => {
        dispatch({ load: scenarios[key].steps, scenario: 'guided' })
        location.hash = scenarios[key].path
      }} />
  }

  const View = views[route]
  const send: RoleProps['send'] = command => dispatch({ actor: route, revision: b.revision, command })
  const mode = session.scenario === 'unassisted' ? 'free' : 'guided'
  // With the window closed before the kitchen accepted a load, no backup collection can follow.
  const finished = ['declined', 'refused', 'received'].includes(b.phase) || b.transportRecovery === 'backupFailed' ||
    (b.transportRecovery === 'windowClosed' && b.phase !== 'ready')
  return <ShellContext value={{
    mode, finished,
    onNewNight: () => restart(mode === 'free' ? 'unassisted' : 'guided', '/donor'),
    onExit: () => { if (mode === 'guided') dispatch({ load: [], scenario: 'guided' }); location.hash = '/' },
  }}>
    <View key={route} batch={b} send={send} />
    {storageWarning}
  </ShellContext>
}
