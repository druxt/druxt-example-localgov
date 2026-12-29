<!-- The council's name, its menu and a button to find a service, on one line. The
     band that Singapore's government sites have over it is theirs alone, so it
     is not here. -->
<template>
  <header class="localgov-sgds-header">
    <div class="localgov-sgds-width localgov-sgds-header__inner">
      <NuxtLink to="/" class="localgov-name">{{ name }}</NuxtLink>
      <button
        type="button"
        class="localgov-sgds-button localgov-sgds-button--secondary"
        aria-controls="find-panel"
        :aria-expanded="finding ? 'true' : 'false'"
        @click="find"
      >
        <LocalgovIcon name="search" /><span>{{ $words.find.button }}</span>
      </button>
      <button
        type="button"
        class="localgov-sgds-button localgov-sgds-button--secondary localgov-sgds-header__menu"
        :aria-expanded="shown ? 'true' : 'false'"
        @click="shown = !shown"
      >
        <LocalgovIcon name="menu" /><span>{{ $words.menu }}</span>
      </button>
      <nav :class="['localgov-sgds-nav', { 'localgov-sgds-nav--closed': !shown }]" aria-label="Main">
        <ul>
          <li
            v-for="(item, index) in menu"
            :key="item.text"
            :class="{ 'localgov-sgds-nav__active': active(item) }"
            @focusout="leave(index, $event)"
            @keydown.esc="dismiss"
          >
            <template v-if="item.below">
              <button
                type="button"
                :aria-expanded="open === index ? 'true' : 'false'"
                @click="toggle(index)"
              >
                {{ item.text }}<LocalgovIcon name="down" />
              </button>
              <ul v-show="open === index" class="localgov-sgds-nav__panel">
                <li v-for="child in item.below" :key="child.to">
                  <SgdsLink :to="child.to" :text="child.text" />
                </li>
              </ul>
            </template>
            <NuxtLink v-else :to="item.to">{{ item.text }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
    <div v-show="finding" id="find-panel" class="localgov-panel" @keydown.esc="stopFinding">
      <div class="localgov-sgds-width">
        <LocalgovFindService id="find" :label="$words.find.question" />
      </div>
    </div>
  </header>
</template>

<script>
import finder from '~/mixins/finder'
import menu from '~/mixins/menu'

export default {
  mixins: [finder, menu],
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
