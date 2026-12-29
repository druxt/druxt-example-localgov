<!-- The site's header: its name beside its main navigation, and "Find a
     service". -->
<template>
  <header :class="['ct-header', themeClass]">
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
              <button
                type="button"
                class="ct-button ct-theme-light ct-button--secondary ct-button--button ct-button--small localgov-header-find"
                aria-controls="find-panel"
                :aria-expanded="finding ? 'true' : 'false'"
                @click="find"
              >
                <CivicthemeIcon symbol="magnifier" class="ct-button__icon" />
                <span>{{ $words.find.button }}</span>
              </button>
              <CivicthemeMobileNavigation class="hide-m" :theme="theme" :items="menu" />
            </div>
          </div>
        </div>
      </div>
      <div v-show="finding" id="find-panel" class="localgov-panel" @keydown.esc="stopFinding">
        <div class="container">
          <LocalgovFindService id="find" :label="$words.find.question" />
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import finder from '~/mixins/finder'
import theme from '~/mixins/theme'

export default {
  mixins: [finder, theme],
  props: {
    name: { type: String, required: true },
    menu: { type: Array, default: () => [] },
  },
}
</script>
