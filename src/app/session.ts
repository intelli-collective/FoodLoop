import { roles, type Action, type Batch } from '../domain/batch'
import { transition } from '../domain/transition'
import { initialBatch } from '../scenarios/initial'
import { plannedBatch } from '../scenarios/planning'

export const storageKey = 'foodloop:v1:214'
type Scenario = 'seeded' | 'guided' | 'unassisted'
export type Session = { scenario: Scenario; batch: Batch; actions: Action[] }
export type ScenarioStep = readonly [Action['actor'], Action['command']]
type SessionAction = Action | 'reset' | { start: Exclude<Scenario, 'seeded'> } |
  { load: readonly ScenarioStep[]; scenario: Exclude<Scenario, 'seeded'> }

export function createSession(scenario: Scenario): Session {
  return { scenario, batch: scenario === 'seeded' ? initialBatch : plannedBatch, actions: [] }
}

export const emptySession = createSession('seeded')

export function reduceSession(s: Session, action: SessionAction): Session {
  if (action === 'reset') return createSession(s.scenario)
  // Guide links replay legal commands from the start, so every guard still applies.
  if ('load' in action) return action.load.reduce(
    (next, [actor, command]) => reduceSession(next, { actor, command, revision: next.batch.revision }),
    createSession(action.scenario))
  if ('start' in action) return s.scenario === 'seeded'
    ? createSession(action.start) : { ...s, scenario: action.start }
  const batch = transition(s.batch, action)
  return batch === s.batch ? s : { ...s, batch, actions: [...s.actions, action] }
}

export function serialize(s: Session): string {
  return JSON.stringify(s.scenario === 'seeded' ? s.actions : {
    scenario: s.scenario, actions: s.actions,
  })
}

// Restore by replaying legal actions. Never trust a cached phase, tally or receipt.
export function restore(raw: string | null): Session {
  if (!raw) return emptySession
  try {
    const saved = JSON.parse(raw)
    if (Array.isArray(saved)) return replay(emptySession, saved)
    if (saved?.scenario !== 'guided' && saved?.scenario !== 'unassisted') return emptySession
    return replay(createSession(saved.scenario), saved.actions)
  } catch {
    return emptySession
  }
}

function replay(initial: Session, actions: unknown): Session {
  if (!Array.isArray(actions)) return initial
  let s = initial
  for (const action of actions) {
    if (!action || !roles.includes(action.actor) || !action.command) return initial
    const next = reduceSession(s, { actor: action.actor, revision: action.revision, command: action.command })
    if (next === s) return initial
    s = next
  }
  return s
}
