<!-- The site's footer: columns of links, then a last line. -->
<template>
  <footer :class="['ct-footer', themeClass]">
    <div class="container ct-footer__middle">
      <div class="row">
        <div v-for="column in columns" :key="column.text" class="col-xxs-12 col-m-3">
          <CivicthemeNavigation
            :title="column.text"
            :name="column.text"
            :items="column.below"
            :theme="theme"
          />
        </div>
        <div v-if="$slots.links" class="col-xxs-12 col-m-3"><slot name="links" /></div>
      </div>
    </div>
    <div class="container ct-footer__bottom">
      <div class="row">
        <div class="col-xxs-12">
          <div class="ct-footer__bottom__content-bottom1"><slot /></div>
        </div>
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
