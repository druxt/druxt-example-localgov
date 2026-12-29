<!-- "Find a service": the services whose names have the words a reader types, as
     links. The layout has the list from Drupal, so the search needs no request
     of its own. -->
<template>
  <div class="localgov-find">
    <UiSearchField :id="id" v-model="words" :label="label" :theme="theme" @submit="go" />
    <div :class="['localgov-find__box', { 'localgov-find__box--open': words.trim() }]">
      <p class="localgov-find__status" role="status">{{ status }}</p>
      <ul v-if="found.length">
        <li v-for="{ text, to } in found.slice(0, 5)" :key="to"><UiLink :to="to" :text="text" /></li>
      </ul>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'
import { withWords } from '~/utils/localgov'

export default {
  mixins: [theme],
  inject: ['services'],
  props: {
    id: { type: String, required: true },
    label: { type: String, required: true },
  },
  data: () => ({ words: '' }),
  computed: {
    found() {
      return withWords(this.services(), this.words)
    },
    status: ({ $words, found, words }) => {
      if (!words.trim()) return ''
      return found.length ? $words.find.found(found.length) : $words.find.none
    },
  },
  watch: {
    $route() {
      this.words = ''
    },
  },
  methods: {
    /** The search button, and Enter, go to the first one. */
    go() {
      if (this.found.length) this.$router.push(this.found[0].to)
    },
  },
}
</script>
