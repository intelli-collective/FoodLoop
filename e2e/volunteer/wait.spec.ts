import { test, expect } from '@playwright/test'

test('direct entry waits for release', async ({ page }) => {
  await page.goto('/#/volunteer')
  await expect(page.getByText(/Wait. Do not leave/)).toBeVisible()
  await expect(page.getByRole('button', { name: /scan/ })).toHaveCount(0)
})
