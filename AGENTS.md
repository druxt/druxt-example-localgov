# Agent instructions

A Druxt example site on Nuxt 2: LocalGov Drupal's demo council. Its pages
render through Druxt's entities and views. Its look is one of four
governments' design systems, written here in Vue, and a visitor picks which. It
runs against a mock Drupal, with no Drupal site. Most people meet it on StackBlitz,
which installs the root package and runs `npm run dev` in the visitor's
browser.

## Rules

- **The root `package.json` is what a visitor installs.** Never add a lint,
  test or build-time tool to it, as a dependency or a devDependency. Tools go
  in `tools/package.json`, which only contributors and the pipeline install.
  Playwright is in `test/package.json`, for the same reason.
  A change to the root's dependencies or its lock file changes every
  visitor's start, so make one only when the site itself needs it.
- **`npm install && npm run dev` must keep working**, here and on StackBlitz:
  the site on port 3000, the mock on 3005, Nuxt behind the loading page.
  StackBlitz cannot be tested from the pipeline, so say when a change to
  `scripts/` has not been tried there.
- **`DRUXT_BASE_URL` names a real Drupal, and then no mock starts.** Every
  place that reads Drupal's address reads it from there:
  `@druxt/example-tools/start` and `nuxt.config.js`.
- **`example.json` is a contract.** The list of Druxt examples reads it and
  checks this repository against it: the fields, a `dev` script, the smoke
  spec at `test/smoke.spec.mjs`, the StackBlitz link and `DRUXT_BASE_URL` in
  the README. Keep `features` and `drupalOnly` true to what the site shows.
- **A build that passes proves nothing about a page.** A paragraph with no
  wrapper shows its bare fields, with no error. A new kind of paragraph needs a
  wrapper, and the smoke spec needs to look for words only that wrapper
  renders. Look at the page in a browser before saying it renders.
- **Pages name `Ui` components, never a design's own.** Every design has the
  same ones, in its own folder in `components/`: `civictheme/`, `sgds/`,
  `govuk/` and `uswds/`, with the same props. A new one goes in all of them:
  `test/designs.test.mjs` checks. Look at a changed page in each design. The
  designs are in the order of their countries' names, everywhere they are listed.
- **Nothing that is a government's own mark.** GOV.UK's crown, crest and GDS
  Transport font are for GOV.UK, and `modules/designs.js` takes them out.
  SGDS's masthead is for Singapore's own sites, so it is not drawn. Nor are the
  banner, the identifier and the flag of U.S. government sites. France's design system is for its state's sites only, so it is not here.
- **CivicTheme comes from CivicTheme.** `components/civictheme/` has the markup
  and class names of the components in `@civictheme/sdc`, so it is
  GPL-2.0-or-later, as they are. Styles and icons are read from that package
  and never copied here. Don't take code from another port of CivicTheme.
- **The screenshots are GPL-2.0-or-later too**, as they show the photos in
  LocalGov Drupal's demo. The rest is MIT.
- **The smoke spec finds things as a reader does**: by heading, link name and
  visible text. No class selectors and no framework globals such as
  `window.$nuxt`, so the same spec can pass on a later Nuxt.
- **This repository is public.** Nothing that resolves only on a private
  network may reach a tracked file: no internal URLs, hostnames, repository
  names or issue links, in any file including comments and lock files.
  `npm run lint:private` enforces the URL-shaped half of this.
- **Conventional Commits**, and the same for pull request and merge request
  titles. This repository squash-merges, so the title becomes the commit
  subject, and a prose title breaks the next push to the target branch.
- **No AI tool is credited.** No co-author trailer naming an assistant, no
  generated-with footer, no session link, in commits, descriptions or tracked
  files. The work is the author's. The commit-msg hook rejects it locally, and
  `npm run lint:attribution` and the pipeline check the rest.
