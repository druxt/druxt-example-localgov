<!-- A menu: a plain list, links in a line, or a line whose items open a
     drawer with the links below them. -->
<template>
  <div
    :class="[
      'ct-navigation',
      themeClass,
      `ct-navigation--${type}`,
      variant && `ct-navigation--${variant}`,
    ]"
  >
    <CivicthemeHeading v-if="title" :theme="theme" class="ct-navigation__title">{{
      title
    }}</CivicthemeHeading>
    <nav class="ct-navigation__items" :aria-label="name">
      <ul :class="['ct-menu', 'ct-menu--level-0', 'ct-navigation__menu', themeClass]">
        <li
          v-for="(item, index) in items"
          :key="index"
          :class="[
            'ct-menu__item',
            'ct-menu__item--level-0',
            {
              'ct-menu__item--has-children ct-navigation__has-dropdown': opens(item),
              'ct-menu__item--active-trail': active(item),
            },
          ]"
          :data-collapsible="opens(item) ? '' : null"
          :data-collapsible-collapsed="opens(item) && open !== index ? '' : null"
          @focusout="leave(index, $event)"
          @keydown.esc="dismiss"
        >
          <template v-if="opens(item)">
            <a
              href="#"
              role="button"
              :class="['ct-link', themeClass, 'ct-menu__item__link']"
              :aria-expanded="open === index ? 'true' : 'false'"
              data-collapsible-trigger
              :data-collapsible-trigger-collapsed="open === index ? null : ''"
              @click.prevent="open = open === index ? null : index"
              @keydown.space.prevent="open = open === index ? null : index"
            >
              <CivicthemeTextIcon
                :text="item.text"
                icon="down-arrow-1"
                icon-class="ct-collapsible__icon"
              />
            </a>
            <div
              v-show="open === index"
              class="ct-menu__sub-menu__wrapper ct-menu__sub-menu__wrapper--level-1"
              data-collapsible-panel
            >
              <ul class="ct-menu ct-menu__sub-menu ct-menu--level-1 container">
                <li
                  v-for="child in item.below"
                  :key="child.to"
                  class="ct-menu__item ct-menu__item--level-1"
                >
                  <CivicthemeLink
                    :to="child.to"
                    :text="child.text"
                    :theme="theme"
                    class="ct-menu__item__link"
                  />
                </li>
              </ul>
            </div>
          </template>
          <CivicthemeLink
            v-else
            :to="item.to"
            :text="item.text"
            :theme="theme"
            class="ct-menu__item__link"
          />
        </li>
      </ul>
    </nav>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    items: { type: Array, default: () => [] },
    name: { type: String, required: true },
    title: { type: String, default: '' },
    type: { type: String, default: 'none' },
    variant: { type: String, default: '' },
  },
  data: () => ({ open: null }),
  watch: {
    $route() {
      this.open = null
    },
  },
  mounted() {
    document.addEventListener('click', this.outside)
  },
  beforeDestroy() {
    document.removeEventListener('click', this.outside)
  },
  methods: {
    opens(item) {
      return this.type === 'drawer' && !!(item.below || []).length
    },
    active(item) {
      return [item, ...(item.below || [])].some(
        ({ to }) => to && (this.$route.path === to || this.$route.path.startsWith(`${to}/`))
      )
    },
    outside({ target }) {
      if (!this.$el.contains(target)) this.open = null
    },
    /** Closes the open drawer, and goes back to the button that opened it. */
    dismiss({ currentTarget }) {
      if (this.open === null) return
      this.open = null
      currentTarget.querySelector('[aria-expanded]').focus()
    },
    /** Closes a drawer once the keyboard has moved past it. */
    leave(index, { currentTarget, relatedTarget }) {
      if (relatedTarget && this.open === index && !currentTarget.contains(relatedTarget))
        this.open = null
    },
  },
}
</script>
