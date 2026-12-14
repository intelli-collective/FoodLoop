import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Recipient from '../../src/features/recipient'
import { summary } from '../../src/domain/selectors'
import { initialBatch } from '../../src/scenarios/initial'
import { send } from '../helpers'
import { disabled, markup, noop, text } from '../screen'

const element = (batch: typeof initialBatch) => createElement(Recipient, { batch, send: noop })
const noReceipt = (copy: string) => {
  for (const control of ['Accept all', 'Count is different', 'Problem or refuse']) expect(copy).not.toContain(control)
}

describe('Recipient capacity and incoming load', () => {
  test('offers 50, 54 or withdrawal at the final count', () => {
    const copy = text(element(initialBatch))
    for (const part of ['Take 20 rolls (50 total)', 'Take all 54', '4 rolls stay at the hotel', 'Withdraw']) {
      expect(copy).toContain(part)
    }
  })

  test('approving 50 retains 4 rolls and offers no receipt controls', () => {
    const batch = send(initialBatch, 'recipient', { type: 'approve', rolls: 20 })
    expect(summary(batch)).toMatchObject({ approved: 50, retained: 4 })
    const copy = text(element(batch))
    expect(copy).toContain('50 accepted. Waiting for the donor to release.')
    expect(copy).toContain('30 pastries + 20 rolls')
    noReceipt(copy)
  })

  test('approving all 54 retains nothing', () => {
    const batch = send(initialBatch, 'recipient', { type: 'approve', rolls: 24 })
    expect(summary(batch)).toMatchObject({ approved: 54, retained: 0 })
    const copy = text(element(batch))
    expect(copy).toContain('54 accepted. Waiting for the donor to release.')
    noReceipt(copy)
  })

  test('a released load is incoming, without receipt recording controls', () => {
    const approved = send(initialBatch, 'recipient', { type: 'approve', rolls: 20 })
    const copy = text(element(send(approved, 'donor', { type: 'release' })))
    expect(copy).toContain('Released. Waiting for pickup.')
    expect(copy).toContain('50 items')
    noReceipt(copy)
  })

  test('an unverified count disables approval', () => {
    const html = markup(element({ ...initialBatch, verified: false }))
    expect(html).toContain('Waiting for hotel count verification')
    expect(disabled(html, 'Take all 54')).toBe(true)
    expect(disabled(html, 'Take 20 rolls')).toBe(true)
  })

  test('a paused batch is shown and its choices are disabled', () => {
    const html = markup(element(send(initialBatch, 'donor', { type: 'pause' })))
    expect(html).toContain('The hotel paused the batch.')
    for (const choice of ['Take all 54', 'Take 20 rolls', 'Withdraw']) expect(disabled(html, choice)).toBe(true)
  })
})
