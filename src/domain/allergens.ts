import type { Allergens, Batch, Quantity } from './batch'

// The 14 allergens, in the order every role reads them.
export const allergens = ['wheat', 'milk', 'egg', 'tree nuts', 'peanuts', 'soy', 'sesame',
  'fish', 'crustaceans', 'molluscs', 'mustard', 'celery', 'lupin', 'sulphites'] as const
export type Allergen = (typeof allergens)[number]

// Sample recipe records, used until the donor marks something else.
const recipes: Record<keyof Quantity, Allergens> = {
  pastries: { contains: ['wheat', 'milk', 'egg'], may: ['tree nuts', 'peanuts', 'soy', 'sesame'] },
  rolls: { contains: ['wheat', 'sesame'], may: [] },
}

export const allergensOf = (b: Batch, item: keyof Quantity): Allergens => b.allergens?.[item] ?? recipes[item]

/** Both items together. An allergen that one item contains is not repeated as "may contain". */
export function loadAllergens(b: Batch): Allergens {
  const items = [allergensOf(b, 'pastries'), allergensOf(b, 'rolls')]
  const contains = allergens.filter(a => items.some(item => item.contains.includes(a)))
  return { contains, may: allergens.filter(a => !contains.includes(a) && items.some(item => item.may.includes(a))) }
}

export const listed = (list: readonly string[]) => list.join(', ') || 'none of the 14 listed allergens'
export const isVegetarian = (b: Batch) =>
  !loadAllergens(b).contains.some(a => a === 'fish' || a === 'crustaceans' || a === 'molluscs')

/** Open until the donor sends the final count. Correcting the count opens it again. */
export const canMarkAllergens = (b: Batch) =>
  !b.paused && ['estimate', 'offered', 'reserved', 'count'].includes(b.phase)

export function isValidMark({ contains, may }: Allergens): boolean {
  if (!Array.isArray(contains) || !Array.isArray(may)) return false
  const all = [...contains, ...may]
  return new Set(all).size === all.length && all.every(a => allergens.includes(a))
}
