import type { Action, Batch } from './batch'
import { canPickup, canRelease } from './selectors'

// Invalid, duplicate, out-of-order or stale commands return the original object.
export function transition(b: Batch, { actor, revision, command: c }: Action): Batch {
  if (revision !== b.revision || (b.paused && c.type !== 'resume')) return b
  switch (c.type) {
    case 'pause':
      return actor === 'donor' && (b.phase === 'review' || b.phase === 'ready')
        ? { ...b, paused: true } : b
    case 'resume':
      return actor === 'donor' && b.paused ? { ...b, paused: false } : b
    case 'decline':
      return actor === 'recipient' && b.phase === 'review' ? { ...b, phase: 'declined' } : b
    case 'approve':
      if (actor !== 'recipient' || b.phase !== 'review' || !b.verified ||
          ![20, 24].includes(c.rolls) || c.rolls > b.counted.rolls) return b
      return { ...b, revision: b.revision + 1, phase: 'ready',
        approved: { pastries: b.counted.pastries, rolls: c.rolls } }
    case 'release':
      return actor === 'donor' && canRelease(b) ? { ...b, phase: 'released' } : b
    case 'scan':
      if (actor !== 'volunteer' || b.phase !== 'released' ||
          !['214-1', '214-2'].includes(c.id) || b.scans.includes(c.id)) return b
      return { ...b, scans: [...b.scans, c.id] }
    case 'pickup':
      return actor === 'volunteer' && canPickup(b) ? { ...b, phase: 'carrying' } : b
    case 'receive': {
      if (actor !== 'recipient' || b.phase !== 'carrying' || !b.approved ||
          !['all', 'missingRoll', 'damagedRolls'].includes(c.outcome)) return b
      const rolls = c.outcome === 'damagedRolls' ? 0 :
        b.approved.rolls - (c.outcome === 'missingRoll' ? 1 : 0)
      return { ...b, phase: 'received', receipt: { outcome: c.outcome,
        accepted: { pastries: b.approved.pastries, rolls } } }
    }
    default: return b
  }
}
