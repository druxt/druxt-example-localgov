<template>
  <footer class="govuk-footer">
    <div class="govuk-width-container">
      <div class="localgov-grid localgov-grid--3">
        <GovukNavigation
          v-for="column in columns"
          :key="column.text"
          :title="column.text"
          :name="column.text"
          :items="column.below"
        />
        <slot name="links" />
      </div>
      <hr class="govuk-footer__section-break" />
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
