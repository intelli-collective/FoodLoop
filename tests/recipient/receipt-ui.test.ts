import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { summary } from '../../src/domain/selectors'
import Recipient from '../../src/features/recipient'
import { initialBatch } from '../../src/scenarios/initial'
import { carrying, send } from '../helpers'

function carryingFull() {
  const ready = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
  const released = send(ready, 'donor', { type: 'release' })
  const first = send(released, 'volunteer', { type: 'scan', id: '214-1' })
  const both = send(first, 'volunteer', { type: 'scan', id: '214-2' })
  return send(both, 'volunteer', { type: 'pickup' })
}

describe('Recipient receipt, mismatch and partial confirmation (R3, R3m, R3n, R3b)', () => {
  it('renders R3 door-side joint count with bags, allergens, and discrepancy triggers', () => {
    const html = renderToStaticMarkup(createElement(Recipient, { batch: carrying, send: () => {} }))

    expect(html).toContain('R3 · Receive')
    expect(html).toContain('Bag 1 · 30 pastries')
    expect(html).toContain('Bag 2 · 20 rolls')
    expect(html).toContain('Accept all 50')
    expect(html).toContain('One roll missing · accept 49')
    expect(html).toContain('Count is different')
    expect(html).toContain('Bag 2 damaged · set aside 20 rolls')
  })

  it('renders R3b clean receipt for 50 items and 54 items', () => {
    const clean50 = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })
    const html50 = renderToStaticMarkup(createElement(Recipient, { batch: clean50, send: () => {} }))
    expect(html50).toContain('R3b · Received')
    expect(html50).toContain('50 accepted · service pending')

    const clean54 = send(carryingFull(), 'recipient', { type: 'receive', outcome: 'all' })
    const html54 = renderToStaticMarkup(createElement(Recipient, { batch: clean54, send: () => {} }))
    expect(html54).toContain('R3b · Received')
    expect(html54).toContain('54 accepted · service pending')
  })

  it('renders R3n partial receipt for 49 received plus 1 unresolved and keeps one receipt on repeat send', () => {
    const partial = send(carrying, 'recipient', { type: 'receive', outcome: 'missingRoll' })
    const secondTap = send(partial, 'recipient', { type: 'receive', outcome: 'missingRoll' })
    const s = summary(secondTap)

    expect(s.received).toBe(49)
    expect(s.unresolved).toBe(1)

    const html = renderToStaticMarkup(createElement(Recipient, { batch: secondTap, send: () => {} }))
    expect(html).toContain('R3n · Partial receipt')
    expect(html).toContain('49 accepted · 1 unresolved')
    expect(html).toContain('Discrepancy follow-up')
    expect(html).toContain('One receipt recorded')
  })
})
