<template>
  <div :class="['localgov-uswds-campaign', `localgov-uswds-campaign--${side}`]">
    <div class="localgov-uswds-campaign__words">
      <UswdsHeading v-if="title" :level="level">{{ title }}</UswdsHeading>
      <UswdsParagraph v-if="html || $slots.default" :html="html"><slot /></UswdsParagraph>
      <UswdsItemList v-slot="{ item, index }" :items="links">
        <UswdsButton
          class="usa-button--big"
          :to="item.to"
          :text="item.text"
          :new-window="item.newWindow"
          :kind="index ? 'secondary' : 'primary'"
        />
      </UswdsItemList>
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
