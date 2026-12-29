import { expect, test } from '@playwright/test'

// The smoke spec: what a visitor to the site sees and does, and nothing about
// how the site is built. It names pages by their headings and links by their
// words, so it reads the same site whether Nuxt 2 or a later Nuxt renders it.
// A port of the site to another Druxt line is done when this file, unchanged,
// passes on it.
//
// A paragraph the site has no wrapper for is not an error: it shows its bare
// fields, and the build stays green. So each test asks for what only a
// rendered component has: its button, its link or its place on the page.

// One width for every run: the menu is a row at this width.
test.use({ viewport: { width: 1280, height: 900 } })

let errors

test.beforeEach(async ({ page }) => {
  errors = []
  page.on('pageerror', (error) => errors.push(String(error)))
})

// A page that throws still paints what the server sent, and then does nothing.
test.afterEach(() => {
  expect(errors).toEqual([])
})

/** The site's own menu, among the page's other navigation. */
const menu = (page) => page.getByRole('navigation', { name: 'Main' })

/** The page itself, without the header and footer around it. */
const content = (page) => page.getByRole('main')

/** A heading on the page, by its words. */
const heading = (page, name, level = 1) =>
  content(page).getByRole('heading', { level, name, exact: true })

// The port answers with the loading page, then with Nuxt's build progress, long
// before it answers with the site.
test.beforeAll('the site is up', async ({ request }) => {
  test.setTimeout(300000)
  await expect
    .poll(async () => (await request.get('/')).text(), { timeout: 290000 })
    .toMatch(/<title[^>]*>Localgov Drupal Demo \| LocalGov Drupal/)
})

