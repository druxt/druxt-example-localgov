<!-- The kit's search: the big one over the front page's dark hero, and the small
     one in the header. -->
<template>
  <form
    :class="`usa-search usa-search--${theme === 'dark' ? 'big' : 'small'}`"
    role="search"
    @submit.prevent="$emit('submit')"
  >
    <label class="usa-sr-only" :for="id">{{ label }}</label>
    <input
      :id="id"
      class="usa-input"
      type="search"
      autocomplete="off"
      :placeholder="label"
      :value="value"
      @input="$emit('input', $event.target.value)"
    />
    <button type="submit" class="usa-button" :aria-label="$words.find.go">
      <span v-if="theme === 'dark'">{{ $words.find.go }}</span>
      <span v-else class="localgov-uswds-icon localgov-uswds-icon--search" aria-hidden="true" />
    </button>
  </form>
</template>

<script>
import search from '~/mixins/search'

export default {
  mixins: [search],
}
</script>
