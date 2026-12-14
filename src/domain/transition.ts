import type { Action, Batch } from './batch'
import { summarizePlanning } from './planning'
import { canApprove, canPickup, canPrepareGuestNotice, canRelease, canSubmitCount, isValidCount } from './selectors'

// Invalid, duplicate, out-of-order or stale commands return the original object.
export function transition(b: Batch, { actor, revision, command: c }: Action): Batch {
  if (revision !== b.revision || (b.paused && c.type !== 'resume')) return b
  switch (c.type) {
    case 'listOffer':
      if (actor !== 'donor' || b.phase !== 'estimate' || !b.planning ||
          !summarizePlanning(b.planning).matches.some(({ candidate, eligible }) =>
            eligible && candidate.id === c.candidateId)) return b
      return { ...b, phase: 'offered', candidateId: c.candidateId,
        offerId: `${b.id}-${c.candidateId}`, windowFits: true }
    case 'reserve':
      return actor === 'recipient' && b.phase === 'offered' && b.offerId && c.offerId === b.offerId
        ? { ...b, phase: 'reserved' } : b
    case 'holdRoute':
      return actor === 'volunteer' && (b.phase === 'reserved' || b.phase === 'count') && !b.assignmentId &&
        b.offerId && c.offerId === b.offerId
        ? { ...b, assignmentId: `${b.id}-run-${b.revision}` } : b
    case 'confirmCount':
      if (actor !== 'donor' || b.phase !== 'reserved' || !b.assignmentId || !c.counted ||
          !isValidCount(c.counted)) return b
      return { ...b, phase: 'count', counted: { pastries: c.counted.pastries, rolls: c.counted.rolls },
        declarations: { pastries: 'pending', rolls: 'pending' } }
    case 'reviseCount':
      if (actor !== 'donor' || !b.planning ||
          (b.phase !== 'count' && b.phase !== 'review' && b.phase !== 'ready') ||
          !c.counted || !isValidCount(c.counted) ||
          (c.counted.pastries === b.counted.pastries && c.counted.rolls === b.counted.rolls)) return b
      return { ...b, phase: 'count', revision: b.revision + 1,
        counted: { pastries: c.counted.pastries, rolls: c.counted.rolls },
        approved: null, verified: false, assigned: false, assignmentId: undefined, loadRevision: undefined,
        declarations: { pastries: 'pending', rolls: 'pending' } }
    case 'declare':
      if (actor !== 'donor' || b.phase !== 'count' || !b.declarations ||
          (c.item !== 'pastries' && c.item !== 'rolls') ||
          (c.status !== 'verified' && c.status !== 'unknown') ||
          b.declarations[c.item] === c.status) return b
      return { ...b, declarations: { ...b.declarations, [c.item]: c.status } }
    case 'submitCount':
      return actor === 'donor' && canSubmitCount(b)
        ? { ...b, phase: 'review', verified: true } : b
    case 'pause':
      return actor === 'donor' && (b.phase === 'count' || b.phase === 'review' || b.phase === 'ready')
        ? { ...b, paused: true } : b
    case 'resume':
      return actor === 'donor' && b.paused ? { ...b, paused: false } : b
    case 'decline':
      if (actor !== 'recipient' ||
          (b.phase !== 'offered' && b.phase !== 'reserved' && b.phase !== 'review')) return b
      return { ...b, phase: 'declined',
        ...(b.planning && { assignmentId: undefined, assigned: false }) }
    case 'approve':
      if (actor !== 'recipient' || !canApprove(b, c.rolls)) return b
      return { ...b, revision: b.revision + 1, phase: 'ready',
        ...(b.planning && { assigned: !!b.assignmentId,
          loadRevision: b.assignmentId ? b.revision + 1 : undefined }),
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
    case 'refuseDelivery':
      return actor === 'recipient' && b.phase === 'carrying' && b.approved
        ? { ...b, phase: 'refused', receipt: { outcome: 'refused', accepted: { pastries: 0, rolls: 0 } } }
        : b
    case 'sendThanks':
      if (actor !== 'recipient' || b.phase !== 'received' || !b.receipt || b.thanks ||
          (c.choice !== 'lateRun' && (c.choice !== 'receivedSafely' || b.receipt.outcome !== 'all'))) return b
      return { ...b, thanks: c.choice }
    case 'prepareGuestNotice':
      if (actor !== 'recipient' || !canPrepareGuestNotice(b) || b.noticeChannel === c.channel ||
          (c.channel !== 'print' && c.channel !== 'sms')) return b
      return { ...b, noticeChannel: c.channel }
    case 'withdrawGuestNotice': {
      if (actor !== 'recipient' || !b.noticeChannel) return b
      const { noticeChannel: _, ...rest } = b
      return rest
    }
    default: return b
  }
}
