<template>
  <LocalgovAnchor :to="to" :new-window="newWindow" class="usa-link"
    >{{ text }}<span v-if="newWindow" class="usa-sr-only"> (opens in a new tab)</span
    ><span v-else-if="external" class="usa-sr-only"> (another site)</span></LocalgovAnchor
  >
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    to: { type: String, default: '' },
    text: { type: String, required: true },
    active: { type: Boolean, default: false },
    newWindow: { type: Boolean, default: false },
  },
  computed: {
    external: ({ $links, to }) => $links.isExternal(to),
  },
}
</script>
