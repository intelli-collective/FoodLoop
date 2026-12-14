import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { summarizePlanning } from '../../src/domain/planning'
import { transition } from '../../src/domain/transition'
import Donor from '../../src/features/donor'
import { initialPlanning, plannedBatch } from '../../src/scenarios/planning'

test('Donor renders D1 Tonight view for estimate phase with 35–55 forecast and Temple match', () => {
  const html = renderToStaticMarkup(createElement(Donor, { batch: plannedBatch, send: () => {} }))
  expect(html).toContain('Harbourline Hotel')
  expect(html).toContain('35–55')
  expect(html).toContain('20–30')
  expect(html).toContain('15–25')
  expect(html).toContain('Temple Community Kitchen')
  expect(html).toContain('Sanduni · Crew UoM')
  expect(html).toContain('Send estimate')
})

test('forecast uses six counts with mean 41, +4, ±10 and excludes 10:40 pm arrival after 10:30 pm close', () => {
  const { forecast, matches } = summarizePlanning(initialPlanning)
  expect(initialPlanning.sampleCounts).toEqual([36, 44, 38, 47, 35, 46])
  expect(forecast).toMatchObject({ sampleMean: 41, assumedAdjustment: 4, uncertainty: 10, low: 35, high: 55 })
  const seaside = matches.find(m => m.candidate.id === 'seaside')
  expect(seaside?.eligible).toBe(false)
  expect(seaside?.reasons).toContain('arrival after closing')
  expect(transition(plannedBatch, {
    actor: 'donor',
    revision: plannedBatch.revision,
    command: { type: 'listOffer', candidateId: 'seaside' },
  })).toBe(plannedBatch)
})

test('Send estimate is disabled when no candidate is eligible', () => {
  const noMatchBatch = {
    ...plannedBatch,
    planning: {
      ...initialPlanning,
      candidates: initialPlanning.candidates.map(c => ({ ...c, transportAvailable: false })),
    },
  }
  const html = renderToStaticMarkup(createElement(Donor, { batch: noMatchBatch, send: () => {} }))
  expect(html).toContain('No eligible kitchen matches tonight’s constraints.')
  expect(html).toMatch(/<button[^>]*disabled=""[^>]*>.*Send estimate/)
})
