import { describe, expect, it } from 'vitest'
import { roleScreen, type RoleFeature } from '../src/app/roleScreen'

const legacyFeature = { default: () => null }

describe('role screen ownership', () => {
  it.each(['estimate', 'offered', 'reserved', 'count'] as const)(
    'lets a role own %s without removing the fallback for other roles',
    phase => {
      const feature: RoleFeature = { ...legacyFeature, ownedPhases: [phase] }
      expect(roleScreen(phase, feature)).toBe('owned')
      expect(roleScreen(phase, legacyFeature)).toBe('planning-fallback')
      expect(roleScreen('review', feature)).toBe('legacy')
    },
  )

  it('lets a role replace shared chrome for a post-planning board too', () => {
    const feature: RoleFeature = { ...legacyFeature, ownedPhases: ['received'] }
    expect(roleScreen('received', feature)).toBe('owned')
    expect(roleScreen('received', legacyFeature)).toBe('legacy')
    expect(roleScreen('count', feature)).toBe('planning-fallback')
  })
})
