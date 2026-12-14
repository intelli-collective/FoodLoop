import { expect, test } from 'vitest'
import { reduceSession, restore, serialize, emptySession } from '../src/app/session'
import type { Action } from '../src/domain/batch'
import { canRelease, summary } from '../src/domain/selectors'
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
