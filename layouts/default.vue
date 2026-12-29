<!-- The frame around every page: LocalGov's alert banners, the header, the
     page, the footer, and the guide a reader follows. It stays as the pages
     change. Every Ui component is the chosen design's own, from
     its folder in components/. -->
<template>
  <div :class="$design.page">
    <!-- In a box of its own, so a new design does not move the bar below it: a
         button that moves loses the keyboard's focus. -->
    <div><UiSkipLink /></div>
    <DruxtExampleBar />
    <LocalgovAlerts />
    <UiHeader name="LocalGov Drupal" :menu="menu" />
    <main id="main-content" tabindex="-1">
      <Nuxt />
    </main>
    <UiFooter theme="dark" :columns="menu.filter(({ below }) => below)">
      <template #links
        ><DruxtMenu name="main" label="LocalGov Drupal" heading="LocalGov Drupal" theme="dark"
      /></template>
      <UiParagraph theme="dark" size="small"
        >LocalGov Drupal’s demo content, in the design of {{ $design.name }}, rendered by
        Druxt.</UiParagraph
      >
    </UiFooter>
    <LocalgovFollowedGuide />
  </div>
</template>

<script>
import { nodeLink } from '~/utils/localgov'

// The content types that are a service, the landing pages first.
const SERVICES = [
  'services_landing',
  'services_sublanding',
  'services_page',
  'step_by_step_overview',
  'guides_overview',
]

export default {
  // "Find a service" and the front page's tasks both use this list.
  provide() {
    return { services: () => this.pages }
  },

  data: () => ({ directories: [], pages: [], services: [] }),

  // Only the chosen design's stylesheet, as each one styles the whole page.
  head() {
    return { link: [{ hid: 'design', rel: 'stylesheet', href: this.$design.css }] }
  },

  // LocalGov's main menu only links to its own project, so the header lists
  // the site's services and directories, as Drupal has them.
  async fetch() {
    const [directories, services, ...others] = await Promise.all(
      ['directory', ...SERVICES].map(async (name) => {
        const type = `node--localgov_${name}`
        // Only what a link needs, as this is on every page.
        const fields = `fields[${type}]=title,path,drupal_internal__nid`
        // Drupal gives a long list a page at a time.
        const pages = await this.$druxt.getCollectionAll(type, `${fields}&sort=title`)
        const nodes = pages.flatMap((page) => (page || {}).data || [])
        return nodes.map((node) => ({
          ...nodeLink(node),
          id: node.attributes.drupal_internal__nid,
        }))
      })
    )
    Object.assign(this, { directories, pages: [...services, ...others.flat()], services })
  },

  computed: {
    menu: ({ directories, services }) => [
      { text: 'Services', below: services },
      { text: 'Directories', below: directories },
      { text: 'News', to: '/news' },
      { text: 'Events', to: '/events' },
    ],
  },
}
</script>
