<template>
  <footer class="localgov-sgds-footer">
    <div class="localgov-sgds-width">
      <div class="localgov-grid localgov-grid--3">
        <SgdsNavigation
          v-for="column in columns"
          :key="column.text"
          :title="column.text"
          :name="column.text"
          :items="column.below"
        />
        <slot name="links" />
      </div>
      <hr />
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
