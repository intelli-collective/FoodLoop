import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Volunteer from '../../src/features/volunteer'
import { Go, Scan } from '../../src/features/volunteer/Pickup'
import { both, carrying, first, released, send } from '../helpers'
import { disabled, markup, noop, text } from '../screen'

const props = (batch: typeof carrying) => ({ batch, send: noop, go: noop })

describe('Volunteer Go, two bag scans and custody', () => {
  test('shows directions first, then both bags with no pickup before two scans', () => {
    const go = text(createElement(Go, props(released)))
    expect(go).toContain('Turn right onto Galle Road')
    expect(go).toContain('Calls are simulated.')
    const scan = text(createElement(Scan, props(released)))
    for (const part of ['Simulated scan', '0 of 2 scanned', 'Bag 1', 'Bag 2', 'Scan bag 1']) expect(scan).toContain(part)
    expect(scan).not.toContain('Confirm pickup of 2 bags')
    const one = text(createElement(Volunteer, { batch: send(first, 'volunteer', { type: 'scan', id: '214-1' }), send: noop }))
    expect(one).toContain('1 of 2 scanned')
    expect(one).toContain('Scan bag 2')
  })

  test('enables Confirm pickup once both distinct bags are scanned', () => {
    const html = markup(createElement(Volunteer, { batch: both, send: noop }))
    expect(html).toContain('2 of 2 scanned')
    expect(html).toContain('Both labels match this release')
    expect(html).toContain('Confirm pickup of 2 bags')
    expect(disabled(html, 'Confirm pickup')).toBe(false)
  })

  test('confirms custody after pickup', () => {
    const copy = text(createElement(Volunteer, { batch: carrying, send: noop }))
    expect(copy).toContain('You have 2 bags')
    expect(copy).toContain('You are responsible until the recipient confirms.')
    expect(copy).toContain('simulated relay')
  })
})