- **The coverage floor in `jest.config.js` goes up, never down.**
- **An advisory is accepted by a person, not by the check.** Do not run
  `npm run lint:audit -- --write` to make the audit pass without reading what
  it adds to `tools/audit-accepted.json`.
- **Never bypass the hooks.** If the tools are not installed, install them:
  `npm run tools:install`.

## Layout

| Path               | Purpose                                                                |
| ------------------ | ---------------------------------------------------------------------- |
| `example.json`     | The example's manifest, which the list of Druxt examples reads         |
| `nuxt.config.js`   | The site: Druxt pointed at the mock, the menus and the designs         |
| `designs/`         | The list of designs, and what each site adds to its design's kit       |
| `components/`      | A folder for each design, this site's own parts, and Druxt's wrappers  |
| `mixins/`          | What the node wrappers share, and what the paragraph wrappers share    |
| `layouts/`         | The header, the footer and the "Page not found" page                   |
| `store/`           | The step-by-step guide a reader follows                                |
| `modules/`         | Each design's styles and fonts, from its published kit                 |
| `plugins/`         | Links in Drupal's HTML, the move between pages, and the site's words   |
| `app/`             | Where a page starts when a reader goes to it, or back to it            |
| `assets/css/`      | The few rules that are the same in every design                        |
| `utils/`           | How LocalGov Drupal stores links, dates, alerts and columns            |
| `DEMO.md`          | The first-visit guide, in the file list                                |
| `guide.json`       | The same steps, for "Try it" in the site                               |
| `scripts/`         | What `npm run dev` runs: `@druxt/example-tools` with this preset       |
| `test/`            | Jest tests for the guide, `modules/` and `tools/`, and the smoke spec  |
| `tools/`           | The lint and test tools, their configuration and the repository checks |
| `.githooks/`       | Committed hooks, enabled by `npm run tools:install`                    |
| `.gitlab/scripts/` | Content checks, copied from the standard                               |

The configuration files at the root that only point into `tools/`
(`eslint.config.js`, `commitlint.config.js`, `jest.config.js`) are there
because each tool, and the standard's checker, looks for them at the root.

## Commands

```sh
npm install            # the site, as a visitor gets it
npm run dev            # the mock on 3005, the site on 3000
npm run build          # the site built against the mock
npm run tools:install  # the lint and test tools, and the git hooks
npm test               # unit tests, coverage floor enforced
npm run test:smoke     # the site in a browser, after test:smoke:install
npm run lint           # every linter that needs no network
npm run lint:audit     # advisories, against the accepted list
```

## Toolchain

Node 22 for the tools, pinned in `.mise.toml`. The site runs on Node 18 and
later. Nuxt 2 builds with webpack 4, which needs Node's legacy OpenSSL
provider on Node 17 and later; `@druxt/example-tools/start` sets it. npm is pinned in
`packageManager`, and the pipeline takes it through corepack.

## Wrappers

- Druxt names an entity's wrapper by its type and the view mode of the display
  Drupal has: a service page is `entity/node/LocalgovServicesPage.vue`, and a
  fact box is `entity/paragraph/LocalgovFactBox.vue`.
- A wrapper asks for what it links to with `druxt.query.include`. The lists are
  in `utils/includes.js`, so a page makes one request for all of it. Drupal
  answers 400 for a path that none of the field's types has, and the mock does
  not, so try a new path on a real site.
- JSON:API leaves the page itself out of `included`. The mixins put it back.
- `components/localgov/Sections.vue` draws the columns an editor laid out, from
  the settings Layout Paragraphs keeps on each paragraph.
- A component that opens and closes does it in Vue. The kits' own scripts
  rewrite the page's HTML, which Vue does not expect, so they
  are not loaded.
- `modules/civictheme.js` lists the CivicTheme styles and icons the site uses.
  Add a component's there, or it has none.
- An editor types "(opens new tab)" in a link's words. `linkOf` takes it out,
  and each design says it its own way.
