import { createElement } from 'react'
import { describe, expect, test } from 'vitest'
import Volunteer from '../../src/features/volunteer'
import { Crew, Profile, Reward } from '../../src/features/volunteer/Account'
import { initialBatch } from '../../src/scenarios/initial'
import { carrying, send } from '../helpers'
import { markup, noop, text } from '../screen'

const props = (batch: typeof carrying) => ({ batch, send: noop, go: noop })

describe('Volunteer crew and profile', () => {
  test('renders Runs, Crew, Rewards and Profile navigation', () => {
    const copy = text(createElement(Volunteer, { batch: initialBatch, send: noop }))
    for (const label of ['Runs', 'Crew', 'Rewards', 'Profile']) expect(copy).toContain(label)
  })

  test('shows 5/8 before receipt and 6/8 on Crew and Rewards after confirmation', () => {
    const before = text(createElement(Crew, props(carrying)))
    expect(before).toContain('5/8 runs')
    expect(before).toContain('Crews are ranked, never people.')
    expect(before).not.toContain('6/8')
    const received = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })
    expect(text(createElement(Crew, props(received)))).toContain('6/8 runs')
    expect(text(createElement(Reward, props(received)))).toContain('6/8')
  })

  test('renders the read-only sample profile with its active tab', () => {
    const html = markup(createElement(Profile))
    for (const part of ['Verified by Crew UoM', 'Sanduni F.', 'Motorbike with an insulated bag',
      'Editing settings is not part of this demo.', 'aria-current="page"']) expect(html).toContain(part)
  })
})