// What the Druxt examples share: the bar over the site, the notes in its pages,
// the code behind each part, and "Try it".
test.describe('smoke: the example tools', () => {
  const bar = (page) => page.getByRole('navigation', { name: 'About this example' })
  const panel = (page, name) => page.getByRole('complementary', { name, exact: true })
  const note = (page) => panel(page, 'How this page works')

  // The buttons are there before Nuxt is ready to hear them.
  const press = (button, name, value) =>
    expect(async () => {
      if ((await button.getAttribute(name)) !== value) await button.click()
      await expect(button).toHaveAttribute(name, value, { timeout: 500 })
    }).toPass()

  test('one button hides the notes on every page', async ({ page }) => {
    await page.goto('/news')
    await expect(note(page)).toBeVisible()
    await press(bar(page).getByRole('button', { name: 'Notes' }), 'aria-pressed', 'false')
    await expect(note(page)).toBeHidden()
    await page.goto('/events')
    await expect(heading(page, 'Events')).toBeVisible()
    await expect(note(page)).toBeHidden()
  })

  test('a note folds out what Drupal answers', async ({ page }) => {
    await page.goto('/news')
    const raw = note(page).getByRole('button', { name: 'Raw JSON:API' })
    await press(raw, 'aria-expanded', 'true')
    await expect(note(page)).toContainText('/jsonapi/node/localgov_news_article')
    await expect(note(page)).toContainText('200 OK')
    await expect(note(page).getByRole('region', { name: 'The answer, as JSON' })).toContainText(
      '"node--localgov_news_article"'
    )
  })

  test('a note shows its own page again, after another page', async ({ page }) => {
    const raw = note(page).getByRole('button', { name: 'Raw JSON:API' })
    // The page asked for. A page on its way out can take its open note with it,
    // so each try is short.
    const asked = async () => {
      if ((await raw.getAttribute('aria-expanded')) !== 'true') await raw.click({ timeout: 1000 })
      await expect(note(page)).toContainText('200 OK', { timeout: 1000 })
      return (await note(page).innerText()).match(/localgov_services_landing\/[\w-]+/)[0]
    }
    let own
    await page.goto('/adult-health-and-social-care')
    await expect(async () => {
      own = await asked()
    }).toPass({ timeout: 6000 })
    const menu = page.getByRole('navigation', { name: 'Main' })
    await press(menu.getByRole('button', { name: 'Services' }), 'aria-expanded', 'true')
    await menu.getByRole('link', { name: 'Births, deaths, marriages and citizenship' }).click()
    await expect(page).toHaveURL(/births-deaths-marriages-and-citizenship$/)
    await expect(async () => expect(await asked()).not.toBe(own)).toPass({ timeout: 6000 })
    await page.goBack()
    await expect(page).toHaveURL(/adult-health-and-social-care$/)
    await expect(async () => expect(await asked()).toBe(own)).toPass({ timeout: 6000 })
  })

  for (const design of ['civictheme', 'sgds', 'govuk', 'uswds']) {
    test(`the bar does not cover the link to the content: ${design}`, async ({ page }) => {
      await page.goto(`/news?design=${design}`)
      const skip = page.getByRole('link', { name: 'Skip to main content' })
      await skip.focus()
      await expect(async () => {
        const { x, y, width, height } = await skip.boundingBox()
        const top = ([left, down]) => document.elementFromPoint(left, down).textContent.trim()
        expect(await page.evaluate(top, [x + width / 2, y + height / 2])).toBe(
          'Skip to main content'
        )
      }).toPass({ timeout: 3000 })
    })
  }

  test('the components have names, and show the code that drew them', async ({ page }) => {
    await page.goto('/news')
    await press(bar(page).getByRole('button', { name: 'Components' }), 'aria-pressed', 'true')
    const part = page
      .getByRole('navigation', { name: 'Components on this page' })
      .getByRole('button', { name: 'Show the code of DruxtBreadcrumb' })
      .first()
    await part.focus()
    await page.keyboard.press('Enter')
    const code = panel(page, 'DruxtBreadcrumb')
    await expect(code).toContainText('components/druxt/breadcrumb/Default.vue')
    await expect(code).toContainText('<template>')
    await page.keyboard.press('Escape')
    await expect(code).toHaveCount(0)
    await expect(part).toBeFocused()
  })

  test('"Try it" opens a step, and shows its file', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await page.goto('/')
    const steps = panel(page, 'Try it')
    await expect(steps).toBeHidden()
    await press(bar(page).getByRole('button', { name: 'Try it' }), 'aria-expanded', 'true')
    await steps.getByRole('button', { name: 'See what Drupal sends' }).click()
    await expect(steps.getByRole('link', { name: 'Open the services as JSON' })).toBeVisible()
    await steps.getByRole('button', { name: 'Show the code' }).click()
    await expect(panel(page, 'nuxt.config.js')).toContainText('baseUrl: backend')
  })

  test('the name in the bar goes to the other examples', async ({ page }) => {
    await page.goto('/news')
    await bar(page).getByLabel('LocalGov: go to another example').click()
    await expect(bar(page).getByRole('link', { name: /^Umami/ })).toBeVisible()
    await expect(bar(page).getByRole('link', { name: /^Commerce/ })).toBeVisible()
    await expect(bar(page).getByRole('link', { name: 'All examples' })).toBeVisible()
  })

  test('a phone chooses the design in the menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await page.goto('/news')
    const australia = bar(page).getByRole('button', { name: /^Australia/ })
    await expect(async () => {
      if (!(await australia.isVisible())) await bar(page).getByLabel('Menu').click()
      await expect(australia).toBeVisible({ timeout: 500 })
    }).toPass()
    await australia.click()
    await expect(page.getByRole('contentinfo')).toContainText('in the design of CivicTheme')
  })
})

