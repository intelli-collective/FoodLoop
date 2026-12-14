import type { Batch } from '../domain/batch'
import type { PlanningState } from '../domain/planning'

export const initialPlanning: PlanningState = {
  sampleCounts: [36, 44, 38, 47, 35, 46],
  assumedAdjustment: 4,
  uncertainty: 10,
  needsDietaryMatch: true,
  candidates: [
    {
      id: 'seaside', name: 'Seaside Kitchen', acceptsDietaryNeeds: true, capacity: 55,
      opensAt: 22 * 60 + 15, closesAt: 22 * 60 + 30, arrivalAt: 22 * 60 + 40,
      transportAvailable: true, fairTurn: 1, detourMinutes: 4,
    },
    {
      id: 'temple', name: 'Temple Community Kitchen', acceptsDietaryNeeds: true, capacity: 55,
      opensAt: 22 * 60 + 15, closesAt: 23 * 60, arrivalAt: 22 * 60 + 45,
      transportAvailable: true, fairTurn: 2, detourMinutes: 12,
    },
  ],
}

export const simulatedCount = { pastries: 30, rolls: 24 } as const

export const plannedBatch: Batch = {
  id: '214', revision: 1, phase: 'estimate', paused: false,
  verified: false, assigned: false, windowFits: false,
  counted: { pastries: 0, rolls: 0 }, approved: null, scans: [], receipt: null,
  planning: initialPlanning,
}
