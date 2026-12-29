# Changelog

Changes to this example are recorded here. The format is
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The example: LocalGov Drupal's demo council on Druxt 0.26.0 and Nuxt 2, from
  decoupled-drupal-mock's LocalGov preset, with no Drupal site. Its tools
  and pipeline are the ones the Druxt examples share.
- Four designs over the same Drupal, and a bar to switch between them:
  CivicTheme for Australia, the colours, sizes and text styles of SGDS 3.34.0
  for Singapore, GOV.UK Frontend 6.6.0 for the United Kingdom, and the U.S. Web
  Design System 3.14.0 for the United States. The choice is
  in a cookie or `?design=`, and the server draws the page in it.
- The row with the menu stays under the bar as a page scrolls, in each design.
- A page that was open during a deploy loads again when its scripts are gone.
- CivicTheme's components in Vue, in `components/civictheme/`, with the markup
  of `@civictheme/sdc` 1.14.0. Its styles and icons come from that package, and
  its font from `@fontsource/lexend`, so a visitor's browser asks Google for
  nothing.
- A wrapper for each of LocalGov Drupal's 18 content types and for 23 of its
  paragraph types, its menus, its breadcrumb and its events view.
- Alert banners on the pages Drupal names for them, on one line each. "More"
  opens one, and "Hide" takes it away.
- "Find a service" in the header of every page and on the front page. It looks
  through the names of the services Drupal lists.
- A front page with a wide photo, and the tasks that editors chose for each
  landing page.
- Step-by-step guides with numbered steps to mark as done. Singapore has
  them across the page, and the United States opens the step in the list of them. A bar follows the reader to other pages, and leads back to the next step. The browser keeps it.
- "On this page" links on a service page.
- A page fades into the next one, unless a reader asks for less motion. Going
  back returns to the same place on the page.
- Links follow Druxt's own rules, so one written with the site's full address
  changes the page with no reload, and links work on a Drupal older than 11.4.
- `DRUXT_BASE_URL`, which names a real Drupal for `npm run dev` and
  `npm run build` to read. No mock starts when it is set. `DRUXT_MOCK_PORT`
  moves the mock.
- `example.json`, the manifest the list of Druxt examples reads.
- A smoke spec, `test/smoke.spec.mjs`, run by Playwright from a package of its
  own in `test/`.
- Four things to try, in `DEMO.md` and in the site.
- The bar that the Druxt examples share, from `@druxt/example-tools`. "Try it"
  has the four changes. "Components" names each part of a page, and shows the
  code of the file that drew it. The notes explain five kinds of page, and show
  what Drupal answered. The name in the bar goes to the other Druxt examples.
- A licence for `components/civictheme/`, GPL-2.0-or-later. The screenshots are
  under it too. The rest of the example is MIT.

### Fixed

- A news article's head no longer has Drupal's schema.org data in it as meta tags,
  some of them with `[object Object]` for their words.
