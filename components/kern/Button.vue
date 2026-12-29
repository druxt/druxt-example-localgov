<template>
  <LocalgovAnchor v-if="to" :to="to" :new-window="newWindow" :class="`kern-btn kern-btn--${kind}`"
    ><span class="kern-label">{{ text }}</span
    ><span
      v-if="newWindow"
      class="kern-icon kern-icon--open-in-new kern-icon--small"
      aria-hidden="true"
    /><span v-if="newWindow" class="kern-sr-only"> (opens in a new tab)</span></LocalgovAnchor
  >
  <button v-else type="button" :class="`kern-btn kern-btn--${kind}`" v-on="$listeners">
    <span class="kern-label">{{ text }}</span>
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
}
</script>
