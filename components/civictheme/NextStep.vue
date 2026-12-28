<template>
  <div :class="['ct-next-step', themeClass]">
    <div class="ct-next-step__wrapper">
      <div class="ct-next-step__inner">
        <CivicthemeHeading :level="2" :theme="theme" class="ct-next-step__title">
          <CivicthemeLink
            :to="to"
            :text="`Next: ${title}`"
            :theme="theme"
            icon="right-arrow-2"
            class="ct-next-step__title__link"
          />
        </CivicthemeHeading>
        <CivicthemeParagraph v-if="summary" :theme="theme" class="ct-next-step__content">{{
          summary
        }}</CivicthemeParagraph>
      </div>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    to: { type: String, required: true },
    summary: { type: String, default: '' },
  },
}
</script>
