import { roles, type Action, type Batch } from '../domain/batch'
import { transition } from '../domain/transition'
import { initialBatch } from '../scenarios/initial'

export const storageKey = 'foodloop:v1:214'
export type Session = { batch: Batch; actions: Action[] }
export const emptySession: Session = { batch: initialBatch, actions: [] }

export function reduceSession(s: Session, action: Action | 'reset'): Session {
  if (action === 'reset') return emptySession
  const batch = transition(s.batch, action)
  return batch === s.batch ? s : { batch, actions: [...s.actions, action] }
}

// Restore by replaying legal actions. Never trust a cached phase, tally or receipt.
export function restore(raw: string | null): Session {
  if (!raw) return emptySession
  try {
    const actions: unknown = JSON.parse(raw)
    if (!Array.isArray(actions)) return emptySession
    let s = emptySession
    for (const action of actions) {
      if (!action || !roles.includes(action.actor) || !action.command) return emptySession
      const next = reduceSession(s, action)
      if (next === s) return emptySession
      s = next
    }
    return s
  } catch {
    return emptySession
  }
}
