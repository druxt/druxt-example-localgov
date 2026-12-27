<template>
  <div class="localgov-govuk-promo">
    <GovukHeading :level="level">{{ title }}</GovukHeading>
    <GovukParagraph v-if="html || $slots.default" :html="html"><slot /></GovukParagraph>
    <LocalgovAnchor
      v-if="link"
      :to="link.to"
      :new-window="link.newWindow"
      class="govuk-button govuk-button--inverse"
      >{{ link.text }}<template v-if="link.newWindow"> (opens in new tab)</template></LocalgovAnchor
    >
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    level: { type: Number, default: 2 },
    html: { type: String, default: '' },
    link: { type: Object, default: null },
  },
}
</script>
