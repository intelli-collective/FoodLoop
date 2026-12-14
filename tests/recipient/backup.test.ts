import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Recipient from '../../src/features/recipient'
import { canPickup, summary } from '../../src/domain/selectors'
import { ready, send } from '../helpers'
import { noop, text } from '../screen'

const view = (batch: typeof ready) => text(createElement(Recipient, { batch, send: noop }))
const closed = send(ready, 'recipient', { type: 'closeDeliveryWindow' })
const pending = send(closed, 'recipient', { type: 'requestBackupCollection' })

describe('Recipient self-collection, awaiting and failed backup states', () => {
  test('shows the backup plan with its collection window when the window closes', () => {
    const copy = view(closed)
    expect(copy).toContain('Backup plan')
    expect(copy).toContain('Collect by 7:30 am')
    expect(copy).toContain('Good until 8:00 am · never extended')
    expect(copy).toContain('Confirm · we’ll collect by 7:30 am')
  })

  test('awaiting collection keeps custody at the hotel and blocks volunteer pickup', () => {
    expect(canPickup(pending)).toBe(false)
    const copy = view(pending)
    expect(copy).toContain('Awaiting collection')
    expect(copy).toContain('Harbourline Hotel (donor) until handover')
    expect(copy).toContain('None · no volunteer run')
  })

  test('a failed backup is not donated, with no delivery or volunteer credit', () => {
    const failed = send(pending, 'recipient', { type: 'finishBackupCollection', outcome: 'failed' })
    expect(summary(failed)).toMatchObject({ received: null, mission: 5 })
    const copy = view(failed)
    for (const part of ['Not donated · retained by the hotel', '0 items', 'No run · no credit change']) {
      expect(copy).toContain(part)
    }
  })

  test('a successful backup collection keeps the mission at 5 and blocks pickup', () => {
    const collected = send(pending, 'recipient', { type: 'finishBackupCollection', outcome: 'collected' })
    expect(collected.phase).toBe('received')
    expect(canPickup(collected)).toBe(false)
    expect(summary(collected).mission).toBe(5)
    const copy = view(collected)
    expect(copy).toContain('Collected by you')
    expect(copy).toContain('no run credit applies')
  })
})
