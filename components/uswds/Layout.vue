<!-- The body of a page, with a column beside it for what else the page has. The
     body of a step opens in the list of steps, so Steps.vue draws it there. -->
<template>
  <div v-if="$slots.steps" class="grid-container localgov-uswds-layout">
    <slot name="steps" />
  </div>
  <div
    v-else
    :class="[
      'grid-container localgov-uswds-layout',
      { 'localgov-uswds-layout--columns': $slots.sidebar },
    ]"
  >
    <div class="localgov-stack"><slot /></div>
    <aside v-if="$slots.sidebar" class="localgov-stack"><slot name="sidebar" /></aside>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  // Steps.vue draws the body of a step.
  provide() {
    return { stepBody: () => this.$slots.default }
  },
}
</script>
