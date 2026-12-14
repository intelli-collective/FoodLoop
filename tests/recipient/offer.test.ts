import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import Recipient from '../../src/features/recipient'
import { plannedBatch } from '../../src/scenarios/planning'
import { send } from '../helpers'

const offeredBatch = send(plannedBatch, 'donor', { type: 'listOffer', candidateId: 'temple' })

test('Recipient renders R1 New offer with Reserve by 5:30 pm deadline and up to 55 items', () => {
  const html = renderToStaticMarkup(createElement(Recipient, { batch: offeredBatch, send: () => {} }))
  expect(html).toContain('Hello, Mrs Kamala')
  expect(html).toContain('Reserve by 5:30 pm')
  expect(html).not.toContain('Reply by 9:50 pm')
  expect(html).toContain('Fresh bakery food for tonight')
  expect(html).toContain('Suggested volunteer: Sanduni')
  expect(html).toContain('Reserve up to 55')
})

test('stale or missing offerId cannot reserve and disables reservation', () => {
  expect(send(offeredBatch, 'recipient', { type: 'reserve', offerId: '214-stale' })).toBe(offeredBatch)

  const missingOffer = { ...offeredBatch, offerId: undefined }
  const html = renderToStaticMarkup(createElement(Recipient, { batch: missingOffer, send: () => {} }))
  expect(html).toMatch(/<button[^>]*disabled=""[^>]*>.*Reserve up to 55/)
})

test('declining closes the offer cleanly and renders R0 Offer closed', () => {
  const declined = send(offeredBatch, 'recipient', { type: 'decline' })
  expect(declined.phase).toBe('declined')
  expect(declined.assigned).toBe(false)

  const html = renderToStaticMarkup(createElement(Recipient, { batch: declined, send: () => {} }))
  expect(html).toContain('You said not tonight. The offer is closed.')
  expect(html).toContain('Saying no never reduces future offers')
})
