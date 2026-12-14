import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Recipient from '../../src/features/recipient'
import { Problem, Receive } from '../../src/features/recipient/Delivery'
import { summary } from '../../src/domain/selectors'
import { carrying, send } from '../helpers'
import { noop, text } from '../screen'

const view = (batch: typeof carrying) => text(createElement(Recipient, { batch, send: noop }))

describe('Recipient incident reporting, damaged bag and refusal', () => {
  test('exposes problem reporting and refusal when the delivery arrives', () => {
    const props = { batch: carrying, send: noop, go: noop }
    expect(text(createElement(Receive, props))).toContain('Problem or refuse')
    const copy = text(createElement(Problem, props))
    expect(copy).toContain('Set the 20 rolls aside · accept bag 1')
    expect(copy).toContain('Refuse the whole delivery')
  })

  test('a damaged bag records 30 accepted and 20 disputed', () => {
    const damaged = send(carrying, 'recipient', { type: 'receive', outcome: 'damagedRolls' })
    expect(summary(damaged)).toMatchObject({ received: 30, unresolved: 20 })
    const copy = view(damaged)
    expect(copy).toContain('Incident #214-1 · 30 accepted, 20 disputed')
    expect(copy).toContain('Nuwan (donor) decides collection or disposal')
    expect(copy).not.toContain('service pending')
  })

  test('a refusal records nothing accepted and no clean success', () => {
    const refused = send(carrying, 'recipient', { type: 'refuseDelivery' })
    expect(refused.phase).toBe('refused')
    expect(summary(refused)).toMatchObject({ received: 0, unresolved: 50 })
    const copy = view(refused)
    expect(copy).toContain('Delivery refused · 0 accepted')
    expect(copy).toContain('Bags stay sealed with Sanduni at the side door')
    expect(copy).not.toContain('service pending')
  })
})
