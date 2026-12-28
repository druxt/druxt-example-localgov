<!-- The site's header: a line of small links, then the site's name beside its
     main navigation. -->
<template>
  <header :class="['ct-header', themeClass]">
    <div v-if="$slots.default" class="ct-header__top hide-xxs show-m">
      <div class="container">
        <div class="row">
          <div class="col-xxs-12">
            <div class="ct-header__content-top3"><slot /></div>
          </div>
        </div>
      </div>
    </div>
    <div class="ct-header__middle">
      <div class="container">
        <div class="row row--no-wrap">
          <div class="col col--no-grow">
            <div class="ct-header__content-middle2">
              <NuxtLink to="/" class="localgov-name">{{ name }}</NuxtLink>
            </div>
          </div>
          <div class="col">
            <div class="ct-header__content-middle3">
              <CivicthemeNavigation
                class="hide-xxs show-m"
                name="Main"
                type="drawer"
                variant="primary"
                :theme="theme"
                :items="menu"
              />
              <CivicthemeMobileNavigation class="hide-m" :theme="theme" :items="menu" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    name: { type: String, required: true },
    menu: { type: Array, default: () => [] },
  },
}
</script>
