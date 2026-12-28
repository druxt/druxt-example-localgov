<!-- Chips that narrow a list. Each is a link, so a filtered list has an address
     of its own, and the back button undoes a filter. -->
<template>
  <div v-if="items.length" :class="['ct-single-filter', themeClass]">
    <div class="ct-single-filter__title">{{ title }}</div>
    <div class="ct-single-filter__wrapper">
      <div class="ct-single-filter__items">
        <CivicthemeItemList :items="items" size="small" class="ct-single-filter__list">
          <template #default="{ item }">
            <NuxtLink
              :to="item.to"
              :class="[
                'ct-chip',
                themeClass,
                'ct-chip--link ct-chip--small',
                { active: item.selected },
              ]"
              :aria-current="item.selected ? 'true' : null"
            >
              <CivicthemeTextIcon
                :text="item.text"
                :icon="item.selected ? 'cancel' : ''"
                icon-class="ct-chip__dismiss"
              />
            </NuxtLink>
          </template>
        </CivicthemeItemList>
      </div>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, default: 'Filter results by:' },
    items: { type: Array, default: () => [] },
  },
}
</script>
