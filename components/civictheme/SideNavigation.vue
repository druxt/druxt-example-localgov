<!-- The pages of a section, beside each of them. -->
<template>
  <nav v-if="items.length" :class="['ct-side-navigation', themeClass]" :aria-label="title">
    <CivicthemeHeading :theme="theme" class="ct-side-navigation__title">{{
      title
    }}</CivicthemeHeading>
    <ul :class="['ct-menu', 'ct-menu--level-0', 'ct-side-navigation__menu', themeClass]">
      <li
        v-for="item in items"
        :key="item.to"
        :class="[
          'ct-menu__item',
          'ct-menu__item--level-0',
          { 'ct-menu__item--active-trail': item.to === current },
        ]"
      >
        <CivicthemeLink
          :to="item.to"
          :text="item.text"
          :theme="theme"
          :active="item.to === current"
          :aria-current="item.to === current ? 'page' : null"
          class="ct-menu__item__link"
        />
      </li>
    </ul>
  </nav>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    items: { type: Array, default: () => [] },
  },
  computed: {
    current: ({ $route }) => $route.path,
  },
}
</script>
