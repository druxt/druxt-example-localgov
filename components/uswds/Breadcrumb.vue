<template>
  <nav v-if="links.length > 1" class="usa-breadcrumb" aria-label="Breadcrumb">
    <ol class="usa-breadcrumb__list">
      <li v-for="(link, index) in links" :key="index" class="usa-breadcrumb__list-item">
        <NuxtLink v-if="index < links.length - 1" :to="link.to" class="usa-breadcrumb__link"
          ><span>{{ link.text }}</span></NuxtLink
        >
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
