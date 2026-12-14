import { expect, test } from '@playwright/test'
import { boards, open, stored } from './states'

for (const [name, [steps, path]] of Object.entries(boards)) {
  test(`${name} fits a narrow phone and 200% text without changing the batch`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    await open(page, steps, path)
    await expect(page.locator('#screen-title')).toBeVisible()
    const before = await stored(page)
    const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    for (const width of [390, 360, 320]) {
      await page.setViewportSize({ width, height: 700 })
      expect(await overflow(), `${width}px`).toBeLessThanOrEqual(0)
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    expect(await overflow(), '320px at 200% text').toBeLessThanOrEqual(0)
    expect(await stored(page)).toBe(before)
    expect(errors).toEqual([])
  })
}
