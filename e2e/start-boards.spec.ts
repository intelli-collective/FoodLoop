import { expect, test } from '@playwright/test'
import { stored } from './states'

for (const width of [320, 360]) {
  test(`start screens stay reachable by keyboard at ${width}px and 200% text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 568 })
    await page.goto('/')
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    const checkWidth = async () => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }

    await checkWidth()
    await page.getByRole('link', { name: 'Get started' }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Who are you in this demo?' })).toBeFocused()
    await expect(page.getByRole('link', { name: /^Donor\b/ })).toBeVisible()
    await expect(page.getByRole('link', { name: 'No smartphone? Recipient by SMS' })).toBeVisible()
    await checkWidth()

    await page.getByRole('link', { name: 'Guide', exact: true }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Follow one donation' })).toBeFocused()
    await expect(page.getByRole('button', { name: /Missing allergen record/ })).toBeVisible()
    await checkWidth()
  })
}

test('recipient SMS is reachable from the guide and role screens without changing the batch', async ({ page }) => {
  await page.goto('/#/guide')
  await page.getByRole('button', { name: 'Play the full journey' }).click()
  await page.goto('/#/donor')
  await page.getByRole('button', { name: 'Send estimate' }).click()
  const existing = await stored(page)
  expect(existing).toContain('guided')

  for (const [route, name] of [
    ['/#/guide', 'SMS-only recipient'],
    ['/#/roles', 'No smartphone? Recipient by SMS'],
  ] as const) {
    await page.goto(route)
    await page.getByRole('link', { name }).click()
    await expect(page).toHaveURL(/#\/recipient\/sms$/)
    await expect(page.getByRole('heading', { name: 'Same decisions by text' })).toBeVisible()
    await expect(page.getByText('Simulated; nothing is sent.')).toBeVisible()
    expect(await stored(page)).toBe(existing)
  }
})
