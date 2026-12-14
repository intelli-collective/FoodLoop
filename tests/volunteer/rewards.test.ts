import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Volunteer from '../../src/features/volunteer'
import { NoRewards, Points, Reward } from '../../src/features/volunteer/Account'
import { carrying, ready, send } from '../helpers'
import { noop, text } from '../screen'

const view = (batch: typeof carrying) => text(createElement(Volunteer, { batch, send: noop }))
const noRewards = (batch: typeof carrying) => text(createElement(NoRewards, { batch, send: noop, go: noop }))

describe('Volunteer confirmed run recognition and reward rules', () => {
  test('advances 5/8 to 6/8 once on confirmed receipt, including reported problems', () => {
    for (const outcome of ['all', 'missingRoll', 'damagedRolls'] as const) {
      const batch = send(carrying, 'recipient', { type: 'receive', outcome })
      expect(view(batch)).toContain('Run complete')
      const copy = text(createElement(Reward, { batch, send: noop, go: noop }))
      expect(copy).toContain('+1 run credit')
      expect(copy).toContain('5 of 8 → 6 of 8 runs this month')
    }
  })

  test('gives no credit for self-collected or refused runs', () => {
    const closed = send(ready, 'recipient', { type: 'closeDeliveryWindow' })
    const pending = send(closed, 'recipient', { type: 'requestBackupCollection' })
    const collected = send(pending, 'recipient', { type: 'finishBackupCollection', outcome: 'collected' })
    expect(view(collected)).not.toContain('Run complete')
    for (const batch of [collected, send(carrying, 'recipient', { type: 'refuseDelivery' })]) {
      const copy = noRewards(batch)
      expect(copy).toContain('Nothing new yet')
      expect(copy).toContain('5 of 8 runs')
    }
  })

  test('states what never earns points', () => {
    const copy = text(createElement(Points))
    for (const part of ['Carrying more food or riding faster', 'Food that failed the safety check', 'Safe Hands',
      'Crews are ranked, never people', 'Saying no. It never costs you anything.']) expect(copy).toContain(part)
  })
})
