import type { ComponentType } from 'react'
import type { Phase, RoleProps } from '../domain/batch'

export interface RoleFeature {
  default: ComponentType<RoleProps>
  ownedPhases?: readonly Phase[]
  SmsEntry?: ComponentType<RoleProps>
}

const planningPhases: readonly Phase[] = ['estimate', 'offered', 'reserved', 'count']

export function roleScreen(phase: Phase, feature: RoleFeature) {
  if (feature.ownedPhases?.includes(phase)) return 'owned'
  return planningPhases.includes(phase) ? 'planning-fallback' : 'legacy'
}
