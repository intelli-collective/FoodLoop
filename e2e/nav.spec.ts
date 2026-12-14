import { expect, test } from '@playwright/test'
import { boards, open } from './states'

const tabs = {
  donor: ['Home', 'History', 'Impact', 'Profile'],
  recipient: ['Offers', 'Deliveries', 'Profile'],
  volunteer: ['Runs', 'Crew', 'Rewards', 'Profile'],
}

for (const board of ['Recipient-2t-Incoming', 'Recipient-3b-Done', 'Recipient-3z-Refused']) {
  test(`each bottom tab highlights itself in the ${board} state`, async ({ page }) => {
    for (const [role, names] of Object.entries(tabs)) {
      await open(page, boards[board]![0], '/' + role)
      const nav = page.getByRole('navigation')
      for (const name of names) {
        await nav.getByRole('link', { name, exact: true }).click()
        await expect(nav.locator('[aria-current]')).toHaveText(name)
      }
    }
  })
}
