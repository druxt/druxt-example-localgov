<!-- A list whose items an `item` slot draws. -->
<template>
  <ul
    v-if="items.length"
    :class="[
      'ct-item-list',
      `ct-item-list--${direction}`,
      `ct-item-list--${size}`,
      { 'ct-item-list--no-gap': noGap },
    ]"
  >
    <li v-for="(item, index) in items" :key="index" class="ct-item-list__item">
      <slot :item="item" :index="index" />
    </li>
  </ul>
</template>

<script>
export default {
  props: {
    items: { type: Array, default: () => [] },
    direction: { type: String, default: 'horizontal' },
    size: { type: String, default: 'regular' },
    noGap: { type: Boolean, default: false },
  },
}
</script>
