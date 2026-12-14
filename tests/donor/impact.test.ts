import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import Donor from '../../src/features/donor'
import { carrying, send } from '../helpers'

test('Donor renders D4 Impact for 49 accepted (missingRoll): 44 meal equivalents, 3.92 kg, 4 retained, 1 unresolved', () => {
  const received49 = send(carrying, 'recipient', { type: 'receive', outcome: 'missingRoll' })
  const html = renderToStaticMarkup(createElement(Donor, { batch: received49, send: () => {} }))
  expect(html).toContain('49')
  expect(html).toContain('44 meal equivalents')
  expect(html).toContain('3.92 kg')
  expect(html).toContain('4 rolls retained by the donor')
  expect(html).toContain('1 unresolved')
  expect(html).not.toContain('chose to send one')
})

test('Donor renders D4 Impact for 50 clean receipt: 45 meal equivalents and 4 kg', () => {
  const received50 = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })
  const html = renderToStaticMarkup(createElement(Donor, { batch: received50, send: () => {} }))
  expect(html).toContain('50')
  expect(html).toContain('45 meal equivalents')
  expect(html).toContain('4 kg')
  expect(html).not.toContain('unresolved')
})

test('Donor never shows future receipt or impact before delivery is confirmed', () => {
  const html = renderToStaticMarkup(createElement(Donor, { batch: carrying, send: () => {} }))
  expect(html).not.toContain('meal equivalents')
  expect(html).not.toContain('items accepted')
})
