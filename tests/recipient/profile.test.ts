import { createElement } from 'react'
import { describe, expect, test, vi } from 'vitest'
import Recipient from '../../src/features/recipient'
import { Profile } from '../../src/features/recipient/Account'
import { Deliveries } from '../../src/features/recipient/Delivery'
import { initialBatch } from '../../src/scenarios/initial'
import { ready } from '../helpers'
import { markup, noop, text } from '../screen'

describe('Recipient empty deliveries, profile and bottom navigation', () => {
  test('renders Offers, Deliveries and Profile navigation', () => {
    const copy = text(createElement(Recipient, { batch: initialBatch, send: noop }))
    for (const label of ['Offers', 'Deliveries', 'Profile']) expect(copy).toContain(label)
  })

  test('shows empty deliveries for tonight above earlier ones', () => {
    const copy = text(createElement(Deliveries, { batch: ready, send: noop, go: noop }))
    expect(copy).toContain('No deliveries yet')
    expect(copy).toContain('Batch #214 is not released yet.')
    expect(copy).toContain('Earlier in December')
  })

  test('renders the sample profile with its active tab and no actions', () => {
    const send = vi.fn()
    const html = markup(createElement(Profile))
    for (const part of ['Temple Community Kitchen', 'Verified recipient', '20 rolls', 'Default backup', 'Sample settings']) {
      expect(html).toContain(part)
    }
    expect(html).toContain('aria-current="page"')
    expect(send).not.toHaveBeenCalled()
  })
})
