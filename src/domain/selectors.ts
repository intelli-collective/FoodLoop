import type { Batch, Quantity } from './batch'

export const total = (q: Quantity | null) => q ? q.pastries + q.rolls : 0

export function isValidCount(counted: Quantity): boolean {
  return Number.isSafeInteger(counted.pastries) && counted.pastries >= 0 &&
    Number.isSafeInteger(counted.rolls) && counted.rolls >= 1 &&
    Number.isSafeInteger(total(counted))
}

export function canSubmitCount(b: Batch): boolean {
  return b.phase === 'count' && !b.paused && !!b.assignmentId &&
    b.declarations?.pastries === 'verified' && b.declarations.rolls === 'verified'
}

export function canApprove(b: Batch, rolls: number): boolean {
  if (b.phase !== 'review' || b.paused || !b.verified ||
      !Number.isSafeInteger(rolls) || rolls < 1 || rolls > b.counted.rolls) return false
  if (!b.planning) return true
  const kitchen = b.planning.candidates.find(candidate => candidate.id === b.candidateId)
  return !!kitchen && b.counted.pastries + rolls <= kitchen.capacity
}

export function canRelease(b: Batch): boolean {
  return b.phase === 'ready' && !b.paused && b.approved !== null &&
    b.verified && b.assigned && b.windowFits && !b.volunteerOffline && !b.transportRecovery &&
    (!b.planning || (b.assignmentId !== undefined && b.loadRevision === b.revision)) &&
    b.approved.pastries === b.counted.pastries &&
    b.approved.rolls > 0 && b.approved.rolls <= b.counted.rolls
}
export const canPickup = (b: Batch) => b.phase === 'released' && !b.volunteerOffline &&
  b.scans.includes('214-1') && b.scans.includes('214-2')

export const canPrepareGuestNotice = (b: Batch) =>
  b.phase === 'received' && total(b.receipt?.accepted ?? null) > 0

export function deliveryFollowUp(b: Batch) {
  switch (b.receipt?.outcome) {
    case 'refused': return { owner: 'operator', custody: 'volunteer' } as const
    case 'damagedRolls': return { owner: 'donor', custody: 'recipient' } as const
    case 'missingRoll': return { owner: 'donor', custody: 'unconfirmed' } as const
    default: return null
  }
}

export function summary(b: Batch) {
  const approved = total(b.approved)
  const received = b.receipt ? total(b.receipt.accepted) : null
  return {
    approved,
    retained: b.approved ? total(b.counted) - approved : null,
    received,
    unresolved: received === null ? null : approved - received,
    meals: received === null ? null : Math.round(received * 0.9),
    kilograms: received === null ? null : Number((received * 0.08).toFixed(2)),
    mission: b.phase === 'received' && b.transportRecovery !== 'backupCollected' ? 6 : 5,
  }
}
