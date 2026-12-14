import { canMarkAllergens, isValidMark } from './allergens'
import type { Action, Batch } from './batch'
import { summarizePlanning } from './planning'
import { canApprove, canPickup, canPrepareGuestNotice, canRelease, canSubmitCount, isValidCount } from './selectors'

const isValidAmount = (n: number, max: number) => Number.isSafeInteger(n) && n >= 0 && n <= max

// Invalid, duplicate, out-of-order or stale commands return the original object.
export function transition(b: Batch, { actor, revision, command: c }: Action): Batch {
  if (revision !== b.revision) return b
  if (b.paused && c.type !== 'resume' && c.type !== 'retryConnection' &&
      c.type !== 'withdrawRoute' && c.type !== 'closeDeliveryWindow') return b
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
    case 'holdRoute': {
      const awaitingApprovedRoute = b.phase === 'ready' && b.transportRecovery === 'withdrawn'
      if (actor !== 'volunteer' || b.assignmentId || b.assigned || !b.offerId || c.offerId !== b.offerId ||
          !b.windowFits || b.volunteerOffline ||
          !(b.phase === 'reserved' || b.phase === 'count' || b.phase === 'review' || awaitingApprovedRoute)) return b
      return { ...b, assignmentId: `${b.id}-run-${b.revision}`, transportRecovery: undefined,
        ...(awaitingApprovedRoute && { assigned: true, loadRevision: b.revision }) }
    }
    case 'confirmCount':
      if (actor !== 'donor' || b.phase !== 'reserved' || !b.assignmentId || !c.counted ||
          !isValidCount(c.counted)) return b
      return { ...b, phase: 'count', counted: { pastries: c.counted.pastries, rolls: c.counted.rolls },
        declarations: { pastries: 'pending', rolls: 'pending' } }
    case 'reviseCount':
      if (actor !== 'donor' || !b.planning ||
          b.transportRecovery === 'backupPending' || b.transportRecovery === 'backupFailed' ||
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
    case 'markAllergens':
      if (actor !== 'donor' || !canMarkAllergens(b) || (c.item !== 'pastries' && c.item !== 'rolls') ||
          !isValidMark(c)) return b
      // A changed record must be declared again before the count can be sent.
      return { ...b, allergens: { ...b.allergens, [c.item]: { contains: c.contains, may: c.may } },
        ...(b.declarations && { declarations: { ...b.declarations, [c.item]: 'pending' as const } }) }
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
      if (actor !== 'volunteer' || b.phase !== 'released' || b.volunteerOffline ||
          !['214-1', '214-2'].includes(c.id) || b.scans.includes(c.id)) return b
      return { ...b, scans: [...b.scans, c.id] }
    case 'pickup':
      return actor === 'volunteer' && canPickup(b) ? { ...b, phase: 'carrying' } : b
    case 'receive': {
      if (actor !== 'recipient' || b.phase !== 'carrying' || !b.approved ||
          !['all', 'missingRoll', 'damagedRolls'].includes(c.outcome)) return b
      if (c.accepted) {
        // The kitchen's own count: never more than was sent, and something must differ.
        const { pastries, rolls } = c.accepted
        if (c.outcome !== 'missingRoll' || !isValidAmount(pastries, b.approved.pastries) ||
            !isValidAmount(rolls, b.approved.rolls) || pastries + rolls < 1 ||
            pastries + rolls === b.approved.pastries + b.approved.rolls) return b
        return { ...b, phase: 'received', receipt: { outcome: 'missingRoll', accepted: { pastries, rolls } } }
      }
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
      if (actor !== 'recipient' || b.phase !== 'received' || !b.receipt || b.thanks || b.transportRecovery === 'backupCollected' ||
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
    case 'withdrawRoute':
    case 'closeDeliveryWindow': {
      if (!['reserved', 'count', 'review', 'ready', 'released'].includes(b.phase)) return b
      if (c.type === 'withdrawRoute') {
        if (actor !== 'volunteer' || (!b.assigned && !b.assignmentId)) return b
      } else if (actor !== 'recipient' || !b.windowFits) return b
      if (b.transportRecovery === 'backupPending' || b.transportRecovery === 'backupFailed') {
        return { ...b, windowFits: false }
      }
      return { ...b, revision: b.revision + 1, phase: b.phase === 'released' ? 'ready' : b.phase,
        assigned: false, assignmentId: undefined, loadRevision: undefined, scans: [],
        windowFits: c.type === 'withdrawRoute' && b.windowFits,
        transportRecovery: c.type === 'withdrawRoute' ? 'withdrawn' : 'windowClosed' }
    }
    case 'requestBackupCollection':
      return actor === 'recipient' && b.phase === 'ready' && b.approved &&
        (b.transportRecovery === 'withdrawn' || b.transportRecovery === 'windowClosed')
        ? { ...b, transportRecovery: 'backupPending' } : b
    case 'finishBackupCollection':
      if (actor !== 'recipient' || b.phase !== 'ready' || !b.approved ||
          b.transportRecovery !== 'backupPending') return b
      if (c.outcome === 'failed') return { ...b, transportRecovery: 'backupFailed' }
      if (c.outcome !== 'collected') return b
      return { ...b, phase: 'received', transportRecovery: 'backupCollected',
        receipt: { outcome: 'all', accepted: b.approved } }
    case 'volunteerOffline':
      return actor === 'volunteer' && !b.volunteerOffline && (b.assigned || b.assignmentId) &&
        ['reserved', 'count', 'review', 'ready', 'released'].includes(b.phase)
        ? { ...b, volunteerOffline: true } : b
    case 'retryConnection':
      return actor === 'volunteer' && b.volunteerOffline ? { ...b, volunteerOffline: false } : b
    default: return b
  }
}
