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
    await expect(page.getByRole('button', { name: /Recipient by SMS/ })).toBeDisabled()
    await checkWidth()

    await page.getByRole('link', { name: 'Guide', exact: true }).press('Enter')
    await expect(page.getByRole('heading', { name: 'Follow one donation' })).toBeFocused()
    await page.locator('summary').filter({ hasText: 'Missing allergen record' }).press('Enter')
    await expect(page.getByText(/The kitchen review stays blocked/)).toBeVisible()
    await expect(page.getByRole('link', { name: 'Open the handover demo after counting' })).toBeVisible()
    await checkWidth()
  })
}
