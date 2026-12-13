import type { Batch, Quantity } from './batch'

export const total = (q: Quantity | null) => q ? q.pastries + q.rolls : 0
export function canRelease(b: Batch): boolean {
  return b.phase === 'ready' && !b.paused && b.approved !== null &&
    b.verified && b.assigned && b.windowFits &&
    b.approved.pastries === b.counted.pastries &&
    b.approved.rolls > 0 && b.approved.rolls <= b.counted.rolls
}
export const canPickup = (b: Batch) => b.phase === 'released' &&
  b.scans.includes('214-1') && b.scans.includes('214-2')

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
    mission: b.receipt ? 6 : 5,
  }
}
