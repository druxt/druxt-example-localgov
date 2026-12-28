<!-- A menu as a plain list of links, or as a line of them. -->
<template>
  <nav :class="`localgov-govuk-links localgov-govuk-links--${type}`" :aria-label="name">
    <h2 v-if="title" class="govuk-heading-m">{{ title }}</h2>
    <ul class="govuk-list">
      <li v-for="item in items" :key="item.to">
        <GovukLink :to="item.to" :text="item.text" :theme="type === 'inline' ? 'dark' : 'light'" />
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
