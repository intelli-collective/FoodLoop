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
