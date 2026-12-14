import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Volunteer from '../../src/features/volunteer'
import { initialBatch } from '../../src/scenarios/initial'
import { plannedBatch } from '../../src/scenarios/planning'
import { ready, send } from '../helpers'
import { noop, text } from '../screen'

const view = (batch: typeof initialBatch) => text(createElement(Volunteer, { batch, send: noop }))
const noDeparture = (copy: string) => {
  for (const control of ['Scan bag', 'Confirm pickup', 'Go now']) expect(copy).not.toContain(control)
}
const offered = send(plannedBatch, 'donor', { type: 'listOffer', candidateId: 'temple' })
const reserved = send(offered, 'recipient', { type: 'reserve', offerId: '214-temple' })

describe('Volunteer route offer and release wait', () => {
  test('shows the route offer with detour and windows, and no departure controls', () => {
    const copy = view(reserved)
    for (const part of ['12 min detour', '3.4 km', '10:00 – 10:30 pm', '10:15–11:00 pm', 'Hold this run']) {
      expect(copy).toContain(part)
    }
    noDeparture(copy)
  })

  test('blocks departure through count and pause', () => {
    const count = view({ ...initialBatch, phase: 'count' })
    expect(count).toContain('Held. Don’t leave yet.')
    noDeparture(count)
    const paused = view(send(ready, 'donor', { type: 'pause' }))
    expect(paused).toContain('Batch paused by Nuwan. Stay put.')
    noDeparture(paused)
  })

  test('waits for release with the updated 50 or 54 item load', () => {
    const copy = view(ready)
    expect(copy).toContain('Load changed. Still wait.')
    expect(copy).toContain('50 items in 2 bags')
    expect(copy).toContain('30 pastries · 20 rolls')
    noDeparture(copy)
    const full = view(send(initialBatch, 'recipient', { type: 'approve', rolls: 24 }))
    expect(full).toContain('54 items in 2 bags')
    expect(full).toContain('30 pastries · 24 rolls')
  })
})
