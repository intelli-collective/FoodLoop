import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import {
  DonorMatchReview,
  DonorNoSurplus,
  DonorReviewRequested,
} from '../../src/features/donor/DonorEstimateVariants'
import { plannedBatch } from '../../src/scenarios/planning'

test('D1r Match review shows excluded alternatives and keeps Temple suggestion', () => {
  const html = renderToStaticMarkup(createElement(DonorMatchReview, {
    batch: plannedBatch,
    onKeep: () => {},
    onRequestOperator: () => {},
    onBack: () => {},
  }))
  expect(html).toContain('No other recipient fits tonight')
  expect(html).toContain('Seaside Elders’ Home')
  expect(html).toContain('Harbour Road Shelter')
  expect(html).toContain('Keep Temple Community Kitchen')
  expect(html).toContain('Ask operator to review')
})

test('D1q Review requested confirms offer is not sent and no volunteer is booked', () => {
  const html = renderToStaticMarkup(createElement(DonorReviewRequested, {
    batch: plannedBatch,
    onBackToTonight: () => {},
    onBack: () => {},
  }))
  expect(html).toContain('Review requested. The offer is not sent yet.')
  expect(html).toContain('Estimate held; no volunteer booked')
  expect(html).toContain('Back to tonight')
})

test('D1n No surplus creates no kitchen offer, volunteer run or impact', () => {
  const html = renderToStaticMarkup(createElement(DonorNoSurplus, {
    batch: plannedBatch,
    onBackToTonight: () => {},
    onBack: () => {},
  }))
  expect(html).toContain('No surplus tonight. Nothing is sent.')
  expect(html).toContain('No offer to any recipient')
  expect(html).toContain('No run is created')
  expect(html).toContain('Logged as “no surplus”, not as a failure')
})
