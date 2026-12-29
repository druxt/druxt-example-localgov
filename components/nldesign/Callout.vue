<template>
  <div class="localgov-nldesign-callout">
    <NldesignHeading v-if="title" :level="level">{{ title }}</NldesignHeading>
    <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
    <div v-if="html" class="utrecht-html localgov-text" @click="$followLink" v-html="html" />
    <div v-if="!html" class="utrecht-html localgov-text"><slot /></div>
    <NldesignItemList v-slot="{ item, index }" :items="links">
      <NldesignButton
        :to="item.to"
        :text="item.text"
        :new-window="item.newWindow"
        :kind="index ? 'secondary' : 'primary'"
      />
    </NldesignItemList>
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
