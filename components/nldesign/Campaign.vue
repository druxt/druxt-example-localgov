<template>
  <div :class="['localgov-nldesign-campaign', `localgov-nldesign-campaign--${side}`]">
    <div>
      <NldesignHeading v-if="title" :level="level">{{ title }}</NldesignHeading>
      <NldesignParagraph v-if="html || $slots.default" :html="html"
        ><slot
      /></NldesignParagraph>
      <NldesignItemList v-slot="{ item, index }" :items="links">
        <NldesignButton
          :to="item.to"
          :text="item.text"
          :new-window="item.newWindow"
          :kind="index ? 'secondary' : 'primary'"
        />
      </NldesignItemList>
    </div>
    <slot name="media"><img v-if="image" :src="image.src" :alt="image.alt" /></slot>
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
    image: { type: Object, default: null },
    links: { type: Array, default: () => [] },
    side: { type: String, default: 'right' },
  },
}
</script>
