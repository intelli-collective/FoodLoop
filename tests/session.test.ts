import { expect, test } from 'vitest'
import { restore, emptySession } from '../src/app/session'
import { summary } from '../src/domain/selectors'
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
