<template>
  <nav v-if="items.length" class="localgov-govuk-side" :aria-label="title">
    <h2 class="govuk-heading-s">{{ title }}</h2>
    <ul class="govuk-list">
      <li
        v-for="item in items"
        :key="item.to"
        :class="{ 'localgov-govuk-side__current': item.to === $route.path }"
      >
        <NuxtLink
          :to="item.to"
          class="govuk-link govuk-link--no-underline"
          :aria-current="item.to === $route.path ? 'page' : null"
          >{{ item.text }}</NuxtLink
        >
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
}
</script>
