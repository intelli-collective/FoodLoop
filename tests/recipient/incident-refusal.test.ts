import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { summary } from '../../src/domain/selectors'
import Recipient from '../../src/features/recipient'
import { carrying, send } from '../helpers'

describe('Recipient incident reporting, damaged bag and refusal (R3c, R3d, R3z)', () => {
  it('exposes problem reporting and refusal actions on R3 carrying screen', () => {
    const html = renderToStaticMarkup(createElement(Recipient, { batch: carrying, send: () => {} }))

    expect(html).toContain('Bag 2 damaged · set aside 20 rolls')
    expect(html).toContain('Problem or refuse')
  })

  it('renders R3d incident receipt with 30 accepted and 20 disputed on reduced damaged branch', () => {
    const damaged = send(carrying, 'recipient', { type: 'receive', outcome: 'damagedRolls' })
    const s = summary(damaged)

    expect(s.received).toBe(30)
    expect(s.unresolved).toBe(20)

    const html = renderToStaticMarkup(createElement(Recipient, { batch: damaged, send: () => {} }))
    expect(html).toContain('R3d · Incident receipt')
    expect(html).toContain('Incident #214-1 · 30 accepted, 20 disputed')
    expect(html).toContain('Nuwan (donor) decides collection or disposal')
    expect(html).not.toContain('service pending')
  })

  it('renders R3z delivery refused with 0 accepted and 50 unresolved without clean success', () => {
    const refused = send(carrying, 'recipient', { type: 'refuseDelivery' })
    const s = summary(refused)

    expect(refused.phase).toBe('refused')
    expect(s.received).toBe(0)
    expect(s.unresolved).toBe(50)

    const html = renderToStaticMarkup(createElement(Recipient, { batch: refused, send: () => {} }))
    expect(html).toContain('R3z · Refused')
    expect(html).toContain('Delivery refused')
    expect(html).toContain('0 accepted · 50 unresolved')
    expect(html).toContain('Bags stay sealed with Sanduni at the side door')
    expect(html).not.toContain('service pending')
  })
})
