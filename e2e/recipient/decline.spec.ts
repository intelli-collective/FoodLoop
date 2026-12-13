import { test, expect } from '@playwright/test'

test('declining ends dispatch', async ({ page }) => {
  await page.goto('/#/recipient')
  await page.getByRole('button', { name: 'Decline tonight' }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Volunteer' }).click()
  await expect(page.getByText('Cancelled. Stay put.')).toBeVisible()
})
