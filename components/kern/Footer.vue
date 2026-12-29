<template>
  <footer class="localgov-kern-footer">
    <div class="localgov-kern-width">
      <div class="localgov-grid localgov-grid--3">
        <KernNavigation
          v-for="column in columns"
          :key="column.text"
          :title="column.text"
          :name="column.text"
          :items="column.below"
        />
        <slot name="links" />
      </div>
      <hr class="kern-divider" />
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
