<!-- The frame around every page: LocalGov's alert banners, the header, the
     page, and the footer. Every Ui component is the chosen design's own, from
     its folder in components/. -->
<template>
  <div :class="$design.page">
    <!-- In a box of its own, so a new design does not move the bar below it: a
         button that moves loses the keyboard's focus. -->
    <div><UiSkipLink /></div>
    <DruxtExampleBar />
    <LocalgovAlerts />
    <UiHeader name="LocalGov Drupal" :menu="menu">
      <DruxtMenu name="main" label="LocalGov Drupal" kind="inline" variant="secondary" />
    </UiHeader>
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
  </div>
</template>

<script>
import { nodeLink } from '~/utils/localgov'

export default {
  data: () => ({ services: [], directories: [] }),

  // Only the chosen design's stylesheet, as each one styles the whole page.
  head() {
    return { link: [{ hid: 'design', rel: 'stylesheet', href: this.$design.css }] }
  },

  // LocalGov's main menu only links to its own project, so the header lists
  // the site's services and directories, as Drupal has them.
  async fetch() {
    const [services, directories] = await Promise.all(
      ['localgov_services_landing', 'localgov_directory'].map((type) =>
        this.$druxt.getCollection(`node--${type}`, 'sort=title')
      )
    )
    this.services = (services.data || []).map(nodeLink)
    this.directories = (directories.data || []).map(nodeLink)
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