// Each design's design is another set of components over the same Drupal, so
// a visitor sees and does the same in all of them.
for (const [id, design] of [
  ['civictheme', 'CivicTheme'],
  ['sgds', 'SGDS'],
  ['govuk', 'GOV.UK Frontend'],
  ['uswds', 'U.S. Web Design System'],
])
  test.describe(`smoke: ${id}`, () => {
    test.beforeEach(async ({ baseURL, context }) => {
      await context.addCookies([{ name: 'localgov-design', value: id, url: baseURL }])
    })

    test('the design is the one chosen', async ({ page }) => {
      await page.goto('/news')
      await expect(page.getByRole('contentinfo')).toContainText(`in the design of ${design}`)
    })

    test('the front page is the subsite Drupal names as its home', async ({ page }) => {
      await page.goto('/')
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      await expect(heading(page, 'Welcome to the LocalGov Drupal demo site')).toBeVisible()
      await expect(content(page).getByRole('img', { name: 'Cumbria landscape' })).toBeVisible()
      // A list an editor built: a heading with links to services below it.
      await expect(heading(page, 'Births, deaths and marriages', 3)).toBeVisible()
      await expect(
        content(page).getByRole('link', { name: 'Registering a birth (service page)' })
      ).toBeVisible()
    })

    test('the server sends a page with its components in it', async ({ page }) => {
      // The markup as the server sent it: what a crawler and a reader with
      // scripts off both get.
      const response = await page.request.get('/births-deaths-marriages-and-citizenship')
      expect(response.status()).toBe(200)
      const html = await response.text()
      expect(html).toMatch(/<html[^>]*\slang="en"/)
      expect(html).toMatch(/<h1[^>]*>\s*Births, deaths, marriages and citizenship\s*</)
      expect(html).toMatch(/<a[^>]*href="\/order-copy-certificate"[^>]*>\s*Order a copy/)
    })

    test('the server sends a landing page with its contact details', async ({ page }) => {
      const html = await (await page.request.get('/adult-health-and-social-care')).text()
      expect(html).toMatch(/<dt[^>]*>\s*Phone\s*</)
      expect(html).not.toContain('<slot')
    })

    test('the menu opens, and leads to a service', async ({ page }) => {
      await page.goto('/')
      const link = menu(page).getByRole('link', {
        name: 'Births, deaths, marriages and citizenship',
        exact: true,
      })
      await expect(link).toBeHidden()
      // The button is on the page before the site's script has taken it over,
      // and a click before that opens nothing: try until it does.
      await expect(async () => {
        await menu(page).getByRole('button', { name: 'Services', exact: true }).click()
        await expect(link).toBeVisible({ timeout: 1000 })
      }).toPass()
      await link.click()
      await expect(page).toHaveURL(/\/births-deaths-marriages-and-citizenship$/)
      await expect(heading(page, 'Births, deaths, marriages and citizenship')).toBeVisible()
      await expect(heading(page, 'Service updates', 2)).toBeVisible()

      await content(page).getByRole('link', { name: 'Registering a birth', exact: true }).click()
      await expect(page).toHaveURL(/\/registering-birth$/)
      await expect(heading(page, 'Registering a birth')).toBeVisible()
      // The trail to the page, which leads back.
      await content(page)
        .getByRole('navigation', { name: 'Breadcrumb' })
        .getByRole('link', { name: 'Births, deaths, marriages and citizenship' })
        .click()
      await expect(page).toHaveURL(/\/births-deaths-marriages-and-citizenship$/)
    })

    test('the news leads to an article', async ({ page }) => {
      await page.goto('/')
      await menu(page).getByRole('link', { name: 'News', exact: true }).click()
      await expect(page).toHaveTitle(/^News \| LocalGov Drupal/)
      await expect(content(page).getByText('10 September 2021').first()).toBeVisible()
      await content(page).getByRole('link', { name: 'Town hall to host wedding services' }).click()
      await expect(page).toHaveURL(/\/news\/2021\/town-hall-host-wedding-services$/)
      await expect(heading(page, 'Town hall to host wedding services')).toBeVisible()
    })

    test('the events have their dates, and one opens', async ({ page }) => {
      await page.goto('/events')
      await expect(content(page).getByText('31 December 2021 to 1 January 2022')).toBeVisible()
      // A title is a heading, right below the page's own.
      await expect(heading(page, 'Hogmanay 2021', 2)).toBeVisible()
      // A year leaves out the events of the others.
      await content(page).getByRole('link', { name: '2021', exact: true }).click()
      await expect(page).toHaveURL(/year=2021/)
      await expect(content(page).getByRole('link', { name: "St Patrick's Festival" })).toHaveCount(
        0
      )
      await content(page).getByRole('link', { name: 'Hogmanay 2021' }).click()
      await expect(heading(page, 'Hogmanay 2021')).toBeVisible()
    })

    test('a directory narrows to what a filter asks for', async ({ page }) => {
      await page.goto('/national-parks-uk')
      await expect(heading(page, 'National Parks in the UK')).toBeVisible()
      const forest = content(page).getByRole('link', { name: 'New Forest', exact: true })
      await expect(forest).toBeVisible()
      await content(page).getByRole('link', { name: 'Wales', exact: true }).click()
      await expect(forest).toHaveCount(0)
      await expect(
        content(page).getByRole('link', { name: 'Snowdonia', exact: true })
      ).toBeVisible()
    })

    test('a guide goes to its next page', async ({ page }) => {
      await page.goto('/order-copy-certificate')
      await expect(heading(page, 'Information to provide', 2)).toBeVisible()
      await content(page)
        .getByRole('link', { name: /^Next ?: Order a copy of a certificate$/ })
        .click()
      await expect(page).toHaveURL(/\/order-copy-certificate\/order-copy-certificate$/)
      await expect(heading(page, 'Information to provide', 2)).toHaveCount(0)
      await expect(
        content(page).getByRole('link', { name: /^Next ?: Other certificates$/ })
      ).toBeVisible()
    })

    test('an accordion opens', async ({ page }) => {
      await page.goto('/fostering/types-fostering')
      const button = content(page).getByRole('button', { name: 'Short-term foster care' })
      await expect(button).toHaveAttribute('aria-expanded', 'false')
      await expect(async () => {
        await button.click()
        await expect(button).toHaveAttribute('aria-expanded', 'true', { timeout: 1000 })
      }).toPass()
    })

    test('tabs show one panel at a time', async ({ page }) => {
      await page.goto('/test-subsite-demo-all-components/example-page-tables-and-tabs')
      const tabs = content(page).getByRole('tab')
      const [first, second] = [tabs.nth(0), tabs.nth(1)]
      await expect(first).toHaveAttribute('aria-selected', 'true')
      // In a row, and not a list of links down the page.
      const [left, right] = [await first.boundingBox(), await second.boundingBox()]
      expect(right.x).toBeGreaterThan(left.x + left.width / 2)
      await expect(async () => {
        await second.click()
        await expect(second).toHaveAttribute('aria-selected', 'true', { timeout: 1000 })
      }).toPass()
      await expect(content(page).getByRole('tabpanel')).toHaveCount(1)
    })

    test('panels can be read with no JavaScript', async ({ baseURL, browser }) => {
      const context = await browser.newContext({ baseURL, javaScriptEnabled: false })
      const page = await context.newPage()
      await page.goto(`/fostering/types-fostering?design=${id}`)
      await expect(
        content(page).getByRole('button', { name: 'Short-term foster care' })
      ).toHaveAttribute('aria-expanded', 'true')
      const panel = await content(page)
        .locator('[aria-controls]')
        .first()
        .getAttribute('aria-controls')
      await expect(page.locator(`[id="${panel}"]`)).toBeVisible()
      await page.goto(`/test-subsite-demo-all-components/example-page-tables-and-tabs?design=${id}`)
      const tabs = await content(page).getByRole('tab').count()
      expect(tabs).toBeGreaterThan(1)
      await expect(content(page).getByRole('tabpanel')).toHaveCount(tabs)
      await context.close()
    })

    test('Escape closes the menu, and goes back to its button', async ({ page }) => {
      await page.goto('/')
      const services = menu(page).getByRole('button', { name: 'Services', exact: true })
      const link = menu(page).getByRole('link', { name: 'Adult health and social care' })
      await expect(async () => {
        await services.click()
        await expect(link).toBeVisible({ timeout: 1000 })
      }).toPass()
      await link.focus()
      await page.keyboard.press('Escape')
      await expect(link).toBeHidden()
      await expect(services).toBeFocused()
    })

    test('an alert is on its page, and stays closed once closed', async ({ page }) => {
      const alert = page.getByRole('region', { name: "This is a 'newsroom'" })
      await page.goto('/news')
      await expect(alert).toBeVisible()
      await expect(async () => {
        await page.getByRole('button', { name: "Hide: This is a 'newsroom'" }).click()
        await expect(alert).toBeHidden({ timeout: 1000 })
      }).toPass()
      await page.reload()
      await expect(heading(page, 'News')).toBeVisible()
      await expect(alert).toBeHidden()
      // Drupal names the pages it is for, and the front page is not one.
      await page.goto('/')
      await expect(alert).toHaveCount(0)
    })

    test('an alert opens, and closes again', async ({ page }) => {
      await page.goto('/news')
      const alert = page.getByRole('region', { name: "This is a 'newsroom'" })
      const words = alert.getByText('A site can have multiple newsrooms')
      await expect(words).toBeHidden()
      await expect(async () => {
        await alert.getByRole('button', { name: /^More/ }).click({ timeout: 1000 })
        await expect(words).toBeVisible({ timeout: 1000 })
      }).toPass()
      await alert.getByRole('button', { name: /^Less/ }).click()
      await expect(words).toBeHidden()
    })

    test('"Find a service" finds one on any page, by keyboard', async ({ page }) => {
      await page.goto('/news')
      const button = page.getByRole('banner').getByRole('button', { name: 'Find a service' })
      const field = page.getByRole('banner').getByRole('searchbox')
      // The United States has the field in its header. The others have a button for it.
      const always = id === 'uswds'
      if (always) {
        await page.waitForLoadState('networkidle')
        await expect(button).toHaveCount(0)
        await field.focus()
      } else {
        await expect(async () => {
          if ((await button.getAttribute('aria-expanded')) !== 'true') await button.press('Enter')
          await expect(field).toBeFocused({ timeout: 1000 })
        }).toPass()
        await page.keyboard.press('Escape')
        await expect(field).toBeHidden()
        await expect(button).toBeFocused()
        await button.press('Enter')
      }
      await page.keyboard.type('zebra')
      await expect(page.getByRole('banner')).toContainText('No service has that name.')
      await field.fill('wheels meals')
      await page.keyboard.press('Tab')
      await page.keyboard.press('Tab')
      await expect(
        page.getByRole('banner').getByRole('link', { name: 'Meals on wheels' })
      ).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(heading(page, 'Meals on wheels')).toBeVisible()
      if (always) await expect(field).toHaveValue('')
      else await expect(field).toBeHidden()
    })

    test('the front page has a search, and the tasks editors chose', async ({ page }) => {
      await page.goto('/')
      await expect(heading(page, 'Popular tasks', 2)).toBeAttached()
      const field = content(page).getByRole('searchbox', { name: 'Find a service' })
      const found = content(page).getByRole('link', { name: 'Skateboarding', exact: true })
      await expect(async () => {
        await field.fill('')
        await field.fill('skate')
        await expect(found).toBeVisible({ timeout: 1000 })
      }).toPass()
      await field.fill('')
      await content(page).getByRole('link', { name: 'Request support for an adult' }).click()
      await expect(page).toHaveURL(/request-support-adult-step-step$/)
    })

    test('a guide keeps its place, and follows a reader', async ({ page }) => {
      const guide = '/adult-health-and-social-care/step-by-step/request-support-adult-step-step'
      const steps = content(page).getByLabel('Step by step', { exact: true })
      const following = page.getByRole('region', { name: 'The guide you are following' })
      await page.goto(`${guide}/find-out-what-support-we-offer`)
      await expect(steps).toContainText('0 of 4 done')
      await expect(async () => {
        await content(page).getByRole('button', { name: 'Mark as done' }).click({ timeout: 1000 })
        await expect(steps).toContainText('1 of 4 done', { timeout: 1000 })
      }).toPass()
      await expect(following).toHaveCount(0)
      await content(page)
        .getByRole('link', { name: /^Next: Apply for financial support/ })
        .click()
      await expect(heading(page, 'Apply for financial support')).toBeVisible()
      await expect(steps).toContainText('1 of 4 done')

      // On to another page, and there after a reload.
      await menu(page).getByRole('link', { name: 'News', exact: true }).click()
      await expect(following).toContainText('Next is step 2: Apply for financial support')
      await page.reload()
      await expect(following).toContainText('Next is step 2: Apply for financial support')
      await following.getByRole('link', { name: 'Back to the guide' }).click()
      await expect(heading(page, 'Apply for financial support')).toBeVisible()

      await page.goto('/events')
      await following.getByRole('button', { name: 'Stop following this guide' }).click()
      await expect(following).toHaveCount(0)
      await page.reload()
      await expect(heading(page, 'Events')).toBeVisible()
      await page.waitForLoadState('networkidle')
      await expect(following).toHaveCount(0)
    })

    test('a service page has links to its parts', async ({ page }) => {
      await page.goto('/adult-health-and-social-care/support-your-home/meals-wheels')
      await page.waitForLoadState('networkidle')
      const parts = content(page).getByRole('navigation', { name: 'On this page' })
      await parts.getByRole('link', { name: 'Diets and menus' }).click()
      await expect(page).toHaveURL(/#diets-and-menus$/)
      await expect(heading(page, 'Diets and menus', 2)).toBeInViewport()
    })

    test('a path Drupal does not know is a page that says so', async ({ page }) => {
      const response = await page.goto('/no-such-page')
      expect(response.status()).toBe(404)
      await expect(page).toHaveTitle(/Page not found/)
      await expect(heading(page, 'Page not found')).toBeVisible()
      await content(page).getByRole('link', { name: 'Go to the front page' }).click()
      await expect(heading(page, 'Welcome to the LocalGov Drupal demo site')).toBeVisible()
    })
  })

test.describe('smoke: the choice of design', () => {
  const design = (page) => page.getByRole('contentinfo')
  const choice = (page, name) =>
    page.getByRole('group', { name: 'Design' }).getByRole('button', { name })

  test('redraws the page where it is, and stays', async ({ page }) => {
    await page.goto('/national-parks-uk')
    await expect(design(page)).toContainText('GOV.UK Frontend')
    await expect(async () => {
      await choice(page, 'Singapore').click()
      await expect(design(page)).toContainText('SGDS', { timeout: 1000 })
    }).toPass()
    // A click before the page is ready loads it again, with the choice in the address.
    await expect(page).toHaveURL(/\/national-parks-uk(\?design=sgds)?$/)
    await expect(heading(page, 'National Parks in the UK')).toBeVisible()
    await page.goto('/news')
    await expect(design(page)).toContainText('SGDS')
    await expect(choice(page, 'Singapore')).toHaveAttribute('aria-pressed', 'true')
  })

  test('can be in the address, and the server draws it', async ({ page }) => {
    const html = await (await page.request.get('/news?design=civictheme')).text()
    expect(html).toMatch(/in the design of CivicTheme/)
    expect(html).toMatch(/_designs\/civictheme\.css/)
    expect(html).not.toMatch(/_designs\/govuk\.css/)
  })

  test('works by keyboard, and keeps its place', async ({ page }) => {
    await page.goto('/news?design=civictheme')
    await page.waitForLoadState('networkidle')
    await choice(page, 'Singapore').focus()
    await page.keyboard.press('Enter')
    await expect(design(page)).toContainText('SGDS')
    await expect(choice(page, 'Singapore')).toBeFocused()
    await expect(page).toHaveURL(/\/news$/)
    await page.reload()
    await expect(design(page)).toContainText('SGDS')
  })

  test('works with no JavaScript', async ({ baseURL, browser }) => {
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto('/national-parks-uk')
    await choice(page, 'Australia').click()
    await expect(design(page)).toContainText('CivicTheme')
    await expect(heading(page, 'National Parks in the UK')).toBeVisible()
    await page.goto('/news')
    await expect(design(page)).toContainText('CivicTheme')
    await context.close()
  })
})

test("the arrow on the United Kingdom's tasks is part of the link", async ({ page }) => {
  await page.goto('/?design=govuk')
  const link = content(page).getByRole('link', { name: 'Meals on wheels', exact: true })
  // The card is what holds the link's heading.
  const card = link.locator('xpath=../..')
  await card.scrollIntoViewIfNeeded()
  const { height, width } = await card.boundingBox()
  await card.click({ position: { x: width - 24, y: height / 2 } })
  await expect(page).toHaveURL(/\/meals-wheels$/)
})

for (const id of ['civictheme', 'sgds', 'govuk', 'uswds']) {
  test(`a filter leaves a reader at the list: ${id}`, async ({ page }) => {
    // A tall window, where a short list could end the page too soon.
    await page.setViewportSize({ width: 1280, height: 1300 })
    await page.goto(`/events?design=${id}`)
    const cards = page.locator('main h2 a')
    const all = await cards.count()
    const year = page.locator('main a[href*="year="]').last()
    await year.evaluate((link) => window.scrollBy(0, link.getBoundingClientRect().top - 300))
    const before = await page.evaluate(() => window.scrollY)
    expect(before).toBeGreaterThan(0)
    // A card that stays keeps its own picture, so nothing blinks.
    await page.evaluate(() => {
      for (const card of document.querySelectorAll('main h2 a')) card.was = card.textContent
    })
    await year.click()
    await expect.poll(() => cards.count()).toBeLessThan(all)
    expect(await cards.evaluateAll((links) => links.every((l) => l.was === l.textContent))).toBe(
      true
    )
    // Long enough for a jump to the top to have happened.
    await page.waitForTimeout(600)
    expect(await page.evaluate(() => window.scrollY)).toBe(before)
  })

  test(`"On this page" goes to a part, below the menu: ${id}`, async ({ page }) => {
    await page.goto(`/adult-health-and-social-care/support-your-home/meals-wheels?design=${id}`)
    const contents = page.getByRole('navigation', { name: 'On this page' })
    await contents.getByRole('link', { name: 'Diets and menus' }).click()
    const heading = page.getByRole('heading', { name: 'Diets and menus' })
    const top = () => heading.evaluate((h) => Math.round(h.getBoundingClientRect().top))
    await expect.poll(top).toBeLessThan(200)
    // What is at the heading's place is the heading, and not the header over it.
    const isSeen = await heading.evaluate((h) => {
      const { left, top } = h.getBoundingClientRect()
      return h.contains(document.elementFromPoint(left + 5, top + 5))
    })
    expect(isSeen).toBe(true)
    const link = (name) => contents.getByRole('link', { name })
    await expect(link('Diets and menus')).toHaveAttribute('aria-current', 'location')
    await expect(link('Diets and menus')).toBeInViewport()
    // The list follows a reader who scrolls.
    await page.evaluate(() => window.scrollTo(0, 0))
    await page
      .getByRole('heading', { name: 'Meal times' })
      .evaluate((h) => window.scrollBy(0, h.getBoundingClientRect().top - 160))
    await expect(link('Meal times')).toHaveAttribute('aria-current', 'location')
    await expect(link('Diets and menus')).not.toHaveAttribute('aria-current', 'location')
  })
}

test('a page is where a reader left it, on the way back', async ({ page }) => {
  await page.goto('/news')
  await page.waitForLoadState('networkidle')
  const article = content(page).getByRole('link', { name: 'Town hall to host wedding services' })
  await article.scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => window.scrollY)
  expect(before).toBeGreaterThan(0)
  await article.click()
  await expect(heading(page, 'Town hall to host wedding services')).toBeInViewport()
  await page.goBack()
  await expect(heading(page, 'News')).toBeAttached()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before)
})

