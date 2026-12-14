import { simulatedCount } from '../scenarios/planning'
import type { ScenarioStep } from './session'

const held: ScenarioStep[] = [
  ['donor', { type: 'listOffer', candidateId: 'temple' }],
  ['recipient', { type: 'reserve', offerId: '214-temple' }],
  ['volunteer', { type: 'holdRoute', offerId: '214-temple' }],
]
const counted: ScenarioStep[] = [...held,
  ['donor', { type: 'confirmCount', counted: simulatedCount }],
  ['donor', { type: 'declare', item: 'pastries', status: 'verified' }],
]
const review: ScenarioStep[] = [...counted,
  ['donor', { type: 'declare', item: 'rolls', status: 'verified' }],
  ['donor', { type: 'submitCount' }],
]
const ready: ScenarioStep[] = [...review, ['recipient', { type: 'approve', rolls: 20 }]]
const released: ScenarioStep[] = [...ready, ['donor', { type: 'release' }]]
const carrying: ScenarioStep[] = [...released,
  ['volunteer', { type: 'scan', id: '214-1' }],
  ['volunteer', { type: 'scan', id: '214-2' }],
  ['volunteer', { type: 'pickup' }],
]

type Scenario = { title: string; role: 'Donor' | 'Recipient' | 'Volunteer'; path: string; steps: ScenarioStep[] }

export const scenarios = {
  allergen: { title: 'Missing allergen record', role: 'Donor', path: '/donor',
    steps: [...counted, ['donor', { type: 'declare', item: 'rolls', status: 'unknown' }]] },
  noVolunteer: { title: 'No volunteer says yes', role: 'Donor', path: '/donor',
    steps: [...held, ['volunteer', { type: 'withdrawRoute' }]] },
  backup: { title: 'Backup collection fails', role: 'Recipient', path: '/recipient',
    steps: [...ready, ['volunteer', { type: 'withdrawRoute' }]] },
  closesEarly: { title: 'Recipient closes early', role: 'Volunteer', path: '/volunteer',
    steps: [...ready, ['recipient', { type: 'closeDeliveryWindow' }]] },
  offline: { title: 'Poor connection', role: 'Volunteer', path: '/volunteer',
    steps: [...review, ['volunteer', { type: 'volunteerOffline' }]] },
  bagProblem: { title: 'Bag label or seal problem', role: 'Volunteer', path: '/volunteer/help', steps: released },
  damaged: { title: 'Damaged bag on arrival', role: 'Recipient', path: '/recipient/problem', steps: carrying },
  missingRoll: { title: 'One roll missing', role: 'Recipient', path: '/recipient/mismatch', steps: carrying },
} satisfies Record<string, Scenario>

export type ScenarioKey = keyof typeof scenarios
