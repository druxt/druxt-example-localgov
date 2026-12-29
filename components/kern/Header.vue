<!-- The council's name, its menu and a button to find a service, on one line.
     KERN's own header is for government sites alone, so it is not here. -->
<template>
  <header class="localgov-kern-header">
    <div class="localgov-kern-width localgov-kern-header__inner">
      <NuxtLink to="/" class="localgov-name">{{ name }}</NuxtLink>
      <button
        type="button"
        class="kern-btn kern-btn--secondary"
        aria-controls="find-panel"
        :aria-expanded="finding ? 'true' : 'false'"
        @click="find"
      >
        <span class="kern-icon kern-icon--search" aria-hidden="true" />
        <span class="kern-label">{{ $words.find.button }}</span>
      </button>
      <button
        type="button"
        class="kern-btn kern-btn--secondary localgov-kern-header__menu"
        :aria-expanded="shown ? 'true' : 'false'"
        @click="shown = !shown"
      >
        <span class="kern-icon kern-icon--dehaze" aria-hidden="true" />
        <span class="kern-label">{{ $words.menu }}</span>
      </button>
      <nav :class="['localgov-kern-nav', { 'localgov-kern-nav--closed': !shown }]" aria-label="Main">
        <ul class="kern-nav">
          <li
            v-for="(item, index) in menu"
            :key="item.text"
            @focusout="leave(index, $event)"
            @keydown.esc="dismiss"
          >
            <template v-if="item.below">
              <button
                type="button"
                :class="['kern-nav__link', { 'kern-nav__link--current': active(item) }]"
                :aria-expanded="open === index ? 'true' : 'false'"
                @click="toggle(index)"
              >
                <span class="kern-label">{{ item.text }}</span>
                <span class="kern-icon kern-icon--arrow-down" aria-hidden="true" />
              </button>
              <ul v-show="open === index" class="localgov-kern-nav__panel">
                <li v-for="child in item.below" :key="child.to">
                  <KernLink :to="child.to" :text="child.text" />
                </li>
              </ul>
            </template>
            <NuxtLink
              v-else
              :to="item.to"
              :class="['kern-nav__link', { 'kern-nav__link--current': active(item) }]"
              ><span class="kern-label">{{ item.text }}</span></NuxtLink
            >
          </li>
        </ul>
      </nav>
    </div>
    <div v-show="finding" id="find-panel" class="localgov-panel" @keydown.esc="stopFinding">
      <div class="localgov-kern-width">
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
