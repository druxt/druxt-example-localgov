<!-- One of CivicTheme's icons, by name. It is decoration: the words beside it
     say what it means. -->
<template>
  <!-- eslint-disable vue/no-v-html -- the kit's own drawing, read by modules/civictheme.js -->
  <svg
    v-if="shapes"
    :class="['ct-icon', size && `ct-icon--size-${size}`]"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    v-html="shapes"
  />
</template>

<script>
export default {
  props: {
    symbol: { type: String, required: true },
    size: { type: String, default: '' },
  },
  computed: {
    shapes: ({ $civicthemeIcons, symbol }) => $civicthemeIcons[symbol],
  },
}
</script>
