<template>
  <LocalgovAnchor
    :to="to"
    :new-window="newWindow"
    :class="['utrecht-link utrecht-link--html-a', { 'utrecht-link--current': active }]"
    >{{ text
    }}<svg v-if="newWindow" class="localgov-nldesign-new" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 1h8v8M11 1 1 11" fill="none" stroke="currentColor" stroke-width="2" /></svg
    ><span v-if="newWindow" class="localgov-nldesign-hidden"> (opens in a new tab)</span
    ><span v-else-if="external" class="localgov-nldesign-hidden"> (another site)</span></LocalgovAnchor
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
