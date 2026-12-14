import { expect, test } from 'vitest'
import { summary } from '../src/domain/selectors'
import { carrying, send } from './helpers'

const receive = (pastries: number, rolls: number) =>
  send(carrying, 'recipient', { type: 'receive', outcome: 'missingRoll', accepted: { pastries, rolls } })

test('the kitchen can record its own count and the gap stays unresolved', () => {
  const b = receive(28, 17)
  expect(b.receipt?.accepted).toEqual({ pastries: 28, rolls: 17 })
  expect(summary(b)).toMatchObject({ received: 45, unresolved: 5 })
})

test('a receipt cannot exceed what was sent, be empty, be fractional or hide a full delivery', () => {
  for (const [pastries, rolls] of [[31, 20], [30, 21], [0, 0], [-1, 20], [29.5, 20], [30, 20]] as const) {
    expect(receive(pastries, rolls)).toBe(carrying)
  }
})
