import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { canRelease } from '../../src/domain/selectors'
import { DonorFallback } from '../../src/features/donor/DonorFallback'
import { ready, send } from '../helpers'

test('D3b No volunteer yet preserves 50-item load and blocks release', () => {
  const unassigned = { ...ready, assigned: false }
  expect(canRelease(unassigned)).toBe(false)
  expect(send(unassigned, 'donor', { type: 'release' })).toBe(unassigned)

  const html = renderToStaticMarkup(createElement(DonorFallback, { batch: unassigned, send: () => {} }))
  expect(html).toContain('No one has said yes yet')
  expect(html).toContain('Approved load: 50 items')
  expect(html).not.toContain('Release 50 items')
})

test('D3e Expired window shows recipient backup and blocks release', () => {
  const expired = { ...ready, windowFits: false }
  expect(canRelease(expired)).toBe(false)
  expect(send(expired, 'donor', { type: 'release' })).toBe(expired)

  const html = renderToStaticMarkup(createElement(DonorFallback, { batch: expired, send: () => {} }))
  expect(html).toContain('No volunteer. The recipient’s backup applies.')
  expect(html).toContain('No volunteer credit for self-collection')
  expect(html).toContain('50 approved · 4 retained at hotel')
})
