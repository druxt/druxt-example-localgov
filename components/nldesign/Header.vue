<!-- The council's name, then a bar of links. -->
<template>
  <header class="localgov-nldesign-header">
    <div class="localgov-nldesign-width localgov-nldesign-header__inner">
      <NuxtLink to="/" class="localgov-name">{{ name }}</NuxtLink>
      <button
        type="button"
        class="utrecht-button utrecht-button--secondary-action"
        aria-controls="find-panel"
        :aria-expanded="finding ? 'true' : 'false'"
        @click="find"
      >
        <LocalgovIcon name="search" /><span>{{ $words.find.button }}</span>
      </button>
      <button
        type="button"
        class="utrecht-button utrecht-button--secondary-action localgov-nldesign-header__menu"
        :aria-expanded="shown ? 'true' : 'false'"
        @click="shown = !shown"
      >
        <LocalgovIcon name="menu" /><span>{{ $words.menu }}</span>
      </button>
    </div>
    <nav :class="['localgov-nldesign-nav', { 'localgov-nldesign-nav--closed': !shown }]" aria-label="Main">
      <ul class="localgov-nldesign-width">
        <li
          v-for="(item, index) in menu"
          :key="item.text"
          :class="{ 'localgov-nldesign-nav__active': active(item) }"
          @focusout="leave(index, $event)"
          @keydown.esc="dismiss"
        >
          <template v-if="item.below">
            <button
              type="button"
              :aria-expanded="open === index ? 'true' : 'false'"
              @click="toggle(index)"
            >
              {{ item.text }}
            </button>
            <ul v-show="open === index" class="localgov-nldesign-nav__panel">
              <li v-for="child in item.below" :key="child.to">
                <NldesignLink :to="child.to" :text="child.text" />
              </li>
            </ul>
          </template>
          <NuxtLink v-else :to="item.to">{{ item.text }}</NuxtLink>
        </li>
      </ul>
    </nav>
    <div v-show="finding" id="find-panel" class="localgov-panel" @keydown.esc="stopFinding">
      <div class="localgov-nldesign-width">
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
