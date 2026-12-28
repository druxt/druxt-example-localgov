<template>
  <LocalgovAnchor
    :to="to"
    :new-window="newWindow"
    :class="[
      'govuk-link',
      { 'govuk-link--inverse': theme === 'dark', 'govuk-link--no-visited-state': active },
    ]"
    >{{ text }}<template v-if="newWindow"> (opens in new tab)</template
    ><span v-else-if="external" class="govuk-visually-hidden"> (another site)</span></LocalgovAnchor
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
