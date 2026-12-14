import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { DonorHistory, DonorProfile } from '../../src/features/donor/DonorAccount'
import { plannedBatch } from '../../src/scenarios/planning'
import { carrying, send } from '../helpers'

test('D5 History never reveals a future outcome before delivery is confirmed', () => {
  const html = renderToStaticMarkup(createElement(DonorHistory, { batch: plannedBatch }))
  expect(html).toContain('Dec 1–7')
  expect(html).toContain('217 items · 7 handovers')
  expect(html).toContain('Pending receipt')
  expect(html).not.toContain('50 items')
  expect(html).not.toContain('267 items')
})

test('D5 History includes Dec 8 Batch #214 once receipt is confirmed', () => {
  const received50 = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })
  const html = renderToStaticMarkup(createElement(DonorHistory, { batch: received50 }))
  expect(html).toContain('Dec 1–8')
  expect(html).toContain('267 items · 8 handovers')
  expect(html).toContain('50 items')
  expect(html).toContain('Record')
})

test('D7 Profile renders Harbourline Hotel details and read-only disclaimer', () => {
  const html = renderToStaticMarkup(createElement(DonorProfile, {}))
  expect(html).toContain('Harbourline Hotel')
  expect(html).toContain('Verified donor')
  expect(html).toContain('Nuwan Perera')
  expect(html).toContain('Chef Ruwan')
  expect(html).toContain('Editing settings is not part of this demo.')
})
