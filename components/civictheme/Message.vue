<!-- A notice in a page. -->
<template>
  <div :class="['ct-message', themeClass, `ct-message--${type}`]">
    <div class="ct-message__inner">
      <div class="ct-message__icon"><CivicthemeIcon :symbol="icon" size="regular" /></div>
      <div class="ct-message__inner-wrapper">
        <div class="ct-message__title">
          <CivicthemeLink v-if="to" :to="to" :text="title" :theme="theme" />
          <template v-else>{{ title }}</template>
        </div>
        <CivicthemeParagraph v-if="$slots.default" :theme="theme" class="ct-message__content"
          ><slot
        /></CivicthemeParagraph>
      </div>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

const ICONS = {
  information: 'information-mark',
  warning: 'exclamation-mark-2',
  error: 'exclamation-mark-1',
  success: 'approve',
}

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    to: { type: String, default: '' },
    type: { type: String, default: 'information' },
  },
  computed: {
    icon: ({ type }) => ICONS[type],
  },
}
</script>
