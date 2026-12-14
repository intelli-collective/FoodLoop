import { expect, test, type Page } from '@playwright/test'
import { carrying, open, ready, stored } from './states'

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

const tap = (page: Page, name: string | RegExp) => page.getByRole('button', { name }).tap()
const follow = (page: Page, name: string | RegExp) => page.getByRole('link', { name }).tap()
const heading = (page: Page, name: string | RegExp) => expect(page.getByRole('heading', { name })).toBeVisible()

test('one donation passes through all three roles, from estimate to a partial receipt', async ({ page }) => {
  await page.goto('/')
  await follow(page, 'Get started')
  await follow(page, /^Donor/)
  await tap(page, 'Send estimate')
  await follow(page, /Switch to Mrs Kamala/)
  await tap(page, 'Reserve up to 55')
  await tap(page, /Confirm plan/)
  await follow(page, /Volunteer holds the run/)
  await tap(page, 'Hold this run')
  await follow(page, /Donor counts the food/)
  await tap(page, 'Start the final count')
  await tap(page, 'Review declarations')
  await tap(page, 'Review rolls')
  await tap(page, 'Save both declarations')
  await tap(page, 'Send final count for review')
  await follow(page, /Switch to Mrs Kamala/)
  await tap(page, /Take 20 rolls/)
  await tap(page, 'Accept 50 items')
  await follow(page, /Nuwan reviews and releases/)
  await tap(page, 'Release 50 items to Sanduni')
  await follow(page, /Switch to Sanduni/)
  await tap(page, /at the hotel/)
  await tap(page, /Scan bag 1/)
  await expect(page.getByRole('button', { name: /Confirm pickup/ })).toHaveCount(0)
  await tap(page, /Scan bag 2/)
  await tap(page, 'Confirm pickup of 2 bags')
  await follow(page, /Recipient sees it coming/)
  await tap(page, /Sanduni arrives/)
  await tap(page, 'Count is different')
  await tap(page, /Record 49 received/)
  await heading(page, '49 received · 1 roll unresolved')
  await follow(page, 'Done')
  await heading(page, '+1 run credit')
  await follow(page, /Donor sees the record/)
  await heading(page, '49 items received')
  await follow(page, /handover’s impact/)
  await expect(page.getByText(/≈ 44/)).toBeVisible()
  await page.reload()
  await expect(page.getByText('1 unresolved')).toBeVisible()
})

test('role switches, Back and reload only read the batch', async ({ page }) => {
  await open(page, ready, '/donor')
  const saved = await stored(page)
  for (const role of ['recipient', 'volunteer', 'donor']) {
    await page.goto('/#/' + role)
    await expect(page.locator('#screen-title')).toBeVisible()
  }
  await page.goBack()
  await page.goBack()
  await page.reload()
  expect(await stored(page)).toBe(saved)
})

test('a volunteer cannot leave or scan before release', async ({ page }) => {
  await open(page, ready, '/volunteer')
  await heading(page, 'Load changed. Still wait.')
  await expect(page.getByRole('button', { name: /Scan bag|Confirm pickup/ })).toHaveCount(0)
})

test('pause stops everyone and resume never releases', async ({ page }) => {
  await open(page, ready, '/donor')
  await tap(page, 'Pause release')
  await heading(page, 'Release paused by Nuwan')
  await page.goto('/#/volunteer')
  await heading(page, 'Batch paused by Nuwan. Stay put.')
  await page.goto('/#/donor')
  await tap(page, 'Resume release')
  await heading(page, 'Release 50 items')
})

for (const { choice, result } of [
  { choice: /Accept all 50/, result: '50 received · service pending' },
  { choice: /Problem or refuse/, result: 'Incident #214-1 · 30 accepted, 20 disputed' },
]) {
  test(`${result} survives a role switch and reload`, async ({ page }) => {
    await open(page, carrying, '/recipient/receive')
    await tap(page, choice)
    if (result.startsWith('Incident')) await tap(page, /Bag 2 seal is open/)
    await heading(page, result)
    await page.goto('/#/volunteer')
    await page.reload()
    await expect(page.getByText('6 of 8 runs this month')).toBeVisible()
    await page.goto('/#/recipient')
    await heading(page, result)
  })
}

test('a refused delivery stays with the volunteer after reload', async ({ page }) => {
  await open(page, carrying, '/recipient/problem')
  await tap(page, /Refuse the whole delivery/)
  await heading(page, 'Delivery refused · 0 accepted')
  await page.goto('/#/volunteer')
  await page.reload()
  await heading(page, 'The kitchen refused the delivery.')
})

test('a declined offer ends dispatch', async ({ page }) => {
  await page.goto('/#/donor')
  await tap(page, 'Send estimate')
  await follow(page, /Switch to Mrs Kamala/)
  await tap(page, 'Not tonight')
  await page.goto('/#/volunteer')
  await heading(page, 'Do not depart.')
})

test('a failed backup collection is not donated and earns no credit', async ({ page }) => {
  await page.goto('/#/guide')
  await tap(page, /Backup collection fails/)
  await tap(page, /Confirm · we’ll collect by 7:30 am/)
  await tap(page, 'Collection failed')
  await heading(page, 'Not donated · retained by the hotel')
  await page.reload()
  await heading(page, 'Not donated · retained by the hotel')
  await page.goto('/#/volunteer/rewards')
  await expect(page.getByText(/5 of 8 runs/)).toBeVisible()
})

test('a missing allergen record blocks the count after reload', async ({ page }) => {
  await page.goto('/#/guide')
  await tap(page, /Missing allergen record/)
  await heading(page, 'Required record missing')
  await page.reload()
  await heading(page, 'Required record missing')
  await expect(page.getByRole('button', { name: /Send final count/ })).toHaveCount(0)
})

test('an offline volunteer is told to stay until the connection returns', async ({ page }) => {
  await page.goto('/#/guide')
  await tap(page, /Poor connection/)
  await heading(page, 'No connection. Don’t leave.')
  await tap(page, 'Try again')
  await heading(page, 'Held. Don’t leave yet.')
})

test('a volunteer who passes leads the donor to the volunteer search', async ({ page }) => {
  await page.goto('/#/donor')
  await tap(page, 'Send estimate')
  await follow(page, /Switch to Mrs Kamala/)
  await tap(page, 'Reserve up to 55')
  await tap(page, /Confirm plan/)
  await follow(page, /Volunteer holds the run/)
  await tap(page, 'Not this time')
  await follow(page, /See what the hotel does next/)
  await heading(page, 'No one has said yes yet')
  await tap(page, /Let both offers expire/)
  await heading(page, 'No volunteer. The recipient’s backup applies.')
  await follow(page, 'Back to tonight')
  await follow(page, /Switch to Sanduni/)
  await expect(page.getByRole('button', { name: 'Show the run again' })).toHaveCount(0)
})

test('Back from a half-finished scan returns to directions and keeps the scan', async ({ page }) => {
  await open(page, carrying.slice(0, -2), '/volunteer')
  const saved = await stored(page)
  await follow(page, 'Back')
  await expect(page.getByText('Turn right onto Galle Road')).toBeVisible()
  await tap(page, /at the hotel/)
  await heading(page, '1 of 2 scanned')
  expect(await stored(page)).toBe(saved)
})
