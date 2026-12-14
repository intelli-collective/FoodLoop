import { useEffect, useState } from 'react'
import type { Role } from '../domain/batch'

const read = (role: Role) => {
  if (typeof location === 'undefined') return ''
  const [, current, view = ''] = location.hash.split('/')
  return current === role ? view : ''
}

export const viewPath = (role: Role, view = '') => `#/${role}${view ? '/' + view : ''}`

/** The screen inside a role, kept in the hash so browser Back works. Never a workflow command. */
export function useView(role: Role): [string, (view?: string) => void] {
  const [view, setView] = useState(() => read(role))
  useEffect(() => {
    const sync = () => setView(read(role))
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [role])
  return [view, next => { location.hash = viewPath(role, next).slice(1) }]
}

// Each history entry carries its position, so Back can tell whether the app has anywhere to return to.
const position = () => Number(history.state?.foodloop ?? 0)
let current = 0

export function trackHistory() {
  const mark = () => {
    if (history.state?.foodloop === undefined) history.replaceState({ foodloop: current + 1 }, '')
    current = position()
  }
  if (history.state?.foodloop === undefined) history.replaceState({ foodloop: 0 }, '')
  current = position()
  window.addEventListener('hashchange', mark)
  return () => window.removeEventListener('hashchange', mark)
}

const shown = () => document.getElementById('root')?.textContent

/**
 * Returns to the screen the person came from. The batch may have moved on since, so entries that
 * now show the same screen are skipped. A screen opened directly uses the fallback address.
 */
export function goBack(fallback: string) {
  const before = shown()
  const step = () => {
    if (position() <= 0) { location.hash = fallback.slice(1); return }
    window.addEventListener('hashchange', () => setTimeout(() => { if (shown() === before) step() }, 30), { once: true })
    history.back()
  }
  step()
}
