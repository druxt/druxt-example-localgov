<template>
  <LocalgovAnchor
    :to="to"
    :new-window="newWindow"
    class="kern-link kern-link--no-visited-state"
    >{{ text
    }}<span
      v-if="newWindow"
      class="kern-icon kern-icon--open-in-new kern-icon--small"
      aria-hidden="true"
    /><span v-if="newWindow" class="kern-sr-only"> (opens in a new tab)</span
    ><span v-else-if="external" class="kern-sr-only"> (another site)</span></LocalgovAnchor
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
