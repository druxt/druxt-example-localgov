<template>
  <LocalgovAnchor v-if="to" :to="to" :new-window="newWindow" :class="look"
    >{{ text }}<span v-if="newWindow" class="usa-sr-only"> (opens in a new tab)</span></LocalgovAnchor
  >
  <button v-else type="button" :class="look" v-on="$listeners">
    {{ text }}
  </button>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    to: { type: String, default: '' },
    text: { type: String, default: '' },
    kind: { type: String, default: 'primary' },
    newWindow: { type: Boolean, default: false },
    size: { type: String, default: 'regular' },
  },
  computed: {
    look: ({ kind }) => ['usa-button', { 'usa-button--outline': kind === 'secondary' }],
  },
}
</script>
