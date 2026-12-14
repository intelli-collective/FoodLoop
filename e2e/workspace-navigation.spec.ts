import { expect, test } from '@playwright/test'

test('workspace keyboard navigation, Back and reset keep English and predictable focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/#/recipient')
  await page.addStyleTag({ content: 'html { font-size: 200%; }' })
  await expect(page).toHaveTitle('Recipient workspace · FoodLoop')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Skip to workspace' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main', { name: 'Recipient workspace' })).toBeFocused()

  await page.getByRole('button', { name: /Take 20/ }).press('Enter')
  const storage = () => page.evaluate(() => sessionStorage.getItem('foodloop:v1:214'))
  const approval = await storage()
  expect(approval).toContain('approve')

  await page.getByRole('link', { name: 'Volunteer', exact: true }).press('Enter')
  await expect(page).toHaveTitle('Volunteer workspace · FoodLoop')
  await expect(page.getByRole('heading', { name: 'Tonight’s handover' })).toBeFocused()
  await page.goBack()
  await expect(page).toHaveTitle('Recipient workspace · FoodLoop')
  expect(await storage()).toBe(approval)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)

  await page.getByRole('button', { name: 'Reset demo' }).press('Enter')
  await expect(page.getByRole('main', { name: 'Recipient workspace' })).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Kitchen review' })).toBeVisible()
  await expect.poll(storage).toBe('[]')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})
