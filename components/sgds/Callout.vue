<template>
  <div class="localgov-sgds-callout">
    <SgdsHeading v-if="title" :level="level">{{ title }}</SgdsHeading>
    <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
    <div v-if="html" class="localgov-text" @click="$followLink" v-html="html" />
    <div v-if="!html" class="localgov-text"><slot /></div>
    <SgdsItemList v-slot="{ item, index }" :items="links">
      <SgdsButton
        :to="item.to"
        :text="item.text"
        :new-window="item.newWindow"
        :kind="index ? 'secondary' : 'primary'"
      />
    </SgdsItemList>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, default: '' },
    level: { type: Number, default: 2 },
    html: { type: String, default: '' },
    links: { type: Array, default: () => [] },
  },
}
</script>
