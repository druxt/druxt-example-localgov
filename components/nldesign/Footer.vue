<template>
  <footer class="localgov-nldesign-footer">
    <div class="localgov-nldesign-width">
      <div class="localgov-grid localgov-grid--3">
        <NldesignNavigation
          v-for="column in columns"
          :key="column.text"
          :title="column.text"
          :name="column.text"
          :items="column.below"
        />
        <slot name="links" />
      </div>
      <hr class="utrecht-separator" />
      <slot />
    </div>
  </footer>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    columns: { type: Array, default: () => [] },
  },
}
</script>
