<!-- Words beside a picture or a video. -->
<template>
  <div :class="['ct-campaign', themeClass, `ct-campaign--image-${side}`]">
    <div class="row">
      <div class="col-xxs-12 col-m-6 ct-flex-align-self-center">
        <div class="ct-campaign__inner">
          <CivicthemeHeading
            v-if="title"
            :level="level"
            :theme="theme"
            class="ct-campaign__title"
            >{{ title }}</CivicthemeHeading
          >
          <CivicthemeParagraph :theme="theme" :html="html" class="ct-campaign__content"
            ><slot
          /></CivicthemeParagraph>
          <CivicthemeItemList
            :items="links"
            class="ct-campaign__links ct-item-list--horizontal-middle"
          >
            <template #default="{ item, index }">
              <CivicthemeButton
                :to="item.to"
                :text="item.text"
                :new-window="item.newWindow"
                :theme="theme"
                :kind="index ? 'secondary' : 'primary'"
              />
            </template>
          </CivicthemeItemList>
        </div>
      </div>
      <div :class="['col-xxs-12 col-m-6 first', side === 'right' ? 'last-m' : 'first-m']">
        <slot name="media">
          <div v-if="image" class="ct-campaign__image">
            <img :src="image.src" :alt="image.alt" class="ct-image" />
          </div>
        </slot>
      </div>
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
    image: { type: Object, default: null },
    links: { type: Array, default: () => [] },
    side: { type: String, default: 'right' },
  },
}
</script>
