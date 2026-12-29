import { test, expect } from '@playwright/test'

test.describe('Portfolio Website', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should load homepage successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Himanshu Salunke/)
    await expect(page.locator('h1')).toContainText('Himanshu')
  })

  test('should load each main page', async ({ page }) => {
    const pages = [
      ['/about', 'Himanshu'],
      ['/work', 'WORK'],
      ['/articles', 'Articles'],
      ['/services', 'AI & Data Science'],
      ['/developer', 'Tech'],
      ['/contact', "Let's Build the"],
    ]
    for (const [path, heading] of pages) {
      await page.goto(path)
      await expect(page.locator('h1')).toContainText(heading)
    }
  })

  test('should toggle theme mode', async ({ page }) => {
    const html = page.locator('html')
    await expect(html).not.toHaveClass(/dark/)

    await page.getByRole('button', { name: 'Switch to dark mode' }).click()
    await expect(html).toHaveClass(/dark/)

    await page.getByRole('button', { name: 'Switch to light mode' }).click()
    await expect(html).not.toHaveClass(/dark/)
  })

  test('should search real projects and articles', async ({ page }) => {
    await page.getByRole('button', { name: 'Open search' }).first().click()
    const search = page.getByPlaceholder('Search projects, articles, pages...')

    await search.fill('IntelliStock')
    await page.getByRole('button', { name: /IntelliStock Pro/ }).click()
    await expect(page).toHaveURL(/\/work\/intellistock-pro-ai-stock-prediction$/)
    await expect(page.locator('h1')).toContainText('IntelliStock Pro')
  })

  test('should submit contact form', async ({ page }) => {
    // Mocked so test runs never send real messages
    await page.route('**/api/submit-form', (route) => route.fulfill({ json: { success: true } }))
    await page.goto('/contact')
    await fillContactForm(page)

    await expect(page.getByRole('heading', { name: 'Message Sent!' })).toBeVisible()
  })

  test('should keep the message when delivery fails', async ({ page }) => {
    await page.route('**/api/submit-form', (route) =>
      route.fulfill({ status: 502, json: { error: 'Your message could not be delivered.' } })
    )
    await page.goto('/contact')
    await fillContactForm(page)

    await expect(page.getByText('Your message could not be delivered.')).toBeVisible()
    await expect(page.locator('textarea[name="message"]')).toHaveValue('This is a test message')
  })

  test('should display project cards', async ({ page }) => {
    await page.goto('/work')
    await expect(page.locator('#main-content a[href^="/work/"]').first()).toBeVisible()
  })

  test('should leave the work page after filtering projects', async ({ page }) => {
    await page.goto('/work')
    await page.getByRole('button', { name: 'Computer Vision' }).click()
    await expect(page.locator('#main-content a[href^="/work/"]')).toHaveCount(2)

    await page.locator('header a[href="/contact"]').first().click()
    await expect(page.locator('h1')).toContainText("Let's Build the")
  })

  test('should show scroll progress', async ({ page }) => {
    // The app resets scroll shortly after load, so retry until the scroll sticks
    await expect(async () => {
      await page.evaluate(() => window.scrollTo(0, 500))
      await expect(page.getByRole('progressbar', { name: 'Page scroll progress' })).toHaveCSS(
        'opacity',
        '1',
        { timeout: 1000 }
      )
    }).toPass()
  })

  test('should activate easter egg with Konami code', async ({ page }) => {
    const keys = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'KeyB', 'KeyA',
    ]
    await expect(page.locator('h1')).toBeVisible()
    for (const key of keys) await page.keyboard.press(key)

    await expect(page.getByText('Konami Code Activated')).toBeVisible()
  })

  test('should open the mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.getByRole('button', { name: 'Open menu' }).click()

    const drawer = page.getByRole('dialog', { name: 'Site navigation' })
    await expect(drawer.getByRole('link', { name: 'About' })).toBeVisible()
  })

  test('should have proper accessibility features', async ({ page }) => {
    await expect(page.locator('a[href="#main-content"]')).toBeAttached()
    await expect(page.locator('h1')).toHaveCount(1)

    for (const image of await page.locator('img').all()) {
      expect(await image.getAttribute('alt')).toBeTruthy()
    }
  })
})

async function fillContactForm(page: import('@playwright/test').Page) {
  await page.fill('input[name="name"]', 'Test User')
  await page.fill('input[name="email"]', 'test@example.com')
  await page.fill('input[name="subject"]', 'Test Subject')
  await page.fill('textarea[name="message"]', 'This is a test message')
  await page.getByRole('button', { name: 'Send Message' }).click()
}
