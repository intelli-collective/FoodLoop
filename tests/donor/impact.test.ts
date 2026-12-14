import { createElement } from 'react'
import { expect, test } from 'vitest'
import Donor from '../../src/features/donor'
import { Impact } from '../../src/features/donor/Account'
import { carrying, send } from '../helpers'
import { noop, text } from '../screen'

const impact = (batch: typeof carrying) => text(createElement(Impact, { batch, send: noop, go: noop }))

test('Impact for 49 accepted: 44 meal equivalents, 3.92 kg, 4 retained, 1 unresolved', () => {
  const copy = impact(send(carrying, 'recipient', { type: 'receive', outcome: 'missingRoll' }))
  for (const part of ['49', '≈ 44 meal equivalents', '3.92 kg', '4 rolls retained by the donor', '1 unresolved']) {
    expect(copy).toContain(part)
  }
  expect(copy).not.toContain('chose to send one')
})

test('Impact for a clean 50: 45 meal equivalents and 4 kg', () => {
  const copy = impact(send(carrying, 'recipient', { type: 'receive', outcome: 'all' }))
  expect(copy).toContain('≈ 45 meal equivalents')
  expect(copy).toContain('4 kg')
  expect(copy).not.toContain('unresolved')
})

test('no receipt or impact appears before delivery is confirmed', () => {
  for (const copy of [impact(carrying), text(createElement(Donor, { batch: carrying, send: noop }))]) {
    expect(copy).not.toContain('meal equivalents')
    expect(copy).not.toContain('kg not binned')
  }
  expect(impact(carrying)).toContain('Nothing to count yet')
})
