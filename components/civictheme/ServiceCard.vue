<!-- A service, with the pages below it. -->
<template>
  <div :class="['ct-service-card', themeClass]">
    <div class="ct-service-card__content">
      <CivicthemeHeading :level="level" :theme="theme" class="ct-service-card__title">
        <LocalgovAnchor v-if="to" :to="to" class="ct-service-card__title-link">{{
          title
        }}</LocalgovAnchor>
        <template v-else>{{ title }}</template>
      </CivicthemeHeading>
      <CivicthemeItemList :items="links" direction="vertical" class="ct-service-card__links">
        <template #default="{ item }"
          ><CivicthemeLink :to="item.to" :text="item.text" :new-window="item.newWindow" :theme="theme"
        /></template>
      </CivicthemeItemList>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    to: { type: String, default: '' },
    links: { type: Array, default: () => [] },
    level: { type: Number, default: 3 },
  },
}
</script>
