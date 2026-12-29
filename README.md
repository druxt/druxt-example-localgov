# Druxt example: LocalGov Drupal

[![CI](https://github.com/druxt/druxt-example-localgov/actions/workflows/ci.yml/badge.svg?branch=1.0.x)](https://github.com/druxt/druxt-example-localgov/actions/workflows/ci.yml)
[![License: MIT and GPL-2.0-or-later](https://img.shields.io/badge/license-MIT%20and%20GPL--2.0--or--later-blue.svg)](#licence)

[LocalGov Drupal](https://localgovdrupal.org)'s demo council, built with [Druxt](https://druxtjs.org) and drawn in the design systems of four governments. Switch between them on the page. It runs on [recorded responses](https://github.com/Decipher/decoupled-drupal-mock), so you don't need a Drupal site.

[![The front page: a welcome message with a search box, over a wide photo of a lake below mountains](docs/poster-wide.webp)](https://stackblitz.com/github/druxt/druxt-example-localgov/tree/1.0.x?file=DEMO.md)

## Try it

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz_small.svg)](https://stackblitz.com/github/druxt/druxt-example-localgov/tree/1.0.x?file=DEMO.md)
[![Open in GitHub Codespaces](https://img.shields.io/badge/Open_in_GitHub_Codespaces-24292f?logo=github&logoColor=white)](https://codespaces.new/druxt/druxt-example-localgov?quickstart=1)

Or on your own machine:

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. Press **Try it** in the bar for four small changes to make, which [DEMO.md](DEMO.md) has too. **Notes** shows and hides the explanations in the pages, and **Components** shows which file draws each part, and its code.

| United Kingdom                                                                                                                | Netherlands                                                                                                 | Australia                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| ![The front page in GOV.UK's style: a white box on a wide photo of a lake, and pale cards for popular tasks](docs/govuk.webp) | ![The same page in Dutch style: a purple menu, the photo on one half, and purple cards](docs/nldesign.webp) | ![The same page in CivicTheme: a dark teal banner with a slanted photo, and white cards over its edge](docs/civictheme.webp) |

| Germany                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------- |
| ![The same page in KERN: a grey band with the photo beside the words, and popular tasks as rows with arrows](docs/kern.webp) |

## What it shows

- All 18 of LocalGov Drupal's content types, and 23 of its page components
- One Drupal in four designs, switched on the page with no reload
- Pages an editor lays out in columns, with Drupal's Layout Paragraphs
- Alert banners on the pages Drupal names, which stay closed once closed
- "Find a service" on every page, over the services Drupal lists
- A step-by-step guide that remembers what a reader has done, and follows them to other pages
- Menus, breadcrumbs and views, through Druxt

## How it works

Druxt draws each part of a page with the Vue component that matches its name in Drupal. That component names a neutral one, and the chosen design's folder has it:

| In Drupal          | In `components/druxt/`                    | Draws with           |
| ------------------ | ----------------------------------------- | -------------------- |
| A page of services | `entity/node/LocalgovServicesLanding.vue` | `<UiNavigationCard>` |
| A news article     | `entity/node/LocalgovNewsArticle.vue`     | `<UiBasicContent>`   |
| A fact box         | `entity/paragraph/LocalgovFactBox.vue`    | `<UiFastFactCard>`   |
| An accordion       | `entity/paragraph/LocalgovAccordion.vue`  | `<UiAccordion>`      |
| The main menu      | `menu/Default.vue`                        | `<UiNavigation>`     |

| Country        | Design system                                                              | Components               | Styles from                      |
| -------------- | -------------------------------------------------------------------------- | ------------------------ | -------------------------------- |
| United Kingdom | [GOV.UK Frontend](https://frontend.design-system.service.gov.uk)           | `components/govuk/`      | `govuk-frontend`                 |
| Netherlands    | [NL Design System](https://nldesignsystem.nl), with its Utrecht components | `components/nldesign/`   | `@utrecht/component-library-css` |
| Australia      | [CivicTheme](https://www.civictheme.io)                                    | `components/civictheme/` | `@civictheme/sdc`                |
| Germany        | [KERN](https://www.kern-ux.de)                                             | `components/kern/`       | `@kern-ux/native`                |

`?design=nldesign` in the address picks one, and a cookie keeps the choice. The server draws the page in it, and a visitor loads that country's styles only.

To add a design system: list it in `designs/index.js`, give it a folder of components and a stylesheet, and name both in `modules/`.

## Use your own Drupal

```sh
DRUXT_BASE_URL=https://drupal.example.com npm run dev
```

The site needs LocalGov Drupal with its demo content, and the [Druxt module](https://www.drupal.org/project/druxt).

## Good to know

- "Find a service" looks through the names of the services. LocalGov Drupal's own search and forms aren't here, as the recording has neither.
- Maps come from OpenStreetMap and videos from YouTube, so those two need the internet.
- The site is read-only, and in English only.
- This is a demo, and no government's website. It leaves out what governments keep for their own sites: GOV.UK's crown, crest and GDS Transport font, and KERN's official header.
- The Netherlands has the design system's example theme. Each Dutch council has a theme of its own.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) covers the tests and code checks. Questions are welcome on the [Druxt Discord](https://discord.druxtjs.org).

## Licence

[MIT](LICENSE), except:

- `components/civictheme/` follows CivicTheme's components, so it is [GPL-2.0-or-later](components/civictheme/LICENSE), as they are.
- KERN's styles are [EUPL-1.2](https://interoperable-europe.ec.europa.eu/collection/eupl/eupl-text-eupl-12). They come from npm and aren't copied here, but a site you build and publish has them in `/_designs/kern.css`.
- The screenshots in `docs/` show photos from [LocalGov Drupal's demo](https://www.drupal.org/project/localgov_demo), which is GPL-2.0-or-later.
