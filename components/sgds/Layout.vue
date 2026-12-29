<!-- The body of a page. A guide's steps go across the page, over the body. What
     else a page has goes in a column beside it. -->
<template>
  <div class="localgov-sgds-width localgov-sgds-layout">
    <slot name="steps" />
    <div
      :class="{
        'localgov-sgds-layout__columns': $slots.sidebar,
        'localgov-sgds-layout__box': $slots.steps,
      }"
    >
      <div class="localgov-stack"><slot /></div>
      <aside v-if="$slots.sidebar" class="localgov-stack"><slot name="sidebar" /></aside>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
}
</script>
