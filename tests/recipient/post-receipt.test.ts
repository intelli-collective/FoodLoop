import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Recipient from '../../src/features/recipient'
import { RecipientSms } from '../../src/features/recipient/RecipientPostReceipt'
import { initialBatch } from '../../src/scenarios/initial'
import { carrying, send } from '../helpers'

const receivedBatch = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })

describe('Recipient optional thanks, SMS mode and guest notices (R3t, R4, R5, R5s)', () => {
  it('does not show guest sharing or thanks before receipt', () => {
    const html = renderToStaticMarkup(createElement(Recipient, { batch: carrying, send: () => {} }))

    expect(html).not.toContain('R3t · Send a short note?')
    expect(html).not.toContain('R5 · Guest notice')
    expect(html).not.toContain('R5s · Notice ready')
  })

  it('keeps thanks unset when not sent and records chosen note without sharing guest info', () => {
    expect(receivedBatch.thanks).toBeUndefined()
    const beforeHtml = renderToStaticMarkup(
      createElement(Recipient, { batch: receivedBatch, send: () => {} }),
    )
    expect(beforeHtml).toContain('R3t · Send a short note?')
    expect(beforeHtml).toContain('Skip · No message')

    const thanked = send(receivedBatch, 'recipient', {
      type: 'sendThanks',
      choice: 'receivedSafely',
    })
    expect(thanked.thanks).toBe('receivedSafely')
    const afterHtml = renderToStaticMarkup(
      createElement(Recipient, { batch: thanked, send: () => {} }),
    )
    expect(afterHtml).toContain('Thank you, received safely.')
    expect(afterHtml).toContain('To Nuwan and Sanduni')
  })

  it('shows complete per-item allergens on R5 and renders only the chosen channel on R5s', () => {
    const draftHtml = renderToStaticMarkup(
      createElement(Recipient, { batch: receivedBatch, send: () => {} }),
    )
    expect(draftHtml).toContain('R5 · Guest notice (sample)')
    expect(draftHtml).toContain('Pastries contain wheat, milk, egg')
    expect(draftHtml).toContain('Rolls contain wheat, sesame')

    const printShared = send(receivedBatch, 'recipient', {
      type: 'prepareGuestNotice',
      channel: 'print',
    })
    const printHtml = renderToStaticMarkup(
      createElement(Recipient, { batch: printShared, send: () => {} }),
    )
    expect(printHtml).toContain('R5s · Notice ready (simulated)')
    expect(printHtml).toContain('A4 notice, large type')
    expect(printHtml).toContain('No guest names or photos are stored')
    expect(printHtml).not.toContain('24 opted-in numbers')

    const smsShared = send(receivedBatch, 'recipient', {
      type: 'prepareGuestNotice',
      channel: 'sms',
    })
    const smsHtml = renderToStaticMarkup(
      createElement(Recipient, { batch: smsShared, send: () => {} }),
    )
    expect(smsHtml).toContain('24 opted-in numbers · simulated, nothing was sent')
    expect(smsHtml).not.toContain('A4 notice, large type')
  })

  it('renders R4 simulated SMS mode via RecipientSms with stage guard', () => {
    const html = renderToStaticMarkup(
      createElement(RecipientSms, { batch: initialBatch, send: () => {} }),
    )
    expect(html).toContain('R4 · SMS mode')
    expect(html).toContain('Same decisions by text')
    expect(html).toContain('1 · Plan')
    expect(html).toContain('2 · Change')
    expect(html).toContain('3 · Received')
    expect(html).toContain('can never confirm receipt')
  })
})
