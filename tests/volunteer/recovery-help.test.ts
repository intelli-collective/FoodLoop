import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Volunteer from '../../src/features/volunteer'
import { BagHelp, Scan } from '../../src/features/volunteer/Pickup'
import { summary } from '../../src/domain/selectors'
import { initialBatch } from '../../src/scenarios/initial'
import { ready, released, send } from '../helpers'
import { noop, text } from '../screen'

const view = (batch: typeof ready) => text(createElement(Volunteer, { batch, send: noop }))

describe('Volunteer offline retry, cancellation and pickup help', () => {
  test('shows the offline state and preserves the latest revision through retry', () => {
    const offline = send(ready, 'volunteer', { type: 'volunteerOffline' })
    const copy = view(offline)
    expect(copy).toContain('No connection. Don’t leave.')
    expect(copy).toContain(`Rev ${offline.revision}`)
    expect(copy).toContain('Try again')
    const retried = send(offline, 'volunteer', { type: 'retryConnection' })
    expect(retried).toMatchObject({ volunteerOffline: false, phase: 'ready' })
  })

  test('cancels on decline or a withdrawn route without moving the mission', () => {
    const declined = send(initialBatch, 'recipient', { type: 'decline' })
    expect(view(declined)).toContain('Do not depart.')
    expect(summary(declined).mission).toBe(5)
    const withdrawn = send(released, 'volunteer', { type: 'withdrawRoute' })
    expect(view(withdrawn)).toContain('You released this run')
    expect(summary(withdrawn).mission).toBe(5)
  })

  test('keeps pickup unconfirmed while a bag does not match', () => {
    const help = text(createElement(BagHelp))
    expect(help).toContain('Pickup stays unconfirmed until both bags match.')
    expect(help).toContain('Back to scanning')
    expect(text(createElement(Scan, { batch: released, send: noop, go: noop }))).toContain('Problem with a bag or label?')
  })
})
