import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { summary } from '../../src/domain/selectors'
import Recipient from '../../src/features/recipient'
import { initialBatch } from '../../src/scenarios/initial'
import { send } from '../helpers'

describe('Recipient capacity and incoming load (R2, R2a, R2k, R2t)', () => {
  it('renders R2 capacity options (30+20=50 and 30+24=54) and scenario assumption in review', () => {
    const html = renderToStaticMarkup(createElement(Recipient, { batch: initialBatch, send: () => {} }))

    expect(html).toContain('R2 · Capacity check')
    expect(html).toContain('Scenario assumption')
    expect(html).toContain('Take 20 rolls (50 total)')
    expect(html).toContain('Take 24 rolls (all 54)')
    expect(html).toContain('Decline tonight')
  })

  it('approves 50 items with 4 rolls retained at the hotel on reduced capacity (R2a)', () => {
    const batch = send(initialBatch, 'recipient', { type: 'approve', rolls: 20 })
    const s = summary(batch)

    expect(s.approved).toBe(50)
    expect(s.retained).toBe(4)

    const html = renderToStaticMarkup(createElement(Recipient, { batch, send: () => {} }))
    expect(html).toContain('R2a · Take 50')
    expect(html).toContain('4 rolls stay with')
    expect(html).not.toContain('Accept all')
    expect(html).not.toContain('One roll missing')
  })

  it('approves all 54 items with 0 retained on full capacity (R2k)', () => {
    const batch = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
    const s = summary(batch)

    expect(s.approved).toBe(54)
    expect(s.retained).toBe(0)

    const html = renderToStaticMarkup(createElement(Recipient, { batch, send: () => {} }))
    expect(html).toContain('R2k · Kept 54')
    expect(html).toContain('0 retained')
    expect(html).not.toContain('Accept all')
  })

  it('renders incoming state (R2t) in released phase without any receipt recording controls', () => {
    const approved = send(initialBatch, 'recipient', { type: 'approve', rolls: 20 })
    const released = send(approved, 'donor', { type: 'release' })

    const html = renderToStaticMarkup(createElement(Recipient, { batch: released, send: () => {} }))
    expect(html).toContain('R2t · Incoming')
    expect(html).toContain('Your 50 items are on the way')
    expect(html).not.toContain('Accept all')
    expect(html).not.toContain('One roll missing')
    expect(html).not.toContain('Bag 2 damaged')
  })

  it('disables approval buttons when batch is not verified and shows paused state when paused', () => {
    const unverified = { ...initialBatch, verified: false }
    const unverifiedHtml = renderToStaticMarkup(
      createElement(Recipient, { batch: unverified, send: () => {} }),
    )
    expect(unverifiedHtml).toContain('Waiting for hotel count verification')

    const paused = send(initialBatch, 'donor', { type: 'pause' })
    const pausedHtml = renderToStaticMarkup(
      createElement(Recipient, { batch: paused, send: () => {} }),
    )
    expect(pausedHtml).toContain('The hotel paused the batch.')
  })
})
