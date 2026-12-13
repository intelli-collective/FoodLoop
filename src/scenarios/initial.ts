import type { Batch } from '../domain/batch'

// The starter begins after the 9:40 count. Full planning and declaration views are follow-up work.
export const initialBatch: Batch = {
  id: '214', revision: 1, phase: 'review', paused: false,
  verified: true, assigned: true, windowFits: true,
  counted: { pastries: 30, rolls: 24 }, approved: null, scans: [], receipt: null,
}
