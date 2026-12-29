<!-- The kit's big footer. The identifier that federal sites have below it is theirs
     alone, so it is not here. -->
<template>
  <footer class="usa-footer usa-footer--big">
    <div class="grid-container usa-footer__return-to-top"><a href="#top">Return to top</a></div>
    <div class="usa-footer__primary-section">
      <div class="grid-container">
        <div class="localgov-grid localgov-grid--3">
          <UswdsNavigation
            v-for="column in columns"
            :key="column.text"
            :title="column.text"
            :name="column.text"
            :items="column.below"
          />
          <slot name="links" />
        </div>
      </div>
    </div>
    <div class="usa-footer__secondary-section">
      <div class="grid-container">
        <p class="usa-footer__logo-heading">LocalGov Drupal</p>
        <p>This is a demo site. It is not a government website.</p>
        <slot />
      </div>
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
