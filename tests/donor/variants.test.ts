import { createElement } from 'react'
import { expect, test } from 'vitest'
import { NoSurplus, Review, ReviewRequested } from '../../src/features/donor/Planning'
import { text } from '../screen'

test('Match review shows excluded alternatives and keeps the Temple suggestion', () => {
  const copy = text(createElement(Review))
  for (const part of ['No other recipient fits tonight', 'Seaside Elders’ Home', 'Harbour Road Shelter',
    'Keep Temple Community Kitchen', 'Ask operator to review']) expect(copy).toContain(part)
})

test('Review requested confirms the offer is not sent and no volunteer is booked', () => {
  const copy = text(createElement(ReviewRequested))
  expect(copy).toContain('Review requested. The offer is not sent yet.')
  expect(copy).toContain('Estimate held; no volunteer booked')
  expect(copy).toContain('Back to tonight')
})

test('No surplus creates no kitchen offer, volunteer run or impact', () => {
  const copy = text(createElement(NoSurplus))
  for (const part of ['No surplus tonight. Nothing is sent.', 'No offer to any recipient', 'No run is created',
    'Logged as “no surplus”, not as a failure']) expect(copy).toContain(part)
})
