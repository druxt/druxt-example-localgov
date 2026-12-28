<!-- The trail to the page. A narrow screen has only the page above. -->
<template>
  <nav v-if="links.length > 1" :class="['ct-breadcrumb', themeClass]" aria-label="Breadcrumb">
    <CivicthemeItemList :items="[parent]" class="ct-breadcrumb__links show-xxs-flex hide-m">
      <template #default="{ item }">
        <CivicthemeLink
          :to="item.to"
          :text="item.text"
          :theme="theme"
          icon="left-arrow"
          icon-before
          class="ct-breadcrumb__links__link"
        />
      </template>
    </CivicthemeItemList>
    <CivicthemeItemList :items="links" no-gap class="ct-breadcrumb__links hide-xxs show-m-flex">
      <template #default="{ item, index }">
        <span
          v-if="index === links.length - 1"
          class="ct-breadcrumb__links__link ct-breadcrumb__links__link--active"
          aria-current="location"
          >{{ item.text }}</span
        >
        <template v-else>
          <CivicthemeLink
            :to="item.to"
            :text="item.text"
            :theme="theme"
            class="ct-breadcrumb__links__link"
          />
          <CivicthemeIcon symbol="right-arrow-1" class="ct-breadcrumb__links__separator" />
        </template>
      </template>
    </CivicthemeItemList>
  </nav>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    links: { type: Array, default: () => [] },
  },
  computed: {
    parent: ({ links }) => links[links.length - 2],
  },
}
</script>
