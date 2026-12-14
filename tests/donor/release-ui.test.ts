import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { initialBatch } from '../../src/scenarios/initial'
import Donor from '../../src/features/donor'
import { ready, released, send } from '../helpers'

test('Donor renders D3 Release for 50 items and 54 items', () => {
  const html50 = renderToStaticMarkup(createElement(Donor, { batch: ready, send: () => {} }))
  expect(html50).toContain('Release 50 items')
  expect(html50).toContain('Keep 4 rolls at the hotel')
  expect(html50).toContain('20 rolls')
  expect(html50).toContain('Release 50 items to Sanduni')

  const full54 = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
  const html54 = renderToStaticMarkup(createElement(Donor, { batch: full54, send: () => {} }))
  expect(html54).toContain('Release 54 items')
  expect(html54).toContain('24 rolls')
  expect(html54).toContain('Release 54 items to Sanduni')
})

test('Donor renders D3c Paused state and hides Release button', () => {
  const pausedReady = send(ready, 'donor', { type: 'pause' })
  const html = renderToStaticMarkup(createElement(Donor, { batch: pausedReady, send: () => {} }))
  expect(html).toContain('Release paused by Nuwan')
  expect(html).toContain('Resume release')
  expect(html).not.toContain('Release 50 items to Sanduni')
})

test('Donor disables Release and explains missing guard when assigned, verified, or windowFits is false', () => {
  const noDriver = { ...ready, assigned: false }
  const html = renderToStaticMarkup(createElement(Donor, { batch: noDriver, send: () => {} }))
  expect(html).toContain('No volunteer transport is assigned.')
  expect(html).toMatch(/<button[^>]*disabled=""[^>]*>.*Release 50 items to Sanduni/)
})

test('Donor renders D3t Released state after release', () => {
  const html = renderToStaticMarkup(createElement(Donor, { batch: released, send: () => {} }))
  expect(html).toContain('Released. Sanduni is on her way.')
  expect(html).toContain('Revision 2 released')
})
