<!-- The menu on a narrow screen: a button, and a panel over the page. -->
<template>
  <div>
    <CivicthemeButton
      kind=""
      icon="bars"
      size="small"
      text="Menu"
      :theme="theme"
      class="ct-mobile-navigation-trigger"
      :aria-expanded="open ? 'true' : 'false'"
      data-flyout-open-trigger
      @click="show"
    />
    <div
      :class="['ct-mobile-navigation', panelClass]"
      data-flyout
      data-flyout-direction="right"
      :data-flyout-expanded="open ? '' : null"
      @keydown.esc="hide"
      @keydown.tab="wrap"
    >
      <div ref="panel" data-flyout-panel class="ct-mobile-navigation__panel" tabindex="-1">
        <div :class="['ct-mobile-navigation-close', panelClass]">
          <CivicthemeButton
            kind="tertiary"
            size="small"
            text="Close"
            icon="close"
            :theme="panelTheme"
            class="ct-mobile-navigation-close__button"
            data-flyout-close-all-trigger
            @click="hide"
          />
        </div>
        <nav class="ct-mobile-navigation__top-menu-wrapper" aria-label="Menu">
          <ul
            :class="['ct-menu', 'ct-menu--level-0', 'ct-mobile-navigation__top-menu', panelClass]"
          >
            <li v-for="item in links" :key="item.to" class="ct-menu__item ct-menu__item--level-0">
              <CivicthemeLink
                :to="item.to"
                :text="item.text"
                :theme="panelTheme"
                class="ct-menu__item__link"
              />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    items: { type: Array, default: () => [] },
    panelTheme: { type: String, default: 'dark' },
  },
  data: () => ({ open: false }),
  computed: {
    links: ({ items }) => items.flatMap((item) => (item.below ? item.below : [item])),
    panelClass: ({ panelTheme }) => `ct-theme-${panelTheme}`,
  },
  watch: {
    $route() {
      this.open = false
    },
  },
  methods: {
    async show() {
      this.open = true
      await this.$nextTick()
      this.$refs.panel.focus()
    },
    /** Keeps the keyboard in the open panel, which covers the page. */
    wrap(event) {
      const parts = [...this.$refs.panel.querySelectorAll('a, button')]
      const [first, last] = [parts[0], parts[parts.length - 1]]
      const at = document.activeElement
      const leaving = event.shiftKey ? [first, this.$refs.panel].includes(at) : at === last
      if (!leaving) return
      event.preventDefault()
      ;(event.shiftKey ? last : first).focus()
    },
    hide() {
      this.open = false
      this.$el.querySelector('button').focus()
    },
  },
}
</script>
