import { expect, test } from 'vitest'
import { initialBatch } from '../../src/scenarios/initial'
import { summary } from '../../src/domain/selectors'
import { carrying, send } from '../helpers'

test('capacity can stay at 54', () => {
  const b = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
  expect(summary(b)).toMatchObject({ approved: 54, retained: 0 })
})
test.each([
  ['all', 50, 0, 45], ['missingRoll', 49, 1, 44], ['damagedRolls', 30, 20, 27],
] as const)('%s yields one consistent receipt', (outcome, received, unresolved, meals) => {
  const b = send(carrying, 'recipient', { type: 'receive', outcome })
  expect(summary(b)).toMatchObject({ received, unresolved, meals, mission: 6 })
  expect(send(b, 'recipient', { type: 'receive', outcome: 'all' })).toBe(b)
})
