# Welcome to the Druxt example

This is a whole website, and you are looking at it in your browser. You
install nothing on your computer, and your changes stay inside this example.
Break it as much as you like. To start again, reload the page in StackBlitz,
or run `git checkout . && git clean -fd` in the terminal in GitHub Codespaces.

The site is a council's, from LocalGov Drupal: the services, news, events and
directories that councils in the UK and Ireland publish. Druxt draws every
page from what Drupal sends, using Vue components you can edit. The bar at the
top changes the design: the United Kingdom's, the Netherlands', Australia's
or Singapore's.

Reading tip: this file reads fine as it is. For a formatted view, press the
"Open Preview to the Side" button at the top right of the editor.

## How the screen is laid out

- On the left, the files. This is the code of the site.
- On the right, the site itself, live.
- At the bottom, the terminal, where the site was started.

The first start takes a few minutes. In GitHub Codespaces, GitHub first shows
a warning page about a development port in its place: choose Continue. When
the site appears on the right, you are ready.

The dark bar over the site is the example's own. **Try it** opens the same
steps as below. **Notes** shows and hides the explanations in the pages, and
each one can show what Drupal sent. **Components** outlines the parts of the
page: click one to see the file that draws it, and its code. On a phone, these
two are in the menu. The name on the left goes to the other Druxt examples.

## Four things to try

Each step names a file. Click it in the file list on the left to open it,
or press "Open in the editor" in "Try it". Save with Ctrl+S, or Cmd+S on a
Mac. The site on the right follows.

A change is shown as a diff: the line to take out starts with -, and the
line to put in starts with +. Type the line without its sign.

### 1. Change every card at once

Open: components/govuk/NavigationCard.vue

This is the United Kingdom's card, so have that design chosen in the bar. In the template, swap this line:

    - <component :is="`h${level}`" class="govuk-heading-s">
    + <component :is="`h${level}`" class="govuk-heading-l">

Save. On the "Adult health and social care" page, the title of every card is
now bigger, and the page did not reload.

One file draws all of these cards, wherever they are on the site.

### 2. Change what an editor's box becomes

Open: components/druxt/entity/paragraph/LocalgovFactBox.vue

Swap this line:

    - :theme="attributes.localgov_background === 'fact-box-dark' ? 'dark' : 'light'"
    + theme="dark"

Save. The fact boxes on the "An example page with different page components"
page turn dark, in every design.

Drupal calls this kind of paragraph `localgov_fact_box`. The file has the same
name, and that is how the two meet. What it draws is `UiFastFactCard`, and each
design has its own.

### 3. See what Drupal sends

There is no Drupal site here. A mock replays the answers a real LocalGov
Drupal site gave, and Druxt cannot tell the difference.

Open: nuxt.config.js

The "druxt" section points Druxt at the mock with this line, and Druxt sends
its requests there through the site's own address:

    baseUrl: backend

To see one of those answers, replace everything after the site's address
with:

    /jsonapi/node/localgov_services_landing

Each landing page has its title, its summary and links to the services on it.
Drupal sends the same for every design.

### 4. Start in another design

Open: designs/index.js

Swap this line:

    - const FIRST = 'govuk'
    + const FIRST = 'nldesign'

Save, then open the site in a private window. A new visitor now sees the Dutch
design first. In your own window the site stays with the design you last chose.

## Turning the bar off

The bar's buttons hide the notes and the components, and the browser remembers
it.

To have the site alone, open nuxt.config.js. The "druxtExample" section is
what the bar, the notes and the rest read. Put this in place of the whole
section:

    druxtExample: false,

The site draws none of them then. They come from the `@druxt/example-tools`
package, which every Druxt example shares.

## Where to go next

- The Druxt documentation: <https://druxtjs.org>
- The design systems: <https://design-system.service.gov.uk>,
  <https://nldesignsystem.nl>, <https://www.civictheme.io> and
  <https://www.designsystem.tech.gov.sg>
- This example's code: <https://github.com/druxt/druxt-example-localgov>
- README.md, in the file list, explains how the example is built.