for (const [motion, moves] of [
  ['no-preference', 1],
  ['reduce', 0],
])
  test(`a page fades into the next, with motion: ${motion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: motion })
    await page.addInitScript(() => {
      const start = document.startViewTransition.bind(document)
      window.moves = 0
      document.startViewTransition = (change) => {
        window.moves++
        return start(change)
      }
    })
    await page.goto('/news')
    await page.waitForLoadState('networkidle')
    await menu(page).getByRole('link', { name: 'Events', exact: true }).click()
    await expect(heading(page, 'Events')).toBeVisible()
    expect(await page.evaluate(() => window.moves)).toBe(moves)
  })

test('a page from before a deploy loads again when a script is gone', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  let gone = 0
  await page.route(/\/_nuxt\/.*\.js$/, (route) =>
    gone++ ? route.continue() : route.fulfill({ status: 404 })
  )
  await page.locator('a[href="/news"]').first().click()
  await expect(page.locator('main h1')).toHaveText('News')
  expect(gone).toBeGreaterThan(1)
  expect(new URL(page.url()).pathname).toBe('/news')
})

const STEP =
  '/adult-health-and-social-care/step-by-step/request-support-adult-step-step/apply-financial-support'

test('Singapore has its steps across the page, and in a list on a phone', async ({ page }) => {
  await page.goto(`${STEP}?design=sgds`)
  const links = content(page).getByRole('navigation', { name: 'Step by step' }).getByRole('link')
  const boxes = () => Promise.all([0, 3].map((at) => links.nth(at).boundingBox()))
  const [first, last] = await boxes()
  expect(last.x).toBeGreaterThan(first.x + first.width)
  expect(last.y).toBeCloseTo(first.y, 0)
  // They are over what the step says.
  const words = await content(page).getByText('If you have less than').boundingBox()
  expect(words.y).toBeGreaterThan(first.y + first.height)
  await page.setViewportSize({ width: 390, height: 800 })
  const [top, bottom] = await boxes()
  expect(bottom.x).toBeCloseTo(top.x, 0)
  expect(bottom.y).toBeGreaterThan(top.y + top.height)
})

test('the United States has the step a reader is on open in the list', async ({ page }) => {
  await page.goto(`${STEP}?design=uswds`)
  const steps = content(page).getByLabel('Step by step', { exact: true })
  const open = steps
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { level: 1, name: 'Apply for financial support' }) })
  const after = steps.getByRole('link', { name: 'Choosing how to manage your care', exact: true })
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(open).toContainText('If you have less than')
    await expect(open.getByRole('button', { name: 'Mark as done' })).toBeVisible()
    const [box, next] = [await open.boundingBox(), await after.boundingBox()]
    expect(next.y).toBeGreaterThanOrEqual(box.y + box.height)
  }
})

test("the fonts' and icons' licences are served beside them", async ({ page }) => {
  for (const file of ['files/inter-LICENSE.txt', 'files/lexend-LICENSE.txt', 'uswds/LICENSE.txt']) {
    const response = await page.request.get(`/_designs/${file}`)
    expect(response.status(), file).toBe(200)
    expect(await response.text(), file).toMatch(/Open Font License/i)
  }
})

test("the United States' icons and fonts are served, and none of its banner's", async ({
  page,
}) => {
  await page.goto('/?design=uswds')
  const css = await (await page.request.get('/_designs/uswds.css')).text()
  const files = [...new Set([...css.matchAll(/url\((uswds\/[^)]+)\)/g)].map(([, file]) => file))]
  expect(files.filter((file) => /flag|lock|https|gov/.test(file))).toEqual([])
  for (const file of files)
    expect((await page.request.get(`/_designs/${file}`)).status(), file).toBe(200)
  // Each popular task has an icon, which is one of them.
  const icons = []
  for (const name of [
    'Meals on wheels',
    'Request support for an adult',
    'Occupational Therapy and equipment: helping you stay at home',
    'Get married or form a civil partnership',
    'Order a copy of a certificate',
    'Re-register a child born to female parents',
  ]) {
    const link = content(page).getByRole('link', { name, exact: true })
    const image = await link.evaluate((el) => getComputedStyle(el, '::before').maskImage)
    icons.push(image.match(/uswds\/[^")]+/)[0])
  }
  expect(icons.filter((icon) => !files.includes(icon))).toEqual([])
})

test("the keyboard stays in the United States' menu on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/news?design=uswds')
  await page.waitForLoadState('networkidle')
  const open = page.getByRole('banner').getByRole('button', { name: 'Menu' })
  await expect(menu(page)).toBeHidden()
  await open.click()
  const close = menu(page).getByRole('button', { name: 'Close', exact: true })
  await expect(close).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(menu(page).getByRole('button', { name: 'Search' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu(page)).toBeHidden()
  await expect(open).toBeFocused()
})

for (const id of ['civictheme', 'sgds', 'govuk', 'uswds'])
  test(`a link in a dark panel can be read under the pointer (${id})`, async ({ page }) => {
    await page.goto(`/?design=${id}`)
    await page.waitForLoadState('networkidle')
    // The demo has no link there, and an editor can write one.
    await content(page)
      .getByText('This is where you will find documentation')
      .evaluate((text) => text.insertAdjacentHTML('beforeend', '<a href="/news">Read more</a>'))
    const link = content(page).getByRole('link', { name: 'Read more', exact: true })
    await link.hover()
    await expect(link).toHaveCSS('color', 'rgb(255, 255, 255)')
  })

test("the United States' menu lets the keyboard go once the window is wide", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/news?design=uswds')
  await page.waitForLoadState('networkidle')
  await page.getByRole('banner').getByRole('button', { name: 'Menu' }).click()
  await expect(menu(page).getByRole('button', { name: 'Close', exact: true })).toBeFocused()
  await page.setViewportSize({ width: 1280, height: 800 })
  const last = menu(page).getByRole('button', { name: 'Search' })
  await last.focus()
  await page.keyboard.press('Tab')
  await expect(last).not.toBeFocused()
  await expect(menu(page).locator(':focus')).toHaveCount(0)
})

test("the keyboard stays in CivicTheme's menu on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/news?design=civictheme')
  await page.waitForLoadState('networkidle')
  const open = page.getByRole('banner').getByRole('button', { name: 'Menu' })
  await open.click()
  const close = page.getByRole('button', { name: 'Close', exact: true })
  const links = page.getByRole('navigation', { name: 'Menu', exact: true }).getByRole('link')
  await close.focus()
  await page.keyboard.press('Shift+Tab')
  await expect(links.last()).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
})

for (const id of ['civictheme', 'sgds', 'govuk', 'uswds'])
  test(`the menu stays in reach down the page: ${id}`, async ({ page }) => {
    await page.goto(`/libraries-leisure-and-culture?design=${id}`)
    await page.waitForLoadState('networkidle')
    const services = menu(page).getByRole('button', { name: 'Services' })
    await expect(services).toBeVisible()
    await page.evaluate(() => window.scrollTo(0, 700))
    await expect(services).toBeInViewport()
    const before = await page.evaluate(() => window.scrollY)
    // With the keyboard, as a browser moves the page to what it goes to.
    await services.focus()
    await services.press('Enter')
    await expect(
      menu(page).getByRole('link', { name: 'Adult health and social care' })
    ).toBeInViewport()
    expect(await page.evaluate(() => window.scrollY)).toBe(before)
  })
