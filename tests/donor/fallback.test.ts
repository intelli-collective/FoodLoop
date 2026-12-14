import { createElement } from 'react'
import { expect, test } from 'vitest'
import { canRelease } from '../../src/domain/selectors'
import Donor from '../../src/features/donor'
import { BackupPending, FindingVolunteer } from '../../src/features/donor/Handover'
import { ready, send } from '../helpers'
import { disabled, markup, noop, text } from '../screen'

const props = { send: noop, go: noop }

test('a ready batch without a volunteer blocks release', () => {
  const unassigned = { ...ready, assigned: false }
  expect(canRelease(unassigned)).toBe(false)
  expect(send(unassigned, 'donor', { type: 'release' })).toBe(unassigned)
  const html = markup(createElement(Donor, { batch: unassigned, send: noop }))
  expect(disabled(html, 'Release 50 items')).toBe(true)
})

test('losing the volunteer shows the search and offers no release', () => {
  const withdrawn = send(ready, 'volunteer', { type: 'withdrawRoute' })
  const copy = text(createElement(Donor, { batch: withdrawn, send: noop }))
  expect(copy).toContain('No one has said yes yet')
  expect(copy).not.toContain('Release 50 items')
  expect(text(createElement(FindingVolunteer, { ...props, batch: withdrawn }))).toContain('No one has said yes yet')
})

test('an expired window shows the recipient backup and blocks release', () => {
  const expired = { ...ready, windowFits: false }
  expect(canRelease(expired)).toBe(false)
  expect(send(expired, 'donor', { type: 'release' })).toBe(expired)
  const withdrawn = send(ready, 'volunteer', { type: 'withdrawRoute' })
  const copy = text(createElement(BackupPending, { ...props, batch: withdrawn }))
  expect(copy).toContain('No volunteer. The recipient’s backup applies.')
  expect(copy).toContain('No volunteer credit for self-collection')
  expect(copy).toContain('50 items accepted')
})
