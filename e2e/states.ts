import type { Page } from '@playwright/test'
import { createSession, reduceSession, serialize, storageKey, type ScenarioStep } from '../src/app/session'

const offered: ScenarioStep[] = [['donor', { type: 'listOffer', candidateId: 'temple' }]]
const reserved: ScenarioStep[] = [...offered, ['recipient', { type: 'reserve', offerId: '214-temple' }]]
export const held: ScenarioStep[] = [...reserved, ['volunteer', { type: 'holdRoute', offerId: '214-temple' }]]
const counting: ScenarioStep[] = [...held, ['donor', { type: 'confirmCount', counted: { pastries: 30, rolls: 24 } }]]
const onePart: ScenarioStep[] = [...counting, ['donor', { type: 'declare', item: 'pastries', status: 'verified' }]]
const verified: ScenarioStep[] = [...onePart, ['donor', { type: 'declare', item: 'rolls', status: 'verified' }]]
export const review: ScenarioStep[] = [...verified, ['donor', { type: 'submitCount' }]]
export const ready: ScenarioStep[] = [...review, ['recipient', { type: 'approve', rolls: 20 }]]
const released: ScenarioStep[] = [...ready, ['donor', { type: 'release' }]]
const oneScan: ScenarioStep[] = [...released, ['volunteer', { type: 'scan', id: '214-1' }]]
const scanned: ScenarioStep[] = [...oneScan, ['volunteer', { type: 'scan', id: '214-2' }]]
export const carrying: ScenarioStep[] = [...scanned, ['volunteer', { type: 'pickup' }]]
const received: ScenarioStep[] = [...carrying, ['recipient', { type: 'receive', outcome: 'all' }]]
const withdrawn: ScenarioStep[] = [...ready, ['volunteer', { type: 'withdrawRoute' }]]
const backup: ScenarioStep[] = [...withdrawn, ['recipient', { type: 'requestBackupCollection' }]]
const noVolunteer: ScenarioStep[] = [...held, ['volunteer', { type: 'withdrawRoute' }]]

