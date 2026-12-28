<!-- A notice across the top of the site, which a reader can close. -->
<template>
  <div :class="['ct-alert', themeClass, `ct-alert--${type}`]" role="region" :aria-label="title">
    <div class="container">
      <div class="row">
        <div class="ct-alert__title col-xxs-12 col-m-4 col-l-3">
          <span class="ct-alert__icon"><CivicthemeIcon :symbol="icon" size="regular" /></span>
          {{ title }}
        </div>
        <div class="ct-alert__summary col-xxs-12 col-m-8 col-l-9">
          <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
          <div @click="$followLink" v-html="html" />
          <CivicthemeButton
            v-if="canClose"
            kind="tertiary"
            icon="close"
            :theme="theme"
            class="ct-alert__dismiss-button"
            :aria-label="`Hide: ${title}`"
            @click="$emit('close')"
          />
        </div>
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
  success: 'megaphone',
}

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    html: { type: String, default: '' },
    type: { type: String, default: 'information' },
    canClose: { type: Boolean, default: true },
  },
  computed: {
    icon: ({ type }) => ICONS[type],
  },
}
</script>
