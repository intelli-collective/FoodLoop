import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { canPickup, summary } from '../../src/domain/selectors'
import Recipient from '../../src/features/recipient'
import { ready, send } from '../helpers'

describe('Recipient self-collection, awaiting and failed backup states (R2b, R2w, R2x)', () => {
  it('renders R2b backup plan with sample morning collection window and cutoff when window closes', () => {
    const windowClosed = send(ready, 'recipient', { type: 'closeDeliveryWindow' })
    const html = renderToStaticMarkup(createElement(Recipient, { batch: windowClosed, send: () => {} }))

    expect(html).toContain('R2b · Backup plan')
    expect(html).toContain('Collect by 7:30 am · Good until 8:00 am · never extended')
    expect(html).toContain('Confirm · we&#x27;ll collect by 7:30 am')
  })

  it('renders R2w awaiting collection, keeps custody at the hotel, and blocks volunteer pickup', () => {
    const windowClosed = send(ready, 'recipient', { type: 'closeDeliveryWindow' })
    const pending = send(windowClosed, 'recipient', { type: 'requestBackupCollection' })

    expect(canPickup(pending)).toBe(false)

    const html = renderToStaticMarkup(createElement(Recipient, { batch: pending, send: () => {} }))
    expect(html).toContain('R2w · Awaiting collection')
    expect(html).toContain('Custody stays with Harbourview Hotel (donor) until handover')
    expect(html).toContain('None · no volunteer run')
  })

  it('renders R2x not donated with zero delivery and zero volunteer credit change on failed backup', () => {
    const windowClosed = send(ready, 'recipient', { type: 'closeDeliveryWindow' })
    const pending = send(windowClosed, 'recipient', { type: 'requestBackupCollection' })
    const failed = send(pending, 'recipient', { type: 'finishBackupCollection', outcome: 'failed' })
    const s = summary(failed)

    expect(s.received).toBeNull()
    expect(s.mission).toBe(5)

    const html = renderToStaticMarkup(createElement(Recipient, { batch: failed, send: () => {} }))
    expect(html).toContain('R2x · Not donated')
    expect(html).toContain('Not donated · retained by the hotel')
    expect(html).toContain('0 items delivered')
    expect(html).toContain('No run · no credit change')
  })

  it('prevents volunteer pickup and keeps mission at 5 when backup collection succeeds', () => {
    const windowClosed = send(ready, 'recipient', { type: 'closeDeliveryWindow' })
    const pending = send(windowClosed, 'recipient', { type: 'requestBackupCollection' })
    const collected = send(pending, 'recipient', { type: 'finishBackupCollection', outcome: 'collected' })
    const s = summary(collected)

    expect(collected.phase).toBe('received')
    expect(canPickup(collected)).toBe(false)
    expect(s.mission).toBe(5)

    const html = renderToStaticMarkup(createElement(Recipient, { batch: collected, send: () => {} }))
    expect(html).toContain('Backup collected')
    expect(html).toContain('no volunteer run credit applies')
  })
})
