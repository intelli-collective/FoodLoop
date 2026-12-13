import { useEffect, useReducer, useState } from 'react'
import { roles, type Role, type Phase, type RoleProps } from '../domain/batch'
import { summary, total } from '../domain/selectors'
import Donor from '../features/donor'
import Recipient from '../features/recipient'
import Volunteer from '../features/volunteer'
import { emptySession, reduceSession, restore, storageKey } from './session'
import styles from './App.module.css'

const views = { donor: Donor, recipient: Recipient, volunteer: Volunteer }
const next: Record<Phase, Role> = {
  review: 'recipient', ready: 'donor', released: 'volunteer',
  carrying: 'recipient', received: 'donor', declined: 'donor',
}
const status: Record<Phase, string> = {
  review: 'Kitchen review', ready: 'Ready for release', released: 'Pickup authorized',
  carrying: 'In transit', received: 'Receipt recorded', declined: 'Declined',
}
function readRole(): Role {
  return roles.find(r => location.hash === '#/' + r) ?? 'recipient'
}
function init() {
  try { return restore(sessionStorage.getItem(storageKey)) } catch { return emptySession }
}

export default function App() {
  const [session, dispatch] = useReducer(reduceSession, undefined, init)
  const [role, setRole] = useState(readRole)
  const [temporary, setTemporary] = useState(false)
  useEffect(() => {
    const sync = () => setRole(readRole())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    try { sessionStorage.setItem(storageKey, JSON.stringify(session.actions)) }
    catch { setTemporary(true) }
  }, [session])
  const b = session.batch
  const s = summary(b)
  const View = views[role]
  const suggested = b.paused ? 'donor' : next[b.phase]
  const send: RoleProps['send'] = command => dispatch({ actor: role, revision: b.revision, command })

  return <main className={styles.shell}>
    <header><strong>FoodLoop</strong>
      <button className="secondary" onClick={() => {
        dispatch('reset')
        location.hash = '/recipient'
      }}>Reset demo</button>
    </header>
    <p className={styles.label}>Integration sandbox · Sample data</p>
    <h1>Tonight’s handover</h1>
    <nav aria-label="Demo role">
      {roles.map(r => <a key={r} aria-current={role === r ? 'page' : undefined} href={'#/' + r}>{r}</a>)}
    </nav>
    <section className={styles.summary} aria-live="polite">
      <small>Batch #{b.id} · Revision {b.revision}</small>
      <h2>{b.paused ? 'Paused' : status[b.phase]}</h2>
      <div>{total(b.counted)} counted · {b.approved ? s.approved + ' approved' : 'Approval pending'}</div>
      {b.receipt && <div>{s.received} received · {s.unresolved} unresolved</div>}
    </section>
    <View batch={b} send={send} />
    {suggested !== role && <a className={styles.switch} href={'#/' + suggested}>View as {suggested} →</a>}
    {temporary && <p role="status">Storage unavailable. Refresh resets this exercise.</p>}
    <footer>Starts after count and recipe review. Role changes leave the batch unchanged.</footer>
  </main>
}
