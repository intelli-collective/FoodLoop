import { test, expect, type Page } from '@playwright/test'

async function assertFitsViewport(page: Page, width: number) {
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(scrollWidth).toBeLessThanOrEqual(width)
}

test('live donor boards (D3, D3c, D3t, D4, D6) fit 320, 360, 390px, 200% text, and keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/recipient')
  await page.getByRole('button', { name: /Take 20/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Donor' }).click()

  // D3 Release at 320, 360, 390px
  await expect(page.getByRole('heading', { name: 'Release 50 items' })).toBeVisible()
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await assertFitsViewport(page, width)
  }
  await page.screenshot({ path: 'test-results/donor-boards/D3-Release.png', fullPage: true })

  // 200% text check on D3
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await assertFitsViewport(page, 390)
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })

  // Keyboard navigation: Pause -> D3c -> Resume -> D3
  await page.getByRole('button', { name: 'Pause release' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Release paused by Nuwan' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/donor-boards/D3c-Paused.png', fullPage: true })

  await page.getByRole('button', { name: 'Resume release' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Release 50 items' })).toBeVisible()

  // Release -> D3t
  await page.getByRole('button', { name: 'Release 50 items to Sanduni' }).click()
  await expect(page.getByRole('heading', { name: 'Released. Sanduni is on her way.' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/donor-boards/D3t-Released.png', fullPage: true })

  // Pickup -> Partial receipt -> D4 Impact & D6 Record
  await page.getByRole('navigation').getByRole('link', { name: 'Volunteer' }).click()
  await page.getByRole('button', { name: /scan · bag 1/ }).click()
  await page.getByRole('button', { name: /scan · bag 2/ }).click()
  await page.getByRole('button', { name: /Confirm pickup/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Recipient' }).click()
  await page.getByRole('button', { name: /One roll missing/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Donor' }).click()

  await expect(page.getByText(/44 meal equivalents/)).toBeVisible()
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await assertFitsViewport(page, width)
  }
  await page.screenshot({ path: 'test-results/donor-boards/D4-Impact.png', fullPage: true })

  // 200% text check on D4
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await assertFitsViewport(page, 390)
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })

  // Switch to D6 Handover record
  await page.getByRole('button', { name: 'View handover record' }).click()
  await expect(page.getByRole('heading', { name: '49 items received' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/donor-boards/D6-Record.png', fullPage: true })
})
