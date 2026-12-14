import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Volunteer from '../../src/features/volunteer'
import { both, carrying, first, released, send } from '../helpers'

describe('Volunteer Go, two bag scans and custody UI (V3, V4, V4b, V4c)', () => {
  it('renders V3 simulated directions and V4 bag identifiers with Confirm pickup disabled before 2 scans', () => {
    const html0 = renderToStaticMarkup(createElement(Volunteer, { batch: released, send: () => {} }))
    expect(html0).toContain('V3/V4 · 0 of 2 scanned')
    expect(html0).toContain('simulated directions')
    expect(html0).toContain('Turn right onto Galle Road')
    expect(html0).toContain('Bag 1 · #214-1')
    expect(html0).toContain('Bag 2 · #214-2')
    expect(html0).toContain('disabled=""')

    const dup = send(first, 'volunteer', { type: 'scan', id: '214-1' })
    const html1 = renderToStaticMarkup(createElement(Volunteer, { batch: dup, send: () => {} }))
    expect(html1).toContain('V3/V4 · 1 of 2 scanned')
    expect(html1).toContain('Verified · bag 1')
    expect(html1).toContain('Simulate scan · bag 2')
  })

  it('renders V4b when both distinct bag IDs are scanned and enables Confirm pickup', () => {
    const html = renderToStaticMarkup(createElement(Volunteer, { batch: both, send: () => {} }))
    expect(html).toContain('V4b · 2 of 2 scanned')
    expect(html).toContain('Both labels match this release')
    expect(html).toContain('Verified · bag 1')
    expect(html).toContain('Verified · bag 2')
  })

  it('renders V4c carrying custody confirmation after pickup', () => {
    const html = renderToStaticMarkup(createElement(Volunteer, { batch: carrying, send: () => {} }))
    expect(html).toContain('V4c · Carrying')
    expect(html).toContain('You have 2 bags')
    expect(html).toContain('You are responsible until the recipient confirms.')
    expect(html).toContain('simulated relay')
  })
})
