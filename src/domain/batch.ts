import type { Allergen } from './allergens'
import type { PlanningState } from './planning'

export const roles = ['donor', 'recipient', 'volunteer'] as const
export type Role = (typeof roles)[number]
export type BagId = '214-1' | '214-2'
export type Quantity = Readonly<{ pastries: number; rolls: number }>
export type Allergens = Readonly<{ contains: readonly Allergen[]; may: readonly Allergen[] }>
export type Phase = 'estimate' | 'offered' | 'reserved' | 'count' |
  'review' | 'ready' | 'released' | 'carrying' | 'received' | 'refused' | 'declined'
export type Outcome = 'all' | 'missingRoll' | 'damagedRolls'
export type ThanksChoice = 'receivedSafely' | 'lateRun'
export type NoticeChannel = 'print' | 'sms'
export type TransportRecovery = 'withdrawn' | 'windowClosed' | 'backupPending' | 'backupFailed' | 'backupCollected'
export type DeclarationStatus = 'pending' | 'verified' | 'unknown'

export type Batch = Readonly<{
  id: '214'
  revision: number
  phase: Phase
  paused: boolean
  verified: boolean
  assigned: boolean
  windowFits: boolean
  planning?: PlanningState
  candidateId?: string
  offerId?: string
  assignmentId?: string
  loadRevision?: number
  declarations?: Readonly<Record<keyof Quantity, DeclarationStatus>>
  /** Set only for items the donor has marked. Read through allergensOf. */
  allergens?: Readonly<Partial<Record<keyof Quantity, Allergens>>>
  counted: Quantity
  approved: Quantity | null
  scans: readonly BagId[]
  receipt: Readonly<{ outcome: Outcome | 'refused'; accepted: Quantity }> | null
  thanks?: ThanksChoice
  noticeChannel?: NoticeChannel
  transportRecovery?: TransportRecovery
  volunteerOffline?: boolean
}>

// The roles are demo actors within one browser tab, not authenticated identities.
export type Command =
  | { type: 'listOffer'; candidateId: string }
  | { type: 'reserve'; offerId: string }
  | { type: 'holdRoute'; offerId: string }
  | { type: 'confirmCount' | 'reviseCount'; counted: Quantity }
  | { type: 'declare'; item: keyof Quantity; status: 'verified' | 'unknown' }
  | ({ type: 'markAllergens'; item: keyof Quantity } & Allergens)
  | { type: 'submitCount' }
  | { type: 'approve'; rolls: number }
  | { type: 'decline' }
  | { type: 'pause' | 'resume' | 'release' | 'pickup' }
  | { type: 'scan'; id: BagId }
  | { type: 'receive'; outcome: Outcome; accepted?: Quantity }
  | { type: 'refuseDelivery' }
  | { type: 'sendThanks'; choice: ThanksChoice }
  | { type: 'prepareGuestNotice'; channel: NoticeChannel }
  | { type: 'withdrawGuestNotice' }
  | { type: 'withdrawRoute' | 'closeDeliveryWindow' | 'requestBackupCollection' | 'volunteerOffline' | 'retryConnection' }
  | { type: 'finishBackupCollection'; outcome: 'collected' | 'failed' }

export type Action = Readonly<{ actor: Role; revision: number; command: Command }>
export interface RoleProps {
  batch: Batch
  send: (command: Command) => void
}
