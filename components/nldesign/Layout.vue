<!-- The body of a page, with a column beside it when there is something to put there. -->
<template>
  <div
    :class="[
      'localgov-nldesign-width',
      'localgov-nldesign-layout',
      { 'localgov-nldesign-layout--sidebar': $slots.sidebar || $slots.steps },
    ]"
  >
    <div class="localgov-stack"><slot /></div>
    <aside v-if="$slots.sidebar || $slots.steps" class="localgov-stack">
        <slot name="steps" /><slot name="sidebar" />
      </aside>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
}
</script>
