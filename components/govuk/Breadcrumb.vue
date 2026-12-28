<template>
  <nav
    v-if="links.length > 1"
    class="govuk-breadcrumbs govuk-breadcrumbs--collapse-on-mobile"
    aria-label="Breadcrumb"
  >
    <ol class="govuk-breadcrumbs__list">
      <li v-for="(link, index) in links" :key="index" class="govuk-breadcrumbs__list-item">
        <NuxtLink v-if="index < links.length - 1" :to="link.to" class="govuk-breadcrumbs__link">{{
          link.text
        }}</NuxtLink>
        <span v-else aria-current="page">{{ link.text }}</span>
      </li>
    </ol>
  </nav>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    links: { type: Array, default: () => [] },
  },
}
</script>
