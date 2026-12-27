<!-- The council's name, then GOV.UK's service navigation. -->
<template>
  <header class="localgov-govuk-header">
    <div class="localgov-govuk-header__top">
      <div class="govuk-width-container localgov-govuk-header__inner">
        <NuxtLink to="/" class="localgov-name">{{ name }}</NuxtLink>
        <slot />
      </div>
    </div>
    <div class="govuk-service-navigation">
      <div class="govuk-width-container">
        <nav aria-label="Main">
          <button
            type="button"
            class="govuk-service-navigation__toggle govuk-js-service-navigation-toggle localgov-govuk-header__menu"
            :aria-expanded="shown ? 'true' : 'false'"
            @click="shown = !shown"
          >
            Menu
          </button>
          <ul
            :class="[
              'govuk-service-navigation__list',
              { 'localgov-govuk-header__list--closed': !shown },
            ]"
          >
            <li
              v-for="(item, index) in menu"
              :key="item.text"
              :class="[
                'govuk-service-navigation__item',
                { 'govuk-service-navigation__item--active': active(item) },
              ]"
              @focusout="leave(index, $event)"
              @keydown.esc="open = null"
            >
              <template v-if="item.below">
                <button
                  type="button"
                  class="govuk-service-navigation__link localgov-govuk-header__open"
                  :aria-expanded="open === index ? 'true' : 'false'"
                  @click="toggle(index)"
                >
                  {{ item.text }}
                </button>
                <ul v-show="open === index" class="govuk-list localgov-govuk-header__panel">
                  <li v-for="child in item.below" :key="child.to">
                    <GovukLink :to="child.to" :text="child.text" />
                  </li>
                </ul>
              </template>
              <NuxtLink v-else :to="item.to" class="govuk-service-navigation__link">{{
                item.text
              }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<script>
import menu from '~/mixins/menu'

export default {
  mixins: [menu],
  props: {
    name: { type: String, required: true },
    menu: { type: Array, default: () => [] },
  },
  data: () => ({ shown: false }),
  watch: {
    $route() {
      this.shown = false
    },
  },
}
</script>