/** Every V5 board as the saved session and address that show it. */
export const boards: Record<string, readonly [ScenarioStep[], string]> = {
  'Start-0-Guide': [[], '/guide'], 'Start-1-Welcome': [[], ''], 'Start-2-Role': [[], '/roles'],
  'Donor-1-Tonight': [[], '/donor'], 'Donor-1b-WhyMatch': [[], '/donor/match'],
  'Donor-1n-NoSurplus': [[], '/donor/no-surplus'],
  'Donor-1r-Review': [[], '/donor/review'], 'Donor-1q-Review': [[], '/donor/review-requested'],
  'Donor-2-Count': [held, '/donor/count'], 'Donor-2c-Allergens': [counting, '/donor/declare-pastries'],
  'Donor-2d-Rolls': [onePart, '/donor/declare-rolls'], 'Donor-2v-Verified': [verified, '/donor'],
  'Donor-2b-OnHold': [[...onePart, ['donor', { type: 'declare', item: 'rolls', status: 'unknown' }]], '/donor'],
  'Donor-3-Release': [ready, '/donor'], 'Donor-3t-Released': [released, '/donor'],
  'Donor-3c-Paused': [[...ready, ['donor', { type: 'pause' }]], '/donor'],
  'Donor-3b-NoVolunteer': [noVolunteer, '/donor'], 'Donor-3e-Expired': [noVolunteer, '/donor/expired'],
  'Donor-4-Impact': [received, '/donor/impact'], 'Donor-5-History': [received, '/donor/history'],
  'Donor-6-Record': [received, '/donor/record'], 'Donor-7-Profile': [[], '/donor/profile'],
  'Recipient-0-Declined': [[...offered, ['recipient', { type: 'decline' }]], '/recipient'],
  'Recipient-1-Offer': [offered, '/recipient'], 'Recipient-1c-Plan': [offered, '/recipient/plan'],
  'Recipient-2-TakeLess': [review, '/recipient'], 'Recipient-2a-Take50': [review, '/recipient/take50'],
  'Recipient-2k-Kept54': [[...review, ['recipient', { type: 'approve', rolls: 24 }]], '/recipient'],
  'Recipient-2b-Collect': [withdrawn, '/recipient'], 'Recipient-2w-Awaiting': [backup, '/recipient'],
  'Recipient-2x-NotDonated': [[...backup, ['recipient', { type: 'finishBackupCollection', outcome: 'failed' }]], '/recipient'],
  'Recipient-2t-Incoming': [carrying, '/recipient'], 'Recipient-3-Receive': [carrying, '/recipient/receive'],
  'Recipient-3m-Mismatch': [carrying, '/recipient/mismatch'], 'Recipient-3c-Problem': [carrying, '/recipient/problem'],
  'Recipient-3n-Partial': [[...carrying, ['recipient', { type: 'receive', outcome: 'missingRoll' }]], '/recipient'],
  'Recipient-3d-Incident': [[...carrying, ['recipient', { type: 'receive', outcome: 'damagedRolls' }]], '/recipient'],
  'Recipient-3z-Refused': [[...carrying, ['recipient', { type: 'refuseDelivery' }]], '/recipient'],
  'Recipient-3b-Done': [received, '/recipient'], 'Recipient-3t-Thanks': [received, '/recipient/thanks'],
  'Recipient-4-SMS': [[], '/recipient/sms'], 'Recipient-5-Guests': [received, '/recipient/guests'],
  'Recipient-5s-Shared': [[...received, ['recipient', { type: 'prepareGuestNotice', channel: 'sms' }]], '/recipient/shared'],
  'Safety check': [[], '/donor/safety-pastries'], 'Safety check during the count': [counting, '/donor/safety-rolls'],
  'Deliveries during a run': [carrying, '/recipient/deliveries'], 'Decline confirmation': [offered, '/recipient/decline'],
  'Run complete': [received, '/volunteer'], 'Offer closed': [[...offered, ['recipient', { type: 'decline' }]], '/donor'],
  'Recipient-6-NoDeliveries': [held, '/recipient/deliveries'], 'Recipient-7-Profile': [[], '/recipient/profile'],
  'Volunteer-1-Offer': [reserved, '/volunteer'], 'Volunteer-1b-Updates': [reserved, '/volunteer/updates'],
  'Volunteer-2-Wait': [held, '/volunteer'], 'Volunteer-2r-WaitRelease': [ready, '/volunteer'],
  'Volunteer-2b-Offline': [[...review, ['volunteer', { type: 'volunteerOffline' }]], '/volunteer'],
  'Volunteer-2c-Cancelled': [[...ready, ['recipient', { type: 'closeDeliveryWindow' }]], '/volunteer'],
  'Volunteer-3-Go': [released, '/volunteer'], 'Volunteer-4-Scan': [oneScan, '/volunteer'],
  'Volunteer-4b-Scanned': [scanned, '/volunteer'], 'Volunteer-4h-Help': [released, '/volunteer/help'],
  'Volunteer-4c-Carrying': [carrying, '/volunteer'], 'Volunteer-5-Reward': [received, '/volunteer/rewards'],
  'Volunteer-5b-Points': [[], '/volunteer/points'], 'Volunteer-6-Crew': [[], '/volunteer/crew'],
  'Volunteer-7-NoRewards': [[], '/volunteer/rewards'], 'Volunteer-8-Profile': [[], '/volunteer/profile'],
}

/** Saves a session built from legal commands, then opens the address on a fresh load. */
export async function open(page: Page, steps: ScenarioStep[], path: string) {
  const session = reduceSession(createSession('guided'), { load: steps, scenario: 'guided' })
  if (session.actions.length !== steps.length) throw new Error('A step was rejected by the domain')
  await page.goto('/')
  await page.evaluate(([key, value]) => sessionStorage.setItem(key!, value!), [storageKey, serialize(session)])
  await page.goto('/#' + path)
  await page.reload()
}

export const stored = (page: Page) => page.evaluate(key => sessionStorage.getItem(key), storageKey)
