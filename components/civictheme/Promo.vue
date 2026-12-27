<template>
  <div :class="['ct-promo', themeClass, 'ct-promo--with-background']">
    <div class="ct-promo__wrapper">
      <div class="ct-promo__inner">
        <CivicthemeHeading :level="level" :theme="theme" class="ct-promo__title">{{
          title
        }}</CivicthemeHeading>
        <CivicthemeParagraph
          v-if="$slots.default || html"
          :theme="theme"
          :html="html"
          class="ct-promo__content"
          ><slot
        /></CivicthemeParagraph>
      </div>
      <div v-if="link" class="ct-promo__links">
        <CivicthemeButton
          :to="link.to"
          :text="link.text"
          :new-window="link.newWindow"
          :theme="theme"
          kind="secondary"
          size="large"
          class="ct-promo__button"
        />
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
    level: { type: Number, default: 2 },
    html: { type: String, default: '' },
    link: { type: Object, default: null },
  },
}
</script>
