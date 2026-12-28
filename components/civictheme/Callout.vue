<template>
  <div :class="['ct-callout', themeClass]">
    <div class="ct-callout__wrapper">
      <div class="ct-callout__inner">
        <CivicthemeHeading v-if="title" :level="level" :theme="theme" class="ct-callout__title">{{
          title
        }}</CivicthemeHeading>
        <CivicthemeParagraph :theme="theme" :html="html" no-margin class="ct-callout__content"
          ><slot
        /></CivicthemeParagraph>
      </div>
      <CivicthemeItemList :items="links" size="small" class="ct-callout__links">
        <template #default="{ item, index }">
          <CivicthemeButton
            :to="item.to"
            :text="item.text"
            :theme="theme"
            :new-window="item.newWindow"
            :kind="index ? 'secondary' : 'primary'"
          />
        </template>
      </CivicthemeItemList>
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
