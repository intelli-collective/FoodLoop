import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Volunteer from '../../src/features/volunteer'
import { VolunteerRewardRules, VolunteerRewards } from '../../src/features/volunteer/VolunteerRewards'
import { carrying, ready, send } from '../helpers'

describe('Volunteer confirmed run recognition and reward rules (V5, V5b, V7)', () => {
  it('advances 5/8 to 6/8 once on confirmed receipt (including missing roll and damaged bag)', () => {
    for (const outcome of ['all', 'missingRoll', 'damagedRolls'] as const) {
      const received = send(carrying, 'recipient', { type: 'receive', outcome })
      const html = renderToStaticMarkup(createElement(Volunteer, { batch: received, send: () => {} }))

      expect(html).toContain('V5 · +1 run credit')
      expect(html).toContain('6/8 runs')
      expect(html).toContain('Missing or damaged items never penalise honest reporting')
    }
  })

  it('awards zero credit on self-collected backup runs and uncompleted/refused runs (V7)', () => {
    const windowClosed = send(ready, 'recipient', { type: 'closeDeliveryWindow' })
    const pending = send(windowClosed, 'recipient', { type: 'requestBackupCollection' })
    const backupCollected = send(pending, 'recipient', {
      type: 'finishBackupCollection',
      outcome: 'collected',
    })

    const backupHtml = renderToStaticMarkup(
      createElement(Volunteer, { batch: backupCollected, send: () => {} }),
    )
    expect(backupHtml).toContain('V7 · No credit yet')
    expect(backupHtml).toContain('Nothing new yet')
    expect(backupHtml).toContain('5/8 runs')
    expect(backupHtml).not.toContain('6/8')

    const refused = send(carrying, 'recipient', { type: 'refuseDelivery' })
    const refusedHtml = renderToStaticMarkup(createElement(VolunteerRewards, { batch: refused }))
    expect(refusedHtml).toContain('Nothing new yet')
    expect(refusedHtml).toContain('5/8 runs')
  })

  it('renders V5b fair rules, never-earns-points, badges, and Back control', () => {
    const html = renderToStaticMarkup(createElement(VolunteerRewardRules, { onBack: () => {} }))

    expect(html).toContain('V5b · Rules')
    expect(html).toContain('Carrying more food or riding faster')
    expect(html).toContain('Food that failed the safety check')
    expect(html).toContain('Safe Hands')
    expect(html).toContain('Crews are ranked, never people')
    expect(html).toContain('Back')
  })
})
