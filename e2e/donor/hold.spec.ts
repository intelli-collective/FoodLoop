import { test, expect } from '@playwright/test'

test('pause never creates approval', async ({ page }) => {
  await page.goto('/#/donor')
  await page.getByRole('button', { name: 'Pause batch' }).click()
  await page.getByRole('button', { name: 'Resume review' }).click()
  await expect(page.getByRole('button', { name: /^Release/ })).toHaveCount(0)
})
