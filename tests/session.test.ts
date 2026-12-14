import { expect, test } from 'vitest'
import { reduceSession, restore, serialize, emptySession } from '../src/app/session'
import type { Action } from '../src/domain/batch'
import { canRelease, deliveryFollowUp, summary } from '../src/domain/selectors'
import { simulatedCount } from '../src/scenarios/planning'
import { ready } from './helpers'

test('restore replays authorized commands', () => {
  const actions = [{ actor: 'recipient', revision: 1, command: { type: 'approve', rolls: 20 } }]
  expect(restore(JSON.stringify(actions)).batch).toEqual(ready)
})
test.each(['{', 'null', '[{}]', '[{"actor":"donor","revision":1,"command":{"type":"release"}}]'])(
  'bad sessions reset on load: %s', raw => expect(restore(raw)).toEqual(emptySession),
)

test('the seeded cross-role flow replays with retained and unresolved items accounted for', () => {
  const restored = restore(JSON.stringify([
    { actor: 'recipient', revision: 1, command: { type: 'approve', rolls: 20 } },
    { actor: 'donor', revision: 2, command: { type: 'release' } },
    { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-1' } },
    { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-2' } },
    { actor: 'volunteer', revision: 2, command: { type: 'pickup' } },
    { actor: 'recipient', revision: 2, command: { type: 'receive', outcome: 'missingRoll' } },
  ]))
  expect(summary(restored.batch)).toMatchObject({
    approved: 50, retained: 4, received: 49, unresolved: 1, meals: 44, mission: 6,
  })
})

test('planning replays deliberate actions and blocks review with unresolved declarations', () => {
  let session = reduceSession(emptySession, { start: 'guided' })
  const send = (actor: Action['actor'], command: Action['command']) => {
    session = reduceSession(session, { actor, command, revision: session.batch.revision })
  }
  send('donor', { type: 'listOffer', candidateId: 'seaside' })
  send('recipient', { type: 'approve', rolls: 20 })
  expect(session.batch.phase).toBe('estimate')

  send('donor', { type: 'listOffer', candidateId: 'temple' })
  send('volunteer', { type: 'holdRoute', offerId: '214-temple' })
  send('recipient', { type: 'reserve', offerId: 'stale-offer' })
  expect(session.batch).toMatchObject({ phase: 'offered', offerId: '214-temple' })
  expect(session.batch.assignmentId).toBeUndefined()

  send('recipient', { type: 'reserve', offerId: '214-temple' })
  send('donor', { type: 'confirmCount', counted: simulatedCount })
  expect(session.batch.phase).toBe('reserved')
  send('volunteer', { type: 'holdRoute', offerId: '214-temple' })
  send('donor', { type: 'confirmCount', counted: simulatedCount })
  send('donor', { type: 'declare', item: 'pastries', status: 'verified' })
  send('donor', { type: 'declare', item: 'rolls', status: 'unknown' })
  send('donor', { type: 'pause' })
  send('donor', { type: 'declare', item: 'rolls', status: 'verified' })
  send('donor', { type: 'resume' })
  send('donor', { type: 'submitCount' })
  send('donor', { type: 'release' })
  expect(session.batch).toMatchObject({ phase: 'count', declarations: { rolls: 'unknown' } })
  expect(restore(serialize(session))).toEqual(session)

  send('donor', { type: 'declare', item: 'rolls', status: 'verified' })
  send('donor', { type: 'submitCount' })
  send('recipient', { type: 'approve', rolls: 20 })
  expect(session.batch).toMatchObject({ phase: 'ready', assignmentId: '214-run-1', loadRevision: 2 })
  expect(canRelease({ ...session.batch, loadRevision: 1 })).toBe(false)
  expect(canRelease(session.batch)).toBe(true)
  expect(restore(serialize(session))).toEqual(session)

  const originalApproval = session
  send('donor', { type: 'reviseCount', counted: simulatedCount })
  send('donor', { type: 'reviseCount', counted: { pastries: -1, rolls: 26 } })
  expect(session).toBe(originalApproval)
  send('donor', { type: 'pause' })
  send('donor', { type: 'reviseCount', counted: { pastries: 30, rolls: 26 } })
  expect(session.batch.phase).toBe('ready')
  send('donor', { type: 'resume' })
  send('donor', { type: 'reviseCount', counted: { pastries: 30, rolls: 26 } })
  expect(session.batch).toMatchObject({
    phase: 'count', revision: 3, approved: null, verified: false, assigned: false,
    declarations: { pastries: 'pending', rolls: 'pending' },
  })
  expect(session.batch.assignmentId).toBeUndefined()
  expect(session.batch.loadRevision).toBeUndefined()
  expect(reduceSession(session, {
    actor: 'volunteer', revision: 2, command: { type: 'holdRoute', offerId: '214-temple' },
  })).toBe(session)
  send('donor', { type: 'release' })
  send('donor', { type: 'declare', item: 'pastries', status: 'verified' })
  send('donor', { type: 'declare', item: 'rolls', status: 'verified' })
  send('donor', { type: 'submitCount' })
  expect(session.batch.phase).toBe('count')
  send('volunteer', { type: 'holdRoute', offerId: '214-temple' })
  send('donor', { type: 'submitCount' })
  const revisedReview = session
  send('recipient', { type: 'approve', rolls: 26 })
  send('recipient', { type: 'approve', rolls: 20.5 })
  expect(session).toBe(revisedReview)
  send('recipient', { type: 'approve', rolls: 21 })
  expect(session.batch).toMatchObject({
    phase: 'ready', assignmentId: '214-run-3', loadRevision: 4,
    approved: { pastries: 30, rolls: 21 },
  })
  expect(reduceSession(session, {
    actor: 'donor', revision: 2, command: { type: 'release' },
  })).toBe(session)
  expect(canRelease(session.batch)).toBe(true)
  expect(restore(serialize(session))).toEqual(session)
  expect(reduceSession(session, 'reset').batch.phase).toBe('estimate')
})

const carryingActions: Action[] = [
  { actor: 'recipient', revision: 1, command: { type: 'approve', rolls: 20 } },
  { actor: 'donor', revision: 2, command: { type: 'release' } },
  { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-1' } },
  { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-2' } },
  { actor: 'volunteer', revision: 2, command: { type: 'pickup' } },
]

test('refusal records zero accepted, preserves follow-up and never awards credit', () => {
  const carrying = restore(JSON.stringify(carryingActions))
  const refuse = { type: 'refuseDelivery' } as const
  expect(reduceSession(carrying, { actor: 'donor', revision: 2, command: refuse })).toBe(carrying)
  const refused = reduceSession(carrying, { actor: 'recipient', revision: 2, command: refuse })
  expect(refused.batch.phase).toBe('refused')
  expect(summary(refused.batch)).toMatchObject({ received: 0, unresolved: 50, mission: 5 })
  expect(deliveryFollowUp(refused.batch)).toEqual({ owner: 'operator', custody: 'volunteer' })
  for (const command of [
    refuse,
    { type: 'receive', outcome: 'all' },
    { type: 'sendThanks', choice: 'lateRun' },
    { type: 'prepareGuestNotice', channel: 'sms' },
  ] as const) {
    expect(reduceSession(refused, { actor: 'recipient', revision: 2, command })).toBe(refused)
  }
  expect(restore(serialize(refused))).toEqual(refused)
})

test('damage and deliberate communication replay without awarding the run twice', () => {
  let session = restore(JSON.stringify(carryingActions))
  const send = (command: Action['command'], actor: Action['actor'] = 'recipient') => {
    session = reduceSession(session, { actor, revision: 2, command })
  }
  const carrying = session
  send({ type: 'prepareGuestNotice', channel: 'print' })
  expect(session).toBe(carrying)
  send({ type: 'receive', outcome: 'damagedRolls' })
  const damaged = session
  expect(summary(damaged.batch)).toMatchObject({ received: 30, unresolved: 20, mission: 6 })
  expect(deliveryFollowUp(damaged.batch)).toEqual({ owner: 'donor', custody: 'recipient' })
  expect(damaged.batch.thanks).toBeUndefined()
  expect(damaged.batch.noticeChannel).toBeUndefined()
  send({ type: 'receive', outcome: 'all' })
  send({ type: 'sendThanks', choice: 'receivedSafely' })
  send({ type: 'prepareGuestNotice', channel: 'sms' }, 'donor')
  expect(session).toBe(damaged)
  send({ type: 'sendThanks', choice: 'lateRun' })
  send({ type: 'prepareGuestNotice', channel: 'print' })
  const print = session
  send({ type: 'sendThanks', choice: 'lateRun' })
  send({ type: 'prepareGuestNotice', channel: 'print' })
  expect(session).toBe(print)
  expect(restore(serialize(session)).batch).toMatchObject({ thanks: 'lateRun', noticeChannel: 'print' })
  send({ type: 'prepareGuestNotice', channel: 'sms' })
  expect(session.batch.noticeChannel).toBe('sms')
  send({ type: 'withdrawGuestNotice' })
  expect(session.batch.noticeChannel).toBeUndefined()
  expect(summary(session.batch).mission).toBe(6)
  expect(restore(serialize(session))).toEqual(session)
})

test.each(['collected', 'failed'] as const)('backup collection %s preserves the approved load and earns no volunteer credit', outcome => {
  let session = restore(JSON.stringify(carryingActions.slice(0, 3)))
  const send = (actor: Action['actor'], command: Action['command'], revision = session.batch.revision) => {
    session = reduceSession(session, { actor, revision, command })
  }
  send('volunteer', { type: 'volunteerOffline' })
  const offline = session
  send('volunteer', { type: 'scan', id: '214-2' })
  expect(session).toBe(offline)
  expect(restore(serialize(session))).toEqual(session)
  send('volunteer', { type: 'retryConnection' })
  expect(session.batch.scans).toEqual(['214-1'])
  send('volunteer', { type: 'withdrawRoute' })
  expect(session.batch).toMatchObject({ revision: 3, phase: 'ready', transportRecovery: 'withdrawn', scans: [] })
  const withdrawn = session
  send('volunteer', { type: 'pickup' }, 2)
  send('donor', { type: 'release' })
  expect(session).toBe(withdrawn)
  send('recipient', { type: 'requestBackupCollection' })
  send('recipient', { type: 'closeDeliveryWindow' })
  expect(session.batch).toMatchObject({ phase: 'ready', transportRecovery: 'backupPending', windowFits: false })
  expect(summary(session.batch)).toMatchObject({ approved: 50, received: null, mission: 5 })
  expect(restore(serialize(session))).toEqual(session)
  send('recipient', { type: 'finishBackupCollection', outcome })
  const completed = session
  expect(summary(session.batch)).toMatchObject({ approved: 50, received: outcome === 'collected' ? 50 : null, mission: 5 })
  send('recipient', { type: 'finishBackupCollection', outcome: 'collected' })
  send('volunteer', { type: 'pickup' })
  send('donor', { type: 'release' })
  expect(session).toBe(completed)
  expect(restore(serialize(session))).toEqual(session)
})
