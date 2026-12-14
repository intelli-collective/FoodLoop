import { expect, test } from '@playwright/test'
import { open, ready, stored } from './states'

test('allergens the donor marks reach the kitchen and the volunteer', async ({ page }) => {
  await page.goto('/#/donor')
  await page.getByRole('link', { name: /Safety check/ }).click()
  const contains = page.getByRole('group', { name: /^Contains/ })
  const may = page.getByRole('group', { name: /^May contain/ })
  await expect(contains.getByRole('button', { name: 'Milk (dairy)' })).toHaveAttribute('aria-pressed', 'true')
  await contains.getByRole('button', { name: 'Tree nuts' }).click()
  await expect(may.getByRole('button', { name: 'Tree nuts' })).toHaveAttribute('aria-pressed', 'false')
  await contains.getByRole('button', { name: 'Eggs' }).click()
  await page.getByRole('button', { name: 'Save and mark rolls' }).click()
  await contains.getByRole('button', { name: 'Fish' }).click()
  await page.getByRole('button', { name: 'Save safety check' }).click()
  await expect(page.getByText('Contains wheat, milk, tree nuts, sesame, fish')).toBeVisible()
  await page.getByRole('button', { name: 'Send estimate' }).click()
  await page.goto('/#/recipient')
  await expect(page.getByText('Contains wheat, milk, tree nuts', { exact: true })).toBeVisible()
  await expect(page.getByText('Not vegetarian')).toBeVisible()
  await page.getByRole('button', { name: 'Reserve up to 55' }).click()
  await page.getByRole('button', { name: /Confirm plan/ }).click()
  await page.goto('/#/volunteer')
  await page.reload()
  await expect(page.getByText('Contains wheat, milk, tree nuts, sesame, fish')).toBeVisible()
})

test('Reset asks first, then starts the night again', async ({ page }) => {
  await open(page, ready, '/recipient')
  const saved = await stored(page)
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await page.getByRole('button', { name: 'Cancel' }).click()
  expect(await stored(page)).toBe(saved)
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await page.getByRole('button', { name: 'Yes, reset' }).click()
  await expect(page.getByRole('button', { name: 'Send estimate' })).toBeVisible()
  await expect(page.getByText('Guided demo · Donor')).toBeVisible()
})

test('the free testing bar fits a small phone with large text, and Reset stays in free testing', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  await page.getByRole('link', { name: 'Try it yourself' }).click()
  await page.getByRole('link', { name: /^Donor/ }).click()
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  const fits = async (name: string) => {
    const button = page.getByRole('button', { name, exact: true })
    await expect(button).toBeInViewport({ ratio: 1 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  }
  await fits('Exit')
  await fits('Reset')
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await fits('Cancel')
  await fits('Yes, reset')
  await page.getByRole('button', { name: 'Yes, reset' }).click()
  await expect(page.getByRole('link', { name: 'Recipient', exact: true })).toBeVisible()
})

for (const [state, steps, text] of [
  ['the count was approved', ready, 'Release 50 items to Sanduni'],
  ['the release is paused', [...ready, ['donor', { type: 'pause' }]] as typeof ready, 'Resume'],
] as const) {
  test(`an old safety link shows the current step once ${state}`, async ({ page }) => {
    await open(page, [...steps], '/donor/safety-pastries')
    await expect(page.getByRole('button', { name: new RegExp(text) })).toBeVisible()
    await expect(page.getByRole('button', { name: /Save/ })).toHaveCount(0)
  })
}

for (const [link, title, submit] of [['Log in', 'Welcome back', 'Log in'], ['Sign up', 'Join FoodLoop', 'Create account']] as const) {
  test(`${link} is a preview that leads to the test users and keeps nothing typed`, async ({ page }) => {
    const requests: string[] = []
    await page.goto('/')
    await page.getByRole('link', { name: link, exact: true }).click()
    await expect(page.getByRole('heading', { name: title })).toBeVisible()
    await page.setViewportSize({ width: 320, height: 568 })
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    page.on('request', r => { if (r.method() !== 'GET') requests.push(r.url()) })
    await page.getByLabel('Email').fill('sample@example.com')
    await page.getByLabel('Password').fill('sample-password')
    await page.getByRole('button', { name: submit }).click()
    await expect(page.getByRole('heading', { name: 'Choose a test user' })).toBeVisible()
    const kept = await page.evaluate(() => JSON.stringify([{ ...sessionStorage }, { ...localStorage }, document.cookie, location.href]))
    expect(kept).not.toContain('sample')
    expect(requests).toEqual([])
  })
}

test('donor Home has no Details page and still offers the no-surplus exit', async ({ page }) => {
  await page.goto('/#/donor/forecast')
  await expect(page.getByRole('button', { name: 'Send estimate' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Details' })).toHaveCount(0)
  await page.getByRole('link', { name: 'No surplus tonight' }).click()
  await expect(page).toHaveURL(/no-surplus/)
})
