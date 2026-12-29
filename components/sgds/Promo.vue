<template>
  <div class="localgov-sgds-promo">
    <SgdsHeading :level="level">{{ title }}</SgdsHeading>
    <SgdsParagraph v-if="html || $slots.default" :html="html"><slot /></SgdsParagraph>
    <SgdsButton
      v-if="link"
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
