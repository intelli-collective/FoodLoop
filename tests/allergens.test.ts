import { expect, test } from 'vitest'
import { allergensOf, isVegetarian, loadAllergens, type Allergen } from '../src/domain/allergens'
import { plannedBatch } from '../src/scenarios/planning'
import { ready, send } from './helpers'

const mark = (batch: typeof ready, contains: readonly Allergen[], may: readonly Allergen[] = []) =>
  send(batch, 'donor', { type: 'markAllergens', item: 'rolls', contains, may })

test('marks replace the sample record for that food only', () => {
  const b = mark(plannedBatch, ['wheat', 'fish'], ['milk'])
  expect(allergensOf(b, 'rolls')).toEqual({ contains: ['wheat', 'fish'], may: ['milk'] })
  expect(allergensOf(b, 'pastries').contains).toEqual(['wheat', 'milk', 'egg'])
  expect(loadAllergens(b)).toEqual({ contains: ['wheat', 'milk', 'egg', 'fish'], may: ['tree nuts', 'peanuts', 'soy', 'sesame'] })
  expect(isVegetarian(plannedBatch)).toBe(true)
  expect(isVegetarian(b)).toBe(false)
})

test('rejects another role, unknown or repeated allergens, and marks after the count was sent', () => {
  expect(send(plannedBatch, 'recipient', { type: 'markAllergens', item: 'rolls', contains: [], may: [] })).toBe(plannedBatch)
  expect(mark(plannedBatch, ['plastic' as Allergen])).toBe(plannedBatch)
  expect(mark(plannedBatch, ['milk'], ['milk'])).toBe(plannedBatch)
  expect(mark(ready, ['milk'])).toBe(ready)
})

test('changing a mark asks for that declaration again', () => {
  const counting = { ...plannedBatch, phase: 'count', declarations: { pastries: 'verified', rolls: 'verified' } } as const
  expect(mark(counting, ['milk']).declarations).toEqual({ pastries: 'verified', rolls: 'pending' })
})
