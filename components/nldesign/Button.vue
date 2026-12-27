<template>
  <LocalgovAnchor
    v-if="to"
    :to="to"
    :new-window="newWindow"
    :class="[
      'utrecht-button-link utrecht-button-link--html-a',
      `utrecht-button-link--${kind === 'primary' ? 'primary' : 'secondary'}-action`,
    ]"
    >{{ text
    }}<svg v-if="newWindow" class="localgov-nldesign-new" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 1h8v8M11 1 1 11" fill="none" stroke="currentColor" stroke-width="2" /></svg
    ><span v-if="newWindow" class="localgov-nldesign-hidden"> (opens in a new tab)</span></LocalgovAnchor
  >
  <button
    v-else
    type="button"
    class="utrecht-button utrecht-button--primary-action"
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
