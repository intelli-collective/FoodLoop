export const roles = ['donor', 'recipient', 'volunteer'] as const
export type Role = (typeof roles)[number]
export type BagId = '214-1' | '214-2'
export type Quantity = Readonly<{ pastries: number; rolls: number }>
export type Phase = 'review' | 'ready' | 'released' | 'carrying' | 'received' | 'declined'
export type Outcome = 'all' | 'missingRoll' | 'damagedRolls'

export type Batch = Readonly<{
  id: '214'
  revision: number
  phase: Phase
  paused: boolean
  verified: boolean
  assigned: boolean
  windowFits: boolean
  counted: Quantity
  approved: Quantity | null
  scans: readonly BagId[]
  receipt: Readonly<{ outcome: Outcome; accepted: Quantity }> | null
}>

// The roles are demo actors within one browser tab, not authenticated identities.
export type Command =
  | { type: 'approve'; rolls: 20 | 24 }
  | { type: 'decline' }
  | { type: 'pause' | 'resume' | 'release' | 'pickup' }
  | { type: 'scan'; id: BagId }
  | { type: 'receive'; outcome: Outcome }

export type Action = Readonly<{ actor: Role; revision: number; command: Command }>
export interface RoleProps {
  batch: Batch
  send: (command: Command) => void
}
