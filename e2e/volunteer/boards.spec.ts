import { expect, test, type Page } from '@playwright/test'

async function assertFitsViewport(page: Page, width: number) {
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(scrollWidth).toBeLessThanOrEqual(width)
}

test('volunteer boards (V1, V1b, V2, V2b, V2c, V2r, V3, V4, V4b, V4c, V4h, V5, V5b, V6, V7, V8) fit 320, 360, 390px, 200% text, and keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/volunteer')

  // V1 Offer at 320, 360, 390px + 200% text
  await expect(page.getByText('V1 · New run')).toBeVisible()
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await assertFitsViewport(page, width)
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await assertFitsViewport(page, 390)
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })
  await page.screenshot({ path: 'test-results/volunteer-boards/V1-Offer.png', fullPage: true })

  // V1b Updates
  await page.getByRole('tab', { name: 'Updates' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('V1b · Updates')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V1b-Updates.png', fullPage: true })
  await page.getByRole('tab', { name: /Route/ }).click()

  // V2 Wait (hold persists across reload)
  await page.getByRole('button', { name: 'Hold this run' }).click()
  await expect(page.getByText('V2 · Held')).toBeVisible()
  await page.reload()
  await expect(page.getByText('V2 · Held')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V2-Wait.png', fullPage: true })

  // V6 Crew, V7 NoRewards, V5b Rules, V8 Profile via keyboard nav
  await page.getByRole('button', { name: 'Crew' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('V6 · Silver crew')).toBeVisible()
  await expect(page.getByText('5/8 runs')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V6-Crew.png', fullPage: true })

  await page.getByRole('button', { name: 'Rewards' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('V7 · No credit yet')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V7-NoRewards.png', fullPage: true })

  await page.getByRole('button', { name: 'How points and badges work' }).click()
  await expect(page.getByText('V5b · Rules')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V5b-Points.png', fullPage: true })
  await page.getByRole('button', { name: 'Back' }).click()

  await page.getByRole('button', { name: 'Profile' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('V8 · Verified by Crew UoM')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V8-Profile.png', fullPage: true })
  await page.getByRole('button', { name: 'Runs' }).click()

  // V2r WaitRelease and V2b Offline
  await page.getByRole('navigation').getByRole('link', { name: 'Recipient' }).click()
  await page.getByRole('button', { name: /Take 20/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Volunteer' }).click()
  await expect(page.getByText('V2r · Wait release')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V2r-WaitRelease.png', fullPage: true })

  await page.getByText('Simulate a transport change').click()
  await page.getByRole('button', { name: 'Simulate going offline' }).click()
  await expect(page.getByText('Volunteer connection is offline.')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V2b-Offline-Shell.png', fullPage: true })
  await page.getByRole('button', { name: 'Retry connection' }).click()

  // V3 Go, V4h Bag help, V4 Scan, V4b Scanned, V4c Carrying
  await page.getByRole('navigation').getByRole('link', { name: 'Donor' }).click()
  await page.getByRole('button', { name: /Release 50/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Volunteer' }).click()

  await expect(page.getByText('V3/V4 · 0 of 2 scanned')).toBeVisible()
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await assertFitsViewport(page, width)
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await assertFitsViewport(page, 390)
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })
  await page.screenshot({ path: 'test-results/volunteer-boards/V3-Go.png', fullPage: true })

  await page.getByRole('button', { name: 'Problem with a bag or label?' }).click()
  await expect(page.getByText('V4h · Bag help')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V4h-Help.png', fullPage: true })
  await page.getByRole('button', { name: 'Back to scanning' }).click()

  await page.getByRole('button', { name: /scan · bag 1/ }).click()
  await expect(page.getByText('V3/V4 · 1 of 2 scanned')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V4-Scan.png', fullPage: true })

  await page.getByRole('button', { name: /scan · bag 2/ }).click()
  await expect(page.getByText('V4b · 2 of 2 scanned')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V4b-Scanned.png', fullPage: true })

  await page.getByRole('button', { name: 'Confirm pickup' }).click()
  await expect(page.getByText('V4c · Carrying')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V4c-Carrying.png', fullPage: true })

  // V5 Reward (6/8) & V6 Crew (6/8)
  await page.getByRole('navigation').getByRole('link', { name: 'Recipient' }).click()
  await page.getByRole('button', { name: /Accept all 50/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Volunteer' }).click()
  await expect(page.getByText('V5 · +1 run credit')).toBeVisible()
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await assertFitsViewport(page, width)
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await assertFitsViewport(page, 390)
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })
  await page.screenshot({ path: 'test-results/volunteer-boards/V5-Reward.png', fullPage: true })

  await page.getByRole('button', { name: 'Crew' }).click()
  await expect(page.getByText('6/8 runs')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V6-Crew-6of8.png', fullPage: true })

  // V2c Cancelled
  await page.evaluate(() => sessionStorage.clear())
  await page.goto('/#/recipient')
  await page.reload()
  await page.getByRole('button', { name: 'Decline tonight' }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Volunteer' }).click()
  await expect(page.getByText('V2c · Cancelled')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/volunteer-boards/V2c-Cancelled.png', fullPage: true })
})
