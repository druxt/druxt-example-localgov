<!-- The kit's extended header: the council's name and a search on one line, and
     the menu below them. The banner that federal sites have over it is theirs
     alone, so it is not here. -->
<template>
  <header class="usa-header usa-header--extended">
    <div :class="['usa-overlay', { 'is-visible': shown }]" @click="hide" />
    <div class="usa-navbar">
      <div class="usa-logo">
        <NuxtLink to="/" class="usa-logo__text">{{ name }}</NuxtLink>
      </div>
      <button
        type="button"
        class="usa-menu-btn"
        :aria-expanded="shown ? 'true' : 'false'"
        @click="show"
      >
        {{ $words.menu }}
      </button>
    </div>
    <nav
      ref="nav"
      :class="['usa-nav', { 'is-visible': shown }]"
      aria-label="Main"
      @keydown.esc="hide"
      @keydown.tab="wrap"
    >
      <div class="usa-nav__inner">
        <button type="button" class="usa-nav__close" aria-label="Close" @click="hide">
          <span class="localgov-uswds-icon localgov-uswds-icon--close" aria-hidden="true" />
        </button>
        <ul class="usa-nav__primary usa-accordion">
          <li
            v-for="(item, index) in menu"
            :key="item.text"
            class="usa-nav__primary-item"
            @focusout="leave(index, $event)"
            @keydown.esc="escape"
          >
            <template v-if="item.below">
              <button
                type="button"
                :class="['usa-accordion__button usa-nav__link', { 'usa-current': active(item) }]"
                :aria-expanded="open === index ? 'true' : 'false'"
                @click="toggle(index)"
              >
                <span>{{ item.text }}</span>
              </button>
              <ul v-show="open === index" class="usa-nav__submenu">
                <li v-for="child in item.below" :key="child.to" class="usa-nav__submenu-item">
                  <NuxtLink :to="child.to">{{ child.text }}</NuxtLink>
                </li>
              </ul>
            </template>
            <NuxtLink
              v-else
              :to="item.to"
              :class="['usa-nav-link', { 'usa-current': active(item) }]"
              ><span>{{ item.text }}</span></NuxtLink
            >
          </li>
        </ul>
        <!-- The front page has a search of its own. -->
        <div v-if="$route.path !== '/'" class="usa-nav__secondary">
          <LocalgovFindService id="find" :label="$words.find.button" />
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
import menu from '~/mixins/menu'

export default {
  mixins: [menu],
  props: {
    name: { type: String, required: true },
    menu: { type: Array, default: () => [] },
  },
  /** Whether a narrow screen shows the menu, which is a panel over the page there. */
  data: () => ({ shown: false }),
  watch: {
    $route() {
      this.shown = false
    },
  },
  mounted() {
    this.wide = window.matchMedia('(min-width: 64em)')
    this.wide.addEventListener('change', this.reset)
  },
  beforeDestroy() {
    this.wide.removeEventListener('change', this.reset)
  },
  methods: {
    /** On a wide screen the menu is part of the page, so it holds no keyboard. */
    reset() {
      this.shown = false
    },
    async show() {
      this.shown = true
      await this.$nextTick()
      this.$refs.nav.querySelector('button').focus()
    },
    hide() {
      if (!this.shown) return
      this.shown = false
      this.$el.querySelector('.usa-menu-btn').focus()
    },
    /** Escape closes what is open below a link first, and then the panel. */
    escape(event) {
      if (this.open === null) return
      event.stopPropagation()
      this.dismiss(event)
    },
    /** Keeps the keyboard in the open panel, which covers the page. */
    wrap(event) {
      if (!this.shown) return
      const parts = [...this.$refs.nav.querySelectorAll('a, button, input')].filter(
        (part) => part.getClientRects().length
      )
      const [first, last] = [parts[0], parts[parts.length - 1]]
      if (document.activeElement !== (event.shiftKey ? first : last)) return
      event.preventDefault()
      ;(event.shiftKey ? last : first).focus()
    },
  },
}
</script>
