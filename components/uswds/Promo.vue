<template>
  <div class="usa-dark-background localgov-uswds-dark localgov-uswds-promo">
    <UswdsHeading :level="level">{{ title }}</UswdsHeading>
    <UswdsParagraph v-if="html || $slots.default" :html="html"><slot /></UswdsParagraph>
    <UswdsButton
      v-if="link"
      class="usa-button--inverse"
      :to="link.to"
      :text="link.text"
      :new-window="link.newWindow"
      kind="secondary"
    />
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
