<template>
  <LocalgovAnchor
    v-if="to"
    :to="to"
    :new-window="newWindow"
    :class="`localgov-sgds-button localgov-sgds-button--${kind}`"
    >{{ text }}<span v-if="newWindow" class="localgov-sgds-hidden"> (opens in a new tab)</span></LocalgovAnchor
  >
  <button
    v-else
    type="button"
    :class="`localgov-sgds-button localgov-sgds-button--${kind}`"
    v-on="$listeners"
  >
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
}
</script>
