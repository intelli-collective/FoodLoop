import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Volunteer from '../../src/features/volunteer'
import { initialBatch } from '../../src/scenarios/initial'
import { ready, send } from '../helpers'

describe('Volunteer route offer, updates and release wait (V1, V1b, V2, V2r)', () => {
  it('renders V1 route illustration, detour, windows, carrying assumptions, and blocks scans in review', () => {
    const html = renderToStaticMarkup(
      createElement(Volunteer, { batch: initialBatch, send: () => {} }),
    )

    expect(html).toContain('Route map from Harbourview Hotel to Temple Community Kitchen')
    expect(html).toContain('12 min detour')
    expect(html).toContain('3.4 km')
    expect(html).toContain('10:00–10:30 pm')
    expect(html).toContain('10:15–11:00 pm')
    expect(html).toContain('Wait. Do not leave until Nuwan releases the batch.')
    expect(html).toContain('Hold this run')
    expect(html).not.toContain('Simulate scan')
    expect(html).not.toContain('Confirm pickup')
  })

  it('blocks departure and scans through count and pause phases', () => {
    const countBatch = { ...initialBatch, phase: 'count' as const }
    const countHtml = renderToStaticMarkup(
      createElement(Volunteer, { batch: countBatch, send: () => {} }),
    )
    expect(countHtml).toContain('Wait. Do not leave until Nuwan releases the batch.')
    expect(countHtml).not.toContain('Simulate scan')

    const pausedReady = send(ready, 'donor', { type: 'pause' })
    const pausedHtml = renderToStaticMarkup(
      createElement(Volunteer, { batch: pausedReady, send: () => {} }),
    )
    expect(pausedHtml).toContain('Batch paused by Nuwan. Stay put.')
    expect(pausedHtml).not.toContain('Simulate scan')
  })

  it('renders V2r with updated approved quantities (50 and 54) while still waiting for release', () => {
    const html50 = renderToStaticMarkup(createElement(Volunteer, { batch: ready, send: () => {} }))
    expect(html50).toContain('V2r · Wait release')
    expect(html50).toContain('Load changed. Still wait.')
    expect(html50).toContain('50 items in 2 bags (30 pastries · 20 rolls')
    expect(html50).not.toContain('Simulate scan')

    const ready54 = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
    const html54 = renderToStaticMarkup(createElement(Volunteer, { batch: ready54, send: () => {} }))
    expect(html54).toContain('54 items in 2 bags (30 pastries · 24 rolls')
  })
})
