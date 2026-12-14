import { expect, test, type Page } from '@playwright/test'

async function assertFitsViewport(page: Page, width: number) {
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(scrollWidth).toBeLessThanOrEqual(width)
}

test('recipient boards (R0, R2, R2a, R2b, R2t, R2w, R2x, R3, R3c, R3d, R3m, R3n, R3t, R3z, R4, R5, R5s, R6, R7) fit 320, 360, 390px, 200% text, and keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/recipient')

  // R2 Capacity review at 320, 360, 390px + 200% text
  await expect(page.getByText('R2 · Capacity check')).toBeVisible()
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await assertFitsViewport(page, width)
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await assertFitsViewport(page, 390)
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })
  await page.screenshot({ path: 'test-results/recipient-boards/R2-TakeLess.png', fullPage: true })

  // Keyboard navigation to R6 (Empty deliveries) and R7 (Profile) + R4 (SMS preview)
  await page.getByRole('button', { name: 'Deliveries' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'No deliveries yet' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R6-NoDeliveries.png', fullPage: true })

  await page.getByRole('button', { name: 'Profile' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('R7 · Verified recipient')).toBeVisible()
  await expect(page.getByText(/provisional 25-roll capacity/)).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R7-Profile.png', fullPage: true })

  await page.getByRole('button', { name: /SMS mode/ }).click()
  await expect(page.getByRole('heading', { name: 'Same decisions by text' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R4-SMS.png', fullPage: true })
  await page.getByRole('button', { name: 'Back to profile' }).click()
  await page.getByRole('button', { name: 'Offers' }).click()

  // R2a Reduced approval (50) and R2t Incoming load
  await page.getByRole('button', { name: /Take 20/ }).click()
  await expect(page.getByRole('heading', { name: 'Approved 50 items for tonight' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R2a-Take50.png', fullPage: true })

  await page.getByRole('button', { name: 'Incoming load' }).click()
  await expect(page.getByRole('heading', { name: 'Your 50 items are reserved' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R2t-Incoming.png', fullPage: true })

  // R2b, R2w, R2x backup collection states
  await page.getByText('Simulate a transport change').click()
  await page.getByRole('button', { name: 'Close delivery window' }).click()
  await expect(page.getByText('R2b · Backup plan')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R2b-Collect.png', fullPage: true })

  await page.getByRole('button', { name: /Confirm · we'll collect by 7:30 am/ }).click()
  await expect(page.getByText('R2w · Awaiting collection')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R2w-Awaiting.png', fullPage: true })

  await page.getByRole('button', { name: /We can't collect after all/ }).click()
  await expect(page.getByText('R2x · Not donated')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R2x-NotDonated.png', fullPage: true })

  // Fresh flow -> carrying -> R3, R3m, R3n, R3t, R5, R5s
  await page.evaluate(() => sessionStorage.clear())
  await page.reload()
  await page.getByRole('button', { name: /Take 20/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Donor' }).click()
  await page.getByRole('button', { name: /Release 50/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Volunteer' }).click()
  await page.getByRole('button', { name: /scan · bag 1/ }).click()
  await page.getByRole('button', { name: /scan · bag 2/ }).click()
  await page.getByRole('button', { name: /Confirm pickup/ }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Recipient' }).click()

  await expect(page.getByText('R3 · Receive')).toBeVisible()
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await assertFitsViewport(page, width)
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await assertFitsViewport(page, 390)
  await page.evaluate(() => { document.documentElement.style.fontSize = '' })
  await page.screenshot({ path: 'test-results/recipient-boards/R3-Receive.png', fullPage: true })

  await page.getByRole('button', { name: 'Count is different' }).click()
  await expect(page.getByText('R3m · Mismatch')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R3m-Mismatch.png', fullPage: true })

  await page.getByRole('button', { name: /Record 49 received/ }).click()
  await expect(page.getByText('R3n · Partial receipt')).toBeVisible()
  await expect(page.getByText('R5 · Guest notice (sample)')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R3n-Partial.png', fullPage: true })

  await page.getByRole('button', { name: /Thank you, received safely/ }).click()
  await page.getByRole('button', { name: 'Print only' }).click()
  await expect(page.getByText('R5s · Notice ready (simulated)')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R3t-R5s-PostReceipt.png', fullPage: true })

  // R3c and R3d (damaged bag)
  await page.evaluate(() => {
    sessionStorage.setItem('foodloop:v1:214', JSON.stringify([
      { actor: 'recipient', revision: 1, command: { type: 'approve', rolls: 20 } },
      { actor: 'donor', revision: 2, command: { type: 'release' } },
      { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-1' } },
      { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-2' } },
      { actor: 'volunteer', revision: 2, command: { type: 'pickup' } },
    ]))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Problem or refuse' }).click()
  await expect(page.getByText('R3c · Problem or refuse')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R3c-Problem.png', fullPage: true })

  await page.getByRole('button', { name: /Bag 2 seal is open/ }).click()
  await expect(page.getByText('R3d · Incident receipt')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R3d-Incident.png', fullPage: true })

  // R3z (refused delivery)
  await page.evaluate(() => {
    sessionStorage.setItem('foodloop:v1:214', JSON.stringify([
      { actor: 'recipient', revision: 1, command: { type: 'approve', rolls: 20 } },
      { actor: 'donor', revision: 2, command: { type: 'release' } },
      { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-1' } },
      { actor: 'volunteer', revision: 2, command: { type: 'scan', id: '214-2' } },
      { actor: 'volunteer', revision: 2, command: { type: 'pickup' } },
    ]))
  })
  await page.reload()
  await page.getByRole('button', { name: 'Refuse this delivery' }).click()
  await expect(page.getByRole('heading', { name: 'Delivery refused' })).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R3z-Refused.png', fullPage: true })

  // R0 (declined)
  await page.evaluate(() => sessionStorage.clear())
  await page.reload()
  await page.getByRole('button', { name: 'Decline tonight' }).click()
  await expect(page.getByText('Offer closed')).toBeVisible()
  await assertFitsViewport(page, 390)
  await page.screenshot({ path: 'test-results/recipient-boards/R0-Declined.png', fullPage: true })
})
