<!-- A notice across the top of the site, on one line, which a reader can open
     or hide. -->
<template>
  <div :class="['ct-alert', themeClass, `ct-alert--${type}`]" role="region" :aria-label="title">
    <div class="container">
      <div class="localgov-alert">
        <span class="ct-alert__icon"><CivicthemeIcon :symbol="icon" size="regular" /></span>
        <h2 class="ct-alert__title">{{ title }}</h2>
        <button
          type="button"
          :aria-label="`${more}: ${title}`"
          :aria-expanded="open ? 'true' : 'false'"
          @click="$emit('toggle')"
        >
          {{ more }}
        </button>
        <button v-if="canClose" type="button" :aria-label="`${$words.alert.hide}: ${title}`" @click="$emit('close')">
          {{ $words.alert.hide }}
        </button>
      </div>
      <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
      <div v-show="open" class="ct-alert__summary" @click="$followLink" v-html="html" />
    </div>
  </div>
</template>

<script>
import alert from '~/mixins/alert'

const ICONS = {
  information: 'information-mark',
  warning: 'exclamation-mark-2',
  error: 'exclamation-mark-1',
  success: 'megaphone',
}

export default {
  mixins: [alert],
  computed: {
    icon: ({ type }) => ICONS[type],
  },
}
</script>
