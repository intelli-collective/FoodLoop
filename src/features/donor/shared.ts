import type { RoleProps } from '../../domain/batch'
import { summarizePlanning } from '../../domain/planning'
import { initialPlanning } from '../../scenarios/planning'

export type DonorProps = RoleProps & { go: (view?: string) => void }

export const planning = (b: RoleProps['batch']) => summarizePlanning(b.planning ?? initialPlanning)
export const range = (b: RoleProps['batch']) => {
  const { low, high } = planning(b).forecast
  return `${low}–${high}`
}
