import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Recipient from '../../src/features/recipient'
import { Guests, Shared, Sms } from '../../src/features/recipient/Account'
import { Thanks } from '../../src/features/recipient/Delivery'
import { carrying, send } from '../helpers'
import { disabled, markup, noop, text } from '../screen'

const props = (batch: typeof carrying) => ({ batch, send: noop, go: noop })
const received = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })

describe('Recipient optional thanks, SMS mode and guest notices', () => {
  test('offers no thanks or guest sharing before receipt', () => {
    expect(text(createElement(Recipient, { batch: carrying, send: noop }))).not.toContain('thank-you')
    const guests = markup(createElement(Guests, props(carrying)))
    expect(disabled(guests, 'Print only')).toBe(true)
    expect(disabled(guests, 'SMS 24 opted-in')).toBe(true)
    expect(text(createElement(Shared, props(carrying)))).not.toContain('Notice ready')
  })

  test('keeps thanks unset until sent and never pre-selects one', () => {
    expect(received.thanks).toBeUndefined()
    expect(text(createElement(Recipient, { batch: received, send: noop }))).toContain('Send a thank-you (optional)')
    const choices = text(createElement(Thanks, props(received)))
    expect(choices).toContain('Nothing is pre-selected')
    expect(choices).toContain('Skip No message')
    const thanked = send(received, 'recipient', { type: 'sendThanks', choice: 'receivedSafely' })
    expect(thanked.thanks).toBe('receivedSafely')
    expect(text(createElement(Recipient, { batch: thanked, send: noop }))).toContain('Your thank-you was sent.')
  })

  test('lists per-item allergens and shows only the chosen channel', () => {
    const draft = text(createElement(Guests, props(received)))
    expect(draft).toContain('Pastries contain wheat, milk, egg')
    expect(draft).toContain('Rolls contain wheat, sesame')

    const print = text(createElement(Shared, props(send(received, 'recipient', { type: 'prepareGuestNotice', channel: 'print' }))))
    expect(print).toContain('Notice ready (simulated)')
    expect(print).toContain('A4 notice, large type')
    expect(print).toContain('No guest names or photos are stored')
    expect(print).not.toContain('24 opted-in numbers')

    const sms = text(createElement(Shared, props(send(received, 'recipient', { type: 'prepareGuestNotice', channel: 'sms' }))))
    expect(sms).toContain('24 opted-in numbers · simulated, nothing was sent')
    expect(sms).not.toContain('A4 notice, large type')
  })

  test('labels SMS mode as simulated and stage-guarded', () => {
    const copy = text(createElement(Sms, props(carrying)))
    expect(copy).toContain('Volunteer has 50 items')
    for (const part of ['Same decisions by text', 'Simulated; nothing is sent.', '1 · Plan', '2 · Change',
      '3 · Received', 'can never confirm receipt']) expect(copy).toContain(part)
  })
})
