// Run with Playwright installed as an optional development dependency.
const assert = require('node:assert/strict')
const { join } = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')
const demo = pathToFileURL(join(__dirname, '../skills/art-admin/assets/workspace.html')).href
async function check(browser, width, height, locale) {
  const page = await browser.newPage({
    viewport: { width, height },
    locale,
    colorScheme: 'light',
    reducedMotion: width < 800 ? 'reduce' : 'no-preference'
  })
  const failures = []
  page.on('pageerror', (error) => failures.push(error.message))
  page.on('request', (request) => {
    if (!request.url().startsWith('file:')) failures.push(request.url())
  })
  const target = (selector) => page.locator(selector)
  const noOverflow = async () =>
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  const shot = async (name) => {
    if (process.env.ART_ADMIN_SHOTS)
      await page.screenshot({
        path: join(process.env.ART_ADMIN_SHOTS, name + '-' + width + '.png'),
        animations: 'disabled',
        fullPage: true
      })
  }
  page.setDefaultTimeout(5500)
  try {
    await page.goto(demo)
    assert.match(
      await target('header').evaluate((e) => getComputedStyle(e).backdropFilter),
      /blur\(16px\)/
    )
    assert.equal(await target('article').count(), 6)
    await noOverflow()
    await shot('overview')
    await target('#status').selectOption('off')
    assert.equal(await target('article').count(), 1)
    await target('#search').fill('WMS')
    assert.ok(await target('.empty').isVisible())
    await target('#reset').click()
    await target('#search').fill('wms')
    await target('[data-view=rows]').click()
    assert.equal(await target('tbody tr').count(), 1)
    await noOverflow()
    const opener = target('button[data-id=WMS]')
    await opener.press('Enter')
    await target('dialog').waitFor()
    await shot('drawer')
    await page.keyboard.press('Escape')
    assert.ok(await opener.evaluate((el) => document.activeElement === el))
    await opener.click()
    await target('#desc').fill('   ')
    await target('button[type=submit]').click()
    assert.equal(await target('#desc').getAttribute('aria-invalid'), 'true')
    const entered = '<span>Warehouse & receiving</span>'
    await target('#desc').fill(entered)
    await target('button[type=submit]').click()
    assert.ok(await opener.evaluate((el) => document.activeElement === el))
    assert.equal(await target('#search').inputValue(), 'wms')
    assert.equal(await target('tbody tr td:nth-child(2)').textContent(), entered)
    await target('#reset').click()
    await target('#theme').click()
    await target('#lang').click()
    assert.equal(await target('html').getAttribute('lang'), locale === 'en-US' ? 'zh-CN' : 'en')
    assert.equal(await target('html').getAttribute('data-theme'), 'dark')
    await noOverflow()
    await shot('table')
    await page.emulateMedia({ forcedColors: 'active' })
    assert.equal(await target('header').evaluate((e) => getComputedStyle(e).backdropFilter), 'none')
    assert.equal(
      await target('[aria-pressed=true]').evaluate((e) => getComputedStyle(e).outlineWidth),
      '2px'
    )
    await page.reload()
    assert.ok(!(await target('main').innerText()).includes(entered))
    assert.deepEqual(failures, [])
    console.log('PASS', width, height, locale)
  } finally {
    await page.close()
  }
}
;(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined })
  try {
    for (const args of [
      [1440, 900, 'zh-CN'],
      [1280, 720, 'en-US'],
      [768, 960, 'en-US'],
      [390, 844, 'zh-CN'],
      [320, 568, 'en-US']
    ])
      await check(browser, ...args)
  } finally {
    await browser.close()
  }
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
