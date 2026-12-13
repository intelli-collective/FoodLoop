import { test, expect } from '@playwright/test'

test('direct role hashes leave the seeded batch in kitchen review', async ({ page }) => {
  for (const role of ['donor', 'volunteer', 'recipient']) {
    await page.goto('/#/' + role)
    await expect(page.getByRole('heading', { name: 'Kitchen review' })).toBeVisible()
    await expect(page.getByText('Batch #214 · Revision 1')).toBeVisible()
    await expect(page.getByText('54 counted · Approval pending')).toBeVisible()
  }
})

test('reduced delivery, two scans, missing roll, role switch and reload', async ({ page }) => {
  await page.goto('/#/recipient')
  const button = (name: RegExp) => page.getByRole('button', { name })
  const role = (name: string) => page.getByRole('navigation').getByRole('link', { name }).click()
  await button(/Take 20/).click()
  await role('Volunteer')
  await expect(page.getByText(/Wait. Do not leave/)).toBeVisible()
  await role('Donor')
  await button(/Release 50/).click()
  await role('Volunteer')
  await button(/scan · bag 1/).click()
  await expect(button(/Confirm pickup/)).toBeDisabled()
  await button(/scan · bag 2/).click()
  await button(/Confirm pickup/).click()
  await role('Recipient')
  await button(/One roll missing/).click()
  await role('Donor')
  await page.reload()
  await expect(page.getByText('49 received · 1 unresolved')).toBeVisible()
  await expect(page.getByText(/44 meal equivalents/)).toBeVisible()
  await button(/Reset demo/).click()
  await expect(button(/Take 20/)).toBeVisible()
})

for (const example of [
  { rolls: 20, approved: 50, receipt: /Accept all 50/, received: 50, unresolved: 0, width: 320 },
  { rolls: 24, approved: 54, receipt: /Accept all 54/, received: 54, unresolved: 0, width: 360 },
  { rolls: 20, approved: 50, receipt: /Bag 2 damaged/, received: 30, unresolved: 20, width: 390 },
]) {
  test(example.approved + ' approved, ' + example.received + ' received at ' + example.width + 'px', async ({ page }) => {
    await page.setViewportSize({ width: example.width, height: 680 })
    await page.goto('/#/recipient')
    const button = (name: RegExp) => page.getByRole('button', { name })
    const role = (name: string) => page.getByRole('navigation').getByRole('link', { name }).click()
    const checkWidth = async () => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    }
    await checkWidth()
    await button(new RegExp('Take ' + example.rolls)).click()
    await role('Donor')
    await button(new RegExp('Release ' + example.approved)).click()
    await role('Volunteer')
    await button(/scan · bag 2/).click()
    await expect(button(/Confirm pickup/)).toBeDisabled()
    await button(/scan · bag 1/).click()
    await checkWidth()
    await button(/Confirm pickup/).click()
    await role('Recipient')
    await checkWidth()
    await button(example.receipt).click()
    const result = example.received + ' received · ' + example.unresolved + ' unresolved'
    await expect(page.getByText(result)).toBeVisible()
    await role('Volunteer')
    await page.reload()
    await expect(page.getByText(/6\/8 runs/)).toBeVisible()
    await role('Donor')
    await expect(page.getByText(result)).toBeVisible()
    await checkWidth()
  })
}
