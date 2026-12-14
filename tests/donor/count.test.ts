import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { canRelease, canSubmitCount } from '../../src/domain/selectors'
import Donor from '../../src/features/donor'
import { plannedBatch, simulatedCount } from '../../src/scenarios/planning'
import { send } from '../helpers'

function countedBatch() {
  const offered = send(plannedBatch, 'donor', { type: 'listOffer', candidateId: 'temple' })
  const reserved = send(offered, 'recipient', { type: 'reserve', offerId: '214-temple' })
  const held = send(reserved, 'volunteer', { type: 'holdRoute', offerId: '214-temple' })
  return send(held, 'donor', { type: 'confirmCount', counted: simulatedCount })
}

test('Donor renders D2 Final count with 30 pastries, 24 rolls and 54 items', () => {
  const b = countedBatch()
  const html = renderToStaticMarkup(createElement(Donor, { batch: b, send: () => {} }))
  expect(html).toContain('What’s left tonight?')
  expect(html).toContain('Pastries')
  expect(html).toContain('30')
  expect(html).toContain('Rolls')
  expect(html).toContain('24')
  expect(html).toContain('54 items')
  expect(html).toContain('Review declarations')
})

test('unknown declaration stays on hold and blocks submission through pause and resume', () => {
  const b = countedBatch()
  const unknownRolls = send(b, 'donor', { type: 'declare', item: 'rolls', status: 'unknown' })
  const paused = send(unknownRolls, 'donor', { type: 'pause' })
  const resumed = send(paused, 'donor', { type: 'resume' })

  expect(resumed.phase).toBe('count')
  expect(resumed.declarations?.rolls).toBe('unknown')
  expect(canSubmitCount(resumed)).toBe(false)
  expect(canRelease(resumed)).toBe(false)
  expect(send(resumed, 'donor', { type: 'submitCount' })).toBe(resumed)

  const html = renderToStaticMarkup(createElement(Donor, { batch: resumed, send: () => {} }))
  expect(html).toContain('On hold')
  expect(html).toContain('Review missing declaration')
})

test('verifying both recipes allows submitCount into review', () => {
  const b = countedBatch()
  const p = send(b, 'donor', { type: 'declare', item: 'pastries', status: 'verified' })
  const both = send(p, 'donor', { type: 'declare', item: 'rolls', status: 'verified' })

  expect(canSubmitCount(both)).toBe(true)
  const html = renderToStaticMarkup(createElement(Donor, { batch: both, send: () => {} }))
  expect(html).toContain('2 of 2 verified')
  expect(html).toContain('Review ready count')

  const review = send(both, 'donor', { type: 'submitCount' })
  expect(review.phase).toBe('review')
  expect(review.verified).toBe(true)
})
