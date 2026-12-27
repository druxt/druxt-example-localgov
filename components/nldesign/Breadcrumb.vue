<template>
  <nav v-if="links.length > 1" class="localgov-nldesign-trail" aria-label="Breadcrumb">
    <ol>
      <li v-for="(link, index) in links" :key="index">
        <NuxtLink
          v-if="index < links.length - 1"
          :to="link.to"
          class="utrecht-link utrecht-link--html-a"
          >{{ link.text }}</NuxtLink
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
