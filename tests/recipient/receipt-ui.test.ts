import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Recipient from '../../src/features/recipient'
import { Mismatch, Receive } from '../../src/features/recipient/Delivery'
import { summary } from '../../src/domain/selectors'
import { initialBatch } from '../../src/scenarios/initial'
import { carrying, send } from '../helpers'
import { noop, text } from '../screen'

function carryingFull() {
  const ready = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
  const released = send(ready, 'donor', { type: 'release' })
  const first = send(released, 'volunteer', { type: 'scan', id: '214-1' })
  const both = send(first, 'volunteer', { type: 'scan', id: '214-2' })
  return send(both, 'volunteer', { type: 'pickup' })
}
const view = (batch: typeof carrying) => text(createElement(Recipient, { batch, send: noop }))

describe('Recipient receipt, mismatch and partial confirmation', () => {
  test('counts together at the door with bags, allergens and discrepancy choices', () => {
    const props = { batch: carrying, send: noop, go: noop }
    const copy = text(createElement(Receive, props))
    for (const part of ['Bag 1 · 30 pastries', 'Bag 2 · 20 rolls', 'Accept all 50', 'Count is different',
      'Problem or refuse', 'contain wheat, sesame']) expect(copy).toContain(part)
    expect(text(createElement(Mismatch, props))).toContain('Record 49 received · 1 missing')
  })

  test('shows a clean receipt for 50 and 54 items', () => {
    expect(view(send(carrying, 'recipient', { type: 'receive', outcome: 'all' }))).toContain('50 received · service pending')
    expect(view(send(carryingFull(), 'recipient', { type: 'receive', outcome: 'all' }))).toContain('54 received · service pending')
  })

  test('shows 49 received plus 1 unresolved and keeps one receipt on a repeat send', () => {
    const partial = send(carrying, 'recipient', { type: 'receive', outcome: 'missingRoll' })
    const again = send(partial, 'recipient', { type: 'receive', outcome: 'missingRoll' })
    expect(again).toBe(partial)
    expect(summary(again)).toMatchObject({ received: 49, unresolved: 1 })
    const copy = view(again)
    expect(copy).toContain('49 received · 1 roll unresolved')
    expect(copy).toContain('Nuwan checks the hotel count by 9:00 am')
  })
})
