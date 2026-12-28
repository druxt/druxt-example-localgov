<template>
  <div :class="['ct-fast-fact-card', themeClass]">
    <div class="ct-fast-fact-card__title">{{ title }}</div>
    <CivicthemeParagraph :theme="theme" size="large" :html="html" class="ct-fast-fact-card__summary"
      ><slot
    /></CivicthemeParagraph>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    html: { type: String, default: '' },
  },
}
</script>
