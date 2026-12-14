import { expect, test } from '@playwright/test'

for (const width of [320, 360]) {
  test(`start boards remain reachable at ${width}px and 200% text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 568 })
    await page.goto('/')
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%'
    })

    const checkWidth = async () => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }

    await checkWidth()
    await page.getByRole('link', { name: 'Get started' }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Who are you in this demo?' })).toBeFocused()
    await expect(page.getByRole('button', { name: /^Donor\b/ })).toBeVisible()
    await expect(page.getByRole('link', { name: 'No smartphone? Recipient by SMS' })).toBeEnabled()
    await checkWidth()

    await page.getByRole('link', { name: 'Guide', exact: true }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Follow one donation' })).toBeFocused()
    await page.locator('summary').filter({ hasText: 'Missing allergen record' }).press('Enter')
    await expect(page.getByText(/The kitchen review stays blocked/)).toBeVisible()
    await expect(page.getByRole('link', { name: 'Open the handover demo after counting' })).toBeVisible()
    await checkWidth()
  })
}

test('recipient SMS entry is reachable from S0 and S2 without changing the batch', async ({ page }) => {
  await page.goto('/#/guide')
  await page.getByRole('button', { name: 'Play the full journey' }).click()
  await expect(page.getByText('35–55 items')).toBeVisible()
  const storage = () => page.evaluate(() => sessionStorage.getItem('foodloop:v1:214'))
  const existing = await storage()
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
    expect(await storage()).toBe(existing)
  }

  await page.goto('/#/recipient/sms')
  await expect(page.getByRole('heading', { name: 'Same decisions by text' })).toBeVisible()
  expect(await storage()).toBe(existing)
})
