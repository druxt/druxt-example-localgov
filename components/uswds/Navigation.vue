<!-- A menu as a list of links, as the footer has them. -->
<template>
  <nav class="usa-footer__primary-content" :aria-label="name">
    <h2 v-if="title" class="usa-footer__primary-link">{{ title }}</h2>
    <ul class="usa-list usa-list--unstyled">
      <li v-for="item in items" :key="item.to" class="usa-footer__secondary-link">
        <UswdsLink :to="item.to" :text="item.text" />
      </li>
    </ul>
  </nav>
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
}
</script>
