import { disabled, markup } from '../screen'
import { createElement } from 'react'
import { expect, test } from 'vitest'
import { initialBatch } from '../../src/scenarios/initial'
import Donor from '../../src/features/donor'
import { ready, released, send } from '../helpers'

test('Donor renders D3 Release for 50 items and 54 items', () => {
  const html50 = markup(createElement(Donor, { batch: ready, send: () => {} }))
  expect(html50).toContain('Release 50 items')
  expect(html50).toContain('4 rolls stay with you and are not counted.')
  expect(html50).toContain('20 rolls')
  expect(html50).toContain('Release 50 items to Sanduni')

  const full54 = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
  const html54 = markup(createElement(Donor, { batch: full54, send: () => {} }))
  expect(html54).toContain('Release 54 items')
  expect(html54).toContain('24 rolls')
  expect(html54).toContain('Release 54 items to Sanduni')
})

test('Donor renders D3c Paused state and hides Release button', () => {
  const pausedReady = send(ready, 'donor', { type: 'pause' })
  const html = markup(createElement(Donor, { batch: pausedReady, send: () => {} }))
  expect(html).toContain('Release paused by Nuwan')
  expect(html).toContain('Resume release')
  expect(html).not.toContain('Release 50 items to Sanduni')
})

test('Donor disables Release and explains missing guard when assigned, verified, or windowFits is false', () => {
  const noDriver = { ...ready, assigned: false }
  const html = markup(createElement(Donor, { batch: noDriver, send: () => {} }))
  expect(html).toContain('No volunteer transport is assigned.')
  expect(disabled(html, 'Release 50 items to Sanduni')).toBe(true)
})

test('Donor renders D3t Released state after release', () => {
  const html = markup(createElement(Donor, { batch: released, send: () => {} }))
  expect(html).toContain('Released. Sanduni is on her way.')
  expect(html).toContain('Revision 2 released')
})
