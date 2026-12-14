import { expect, test } from 'vitest'
import { forecastSurplus, matchCandidates, summarizePlanning, type Candidate } from '../src/domain/planning'
import { initialPlanning } from '../src/scenarios/planning'

test('the planning scenario forecasts 35–55 and excludes the kitchen that closes at 10:30 pm', () => {
  const { forecast, matches } = summarizePlanning(initialPlanning)
  expect(forecast).toEqual({
    sampleMean: 41, assumedAdjustment: 4, uncertainty: 10, low: 35, high: 55,
  })
  expect(matches).toMatchObject([
    { candidate: { id: 'temple' }, eligible: true, reasons: [] },
    { candidate: { id: 'seaside', closesAt: 22 * 60 + 30, arrivalAt: 22 * 60 + 40 },
      eligible: false, reasons: ['arrival after closing'] },
  ])
})

test('forecast rejects empty or invalid sample data', () => {
  expect(() => forecastSurplus([])).toThrow(RangeError)
  expect(() => forecastSurplus([36, Number.NaN])).toThrow(RangeError)
})

test('matching explains infeasible arrivals and ranks eligible candidates fairly', () => {
  const candidates: Candidate[] = [
    { id: 'late', name: 'Late Kitchen', acceptsDietaryNeeds: true, capacity: 55,
      opensAt: 22 * 60, closesAt: 22 * 60 + 30, arrivalAt: 22 * 60 + 40, transportAvailable: true,
      fairTurn: 1, detourMinutes: 4 },
    { id: 'fair', name: 'Fair Turn', acceptsDietaryNeeds: true, capacity: 55,
      opensAt: 22 * 60, closesAt: 23 * 60, arrivalAt: 22 * 60 + 10, transportAvailable: true,
      fairTurn: 1, detourMinutes: 12 },
    { id: 'detour', name: 'Short Detour', acceptsDietaryNeeds: true, capacity: 55,
      opensAt: 22 * 60, closesAt: 23 * 60, arrivalAt: 22 * 60 + 10, transportAvailable: true,
      fairTurn: 2, detourMinutes: 3 },
  ]
  const matches = matchCandidates(candidates, 55, true)
  expect(matches.map(match => match.candidate.id)).toEqual(['fair', 'detour', 'late'])
  expect(matches[2]).toMatchObject({ eligible: false, reasons: ['arrival after closing'] })
})

test('candidate matching reports each failed requirement', () => {
  const candidate: Candidate = { id: 'blocked', name: 'Blocked', acceptsDietaryNeeds: false,
    capacity: 20, opensAt: 22 * 60, closesAt: 22 * 60 + 30, arrivalAt: 22 * 60 + 40,
    transportAvailable: false, fairTurn: 1, detourMinutes: 0 }
  expect(matchCandidates([candidate], 55, true)[0]?.reasons).toEqual([
    'dietary needs', 'capacity', 'arrival after closing', 'transport unavailable',
  ])
})
