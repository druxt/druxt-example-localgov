<!-- LocalGov's alert banners for the page a reader is on. Drupal sends them
     all, each with the paths it is for. Each has one line, and opens to say
     more. A reader who hides one does not see it again until the browser is
     closed. -->
<template>
  <div>
    <UiAlert
      v-for="{ attributes, id } in shown"
      :key="id"
      :title="attributes.title"
      :html="(attributes.short_description || {}).processed"
      :type="kind(attributes.type_of_alert)"
      :can-close="!attributes.remove_hide_link"
      :open="opened === id"
      theme="dark"
      @toggle="opened = opened === id ? '' : id"
      @close="close(attributes.token)"
    />
  </div>
</template>

<script>
import { alertShows, alertType } from '~/utils/localgov'

const KEY = 'localgov-alerts-closed'

export default {
  data: () => ({ alerts: [], closed: [], opened: '' }),
  async fetch() {
    // This is asked once for a visit, so nothing would use a copy in Druxt's
    // store, and every page the server sends would carry it a second time.
    const { data } = await this.$druxt.getCollection(
      'localgov_alert_banner--localgov_alert_banner',
      '',
      this.$route.meta.langcode
    )
    this.alerts = data || []
  },
  computed: {
    // The front page is a node with an address of its own, and a banner names
    // it by either.
    paths: ({ $route, $store }) => {
      const { path } = $route
      const { route } = $store.state.druxtRouter || {}
      return [path, path === '/' && (route || {}).resolvedPath].filter(Boolean)
    },
    shown: ({ alerts, closed, paths }) =>
      alerts.filter(
        ({ attributes: { token, visibility } }) =>
          !closed.includes(token) &&
          alertShows(visibility, paths, paths[0] === '/')
      ),
  },
  mounted() {
    try {
      this.closed = JSON.parse(sessionStorage.getItem(KEY)) || []
    } catch {
      // The browser keeps nothing for this site, so every banner shows.
    }
  },
  methods: {
    kind: alertType,
    close(token) {
      this.closed.push(token)
      try {
        sessionStorage.setItem(KEY, JSON.stringify(this.closed))
      } catch {
        // It stays closed until the page is loaded again.
      }
    },
  },
}
</script>
