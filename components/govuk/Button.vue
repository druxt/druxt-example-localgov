<template>
  <LocalgovAnchor
    v-if="to"
    :to="to"
    :new-window="newWindow"
    :class="['govuk-button', { 'govuk-button--secondary': kind !== 'primary' }]"
    >{{ text }}<template v-if="newWindow"> (opens in new tab)</template></LocalgovAnchor
  >
  <button v-else type="button" class="govuk-button" v-on="$listeners">{{ text }}</button>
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
