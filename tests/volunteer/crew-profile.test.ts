import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Volunteer from '../../src/features/volunteer'
import {
  VolunteerCrew,
  VolunteerNav,
  VolunteerProfile,
} from '../../src/features/volunteer/VolunteerCrewProfile'
import { VolunteerRewards } from '../../src/features/volunteer/VolunteerRewards'
import { carrying, send } from '../helpers'

describe('Volunteer crew comparison and profile (V6, V8)', () => {
  it('renders Runs, Crew, Rewards, and Profile bottom navigation', () => {
    const html = renderToStaticMarkup(createElement(Volunteer, { batch: carrying, send: () => {} }))

    expect(html).toContain('Runs')
    expect(html).toContain('Crew')
    expect(html).toContain('Rewards')
    expect(html).toContain('Profile')
  })

  it('shows 5/8 before receipt and 6/8 across both Crew and Rewards after confirmation', () => {
    const preCrewHtml = renderToStaticMarkup(createElement(VolunteerCrew, { batch: carrying }))
    expect(preCrewHtml).toContain('V6 · Silver crew')
    expect(preCrewHtml).toContain('5/8 runs')
    expect(preCrewHtml).toContain('no incentives for speed or quantity')
    expect(preCrewHtml).not.toContain('6/8')

    const received = send(carrying, 'recipient', { type: 'receive', outcome: 'all' })
    const postCrewHtml = renderToStaticMarkup(createElement(VolunteerCrew, { batch: received }))
    const postRewardsHtml = renderToStaticMarkup(
      createElement(VolunteerRewards, { batch: received }),
    )

    expect(postCrewHtml).toContain('6/8 runs')
    expect(postRewardsHtml).toContain('6/8 runs')
  })

  it('renders V8 profile with read-only sample settings and active nav state', () => {
    const profileHtml = renderToStaticMarkup(createElement(VolunteerProfile, { batch: carrying }))
    const navHtml = renderToStaticMarkup(
      createElement(VolunteerNav, { activeTab: 'profile', onSelect: () => {} }),
    )

    expect(profileHtml).toContain('V8 · Verified by Crew UoM')
    expect(profileHtml).toContain('Sanduni F.')
    expect(profileHtml).toContain('Motorbike with an insulated bag')
    expect(profileHtml).toContain('Editing settings is not part of this demo.')
    expect(navHtml).toContain('aria-current="page"')
  })
})
