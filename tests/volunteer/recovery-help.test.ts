import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { summary } from '../../src/domain/selectors'
import Volunteer from '../../src/features/volunteer'
import { VolunteerBagHelp } from '../../src/features/volunteer/VolunteerRecovery'
import { initialBatch } from '../../src/scenarios/initial'
import { ready, released, send } from '../helpers'

describe('Volunteer offline retry, cancellation and pickup help (V2b, V2c, V4h)', () => {
  it('renders V2b offline state and preserves latest revision through retry', () => {
    const offline = send(ready, 'volunteer', { type: 'volunteerOffline' })
    const html = renderToStaticMarkup(createElement(Volunteer, { batch: offline, send: () => {} }))

    expect(html).toContain('V2b · Offline')
    expect(html).toContain(`Last confirmed at Rev ${offline.revision}`)
    expect(html).toContain('Try again')

    const retried = send(offline, 'volunteer', { type: 'retryConnection' })
    expect(retried.volunteerOffline).toBe(false)
    expect(retried.phase).toBe('ready')
  })

  it('renders V2c cancelled state on decline and withdrawn route without rewinding mission', () => {
    const declined = send(initialBatch, 'recipient', { type: 'decline' })
    const declinedHtml = renderToStaticMarkup(
      createElement(Volunteer, { batch: declined, send: () => {} }),
    )
    expect(declinedHtml).toContain('V2c · Cancelled')
    expect(declinedHtml).toContain('Cancelled. Stay put.')
    expect(declinedHtml).toContain('5/8 runs')

    const withdrawn = send(released, 'volunteer', { type: 'withdrawRoute' })
    const withdrawnHtml = renderToStaticMarkup(
      createElement(Volunteer, { batch: withdrawn, send: () => {} }),
    )
    expect(withdrawnHtml).toContain('Route withdrawn after release')
    expect(summary(withdrawn).mission).toBe(5)
  })

  it('renders V4h bag help and never treats disputed/damaged bags as verified', () => {
    const helpHtml = renderToStaticMarkup(
      createElement(VolunteerBagHelp, { batch: released, send: () => {}, onBack: () => {} }),
    )
    expect(helpHtml).toContain('V4h · Bag help')
    expect(helpHtml).toContain('A disputed bag never counts as verified')
    expect(helpHtml).toContain('Verify code')
    expect(helpHtml).toContain('Back to scanning')

    const pickupHtml = renderToStaticMarkup(
      createElement(Volunteer, { batch: released, send: () => {} }),
    )
    expect(pickupHtml).toContain('Problem with a bag or label?')
  })
})
