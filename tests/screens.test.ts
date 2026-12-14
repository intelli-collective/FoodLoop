import { createElement } from 'react'
import { expect, test, vi } from 'vitest'
import Donor from '../src/features/donor'
import Recipient from '../src/features/recipient'
import Volunteer from '../src/features/volunteer'
import { scenarios } from '../src/app/guide'
import { createSession, reduceSession } from '../src/app/session'
import { markup } from './screen'

const roles = { Donor, Recipient, Volunteer }

test.each(Object.entries(scenarios))('guide scenario %s replays legally and its screens only read', (_, scenario) => {
  const session = reduceSession(createSession('guided'), { load: scenario.steps, scenario: 'guided' })
  expect(session.actions).toHaveLength(scenario.steps.length)
  for (const Role of Object.values(roles)) {
    const send = vi.fn()
    expect(markup(createElement(Role, { batch: session.batch, send }))).toContain('id="screen-title"')
    expect(send).not.toHaveBeenCalled()
  }
})
