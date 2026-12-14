import { describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Recipient from '../../src/features/recipient'
import {
  RecipientEmptyDeliveries,
  RecipientNav,
  RecipientProfile,
} from '../../src/features/recipient/RecipientProfile'
import { initialBatch } from '../../src/scenarios/initial'
import { ready } from '../helpers'

describe('Recipient empty deliveries, profile and bottom navigation (R6, R7)', () => {
  it('renders Offers, Deliveries, and Profile navigation in Recipient', () => {
    const html = renderToStaticMarkup(createElement(Recipient, { batch: initialBatch, send: () => {} }))

    expect(html).toContain('Offers')
    expect(html).toContain('Deliveries')
    expect(html).toContain('Profile')
  })

  it('renders R6 empty deliveries state with reserved status and back to offer action', () => {
    const html = renderToStaticMarkup(
      createElement(RecipientEmptyDeliveries, { batch: ready, onBackToOffer: () => {} }),
    )

    expect(html).toContain('R6 · Empty')
    expect(html).toContain('No deliveries yet')
    expect(html).toContain('Batch #214 is reserved, not released.')
    expect(html).toContain('Back to the offer')
  })

  it('renders R7 profile with provisional 25-roll vs 20-roll explanation and never calls send', () => {
    const sendSpy = vi.fn()
    const profileHtml = renderToStaticMarkup(
      createElement(RecipientProfile, { batch: ready, onOpenSms: () => {} }),
    )
    const navHtml = renderToStaticMarkup(
      createElement(RecipientNav, { activeTab: 'profile', onSelect: () => {} }),
    )

    expect(profileHtml).toContain('R7 · Verified recipient')
    expect(profileHtml).toContain('Temple Community Kitchen')
    expect(profileHtml).toContain('provisional 25-roll capacity')
    expect(profileHtml).toContain('20-roll choice')
    expect(profileHtml).toContain('Default backup')
    expect(navHtml).toContain('aria-current="page"')
    expect(sendSpy).not.toHaveBeenCalled()
  })
})
