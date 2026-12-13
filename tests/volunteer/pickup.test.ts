import { expect, test } from 'vitest'
import { both, carrying, first, ready, send } from '../helpers'

test('Go must precede scans', () => {
  expect(send(ready, 'volunteer', { type: 'scan', id: '214-1' })).toBe(ready)
})
test('only two distinct bag IDs enable pickup', () => {
  expect(send(first, 'volunteer', { type: 'scan', id: '214-1' })).toBe(first)
  expect(send(first, 'volunteer', { type: 'pickup' })).toBe(first)
  expect(both.phase).toBe('released')
  expect(carrying.phase).toBe('carrying')
})
