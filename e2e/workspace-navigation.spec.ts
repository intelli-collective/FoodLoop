import { expect, test } from '@playwright/test'
import { open, review, stored } from './states'

test('keyboard navigation and Back keep the batch and move focus to the new screen', async ({ page }) => {
  await open(page, review, '/recipient')
  await expect(page).toHaveTitle('Recipient · FoodLoop')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.getByRole('button', { name: /Take 20 rolls/ }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Accept 50 items?' })).toBeFocused()
  await page.getByRole('button', { name: 'Accept 50 items' }).press('Enter')
  const approval = await stored(page)
  expect(approval).toContain('approve')

  await page.getByRole('link', { name: 'Profile' }).press('Enter')
  await expect(page.getByRole('heading', { name: 'Profile', exact: true })).toBeFocused()
  await page.getByRole('link', { name: 'Switch role' }).press('Enter')
  await page.getByRole('link', { name: /^Volunteer\b/ }).press('Enter')
  await expect(page).toHaveTitle('Volunteer · FoodLoop')
  await expect(page.getByRole('heading', { name: 'Load changed. Still wait.' })).toBeFocused()
  await page.goBack()
  await expect(page).toHaveTitle('Choose a role · FoodLoop')
  expect(await stored(page)).toBe(approval)

  await page.getByRole('button', { name: 'Start tonight over' }).press('Enter')
  await expect(page.getByRole('heading', { name: /Good food/ })).toBeFocused()
  await expect.poll(() => stored(page)).not.toContain('approve')
})
