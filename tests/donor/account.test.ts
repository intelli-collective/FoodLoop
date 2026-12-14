import { createElement } from 'react'
import { expect, test } from 'vitest'
import { History, Profile } from '../../src/features/donor/Account'
import { plannedBatch } from '../../src/scenarios/planning'
import { carrying, send } from '../helpers'
import { noop, text } from '../screen'

const props = { send: noop, go: noop }

test('History never reveals a future outcome before delivery is confirmed', () => {
  const copy = text(createElement(History, { ...props, batch: plannedBatch }))
  expect(copy).toContain('Dec 1–7')
  expect(copy).toContain('217 items · 7 handovers')
  expect(copy).toContain('Not counted yet')
  expect(copy).not.toContain('50 items')
  expect(copy).not.toContain('267 items')
})

test('History includes Batch #214 once receipt is confirmed', () => {
  const received = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })
  const copy = text(createElement(History, { ...props, batch: received }))
  expect(copy).toContain('Dec 1–8')
  expect(copy).toContain('267 items · 8 handovers')
  expect(copy).toContain('50 items')
  expect(copy).toContain('Record')
})

test('Profile shows Harbourline Hotel details and the read-only notice', () => {
  const copy = text(createElement(Profile))
  for (const part of ['Harbourline Hotel', 'Verified donor', 'Nuwan Perera', 'Chef Ruwan',
    'Editing settings is not part of this demo.']) expect(copy).toContain(part)
})
