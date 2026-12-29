<template>
  <div class="usa-summary-box">
    <div class="usa-summary-box__body">
      <component :is="`h${level}`" v-if="title" class="usa-summary-box__heading">{{ title }}</component>
      <UswdsBasicContent v-if="html" :html="html" />
      <div v-else class="usa-summary-box__text"><slot /></div>
      <UswdsItemList v-slot="{ item, index }" :items="links">
        <UswdsButton
          :to="item.to"
          :text="item.text"
          :new-window="item.newWindow"
          :kind="index ? 'secondary' : 'primary'"
        />
      </UswdsItemList>
    </div>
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
