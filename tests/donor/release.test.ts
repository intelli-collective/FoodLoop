import { expect, test } from 'vitest'
import { initialBatch } from '../../src/scenarios/initial'
import { transition } from '../../src/domain/transition'
import { summary } from '../../src/domain/selectors'
import { ready, send } from '../helpers'

test('the hotel retains four rolls on the reduced route', () => {
  expect(summary(ready)).toMatchObject({ approved: 50, retained: 4, received: null })
})
test('pause and resume cannot bypass review', () => {
  const paused = send(initialBatch, 'donor', { type: 'pause' })
  const b = send(paused, 'donor', { type: 'resume' })
  expect(b.phase).toBe('review')
  expect(send(b, 'donor', { type: 'release' })).toBe(b)
})
test('old revisions and other roles cannot release', () => {
  expect(transition(ready, { actor: 'donor', revision: 1, command: { type: 'release' } })).toBe(ready)
  expect(send(ready, 'recipient', { type: 'release' })).toBe(ready)
})
test.each(['assigned', 'verified', 'windowFits'])('release requires %s', field => {
  const b = { ...ready, [field]: false }
  expect(send(b, 'donor', { type: 'release' })).toBe(b)
})
