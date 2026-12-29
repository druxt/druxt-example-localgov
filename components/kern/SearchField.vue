<template>
  <form class="localgov-search kern-form-input" role="search" @submit.prevent="$emit('submit')">
    <label class="kern-label" :for="id">{{ label }}</label>
    <div class="localgov-search__row">
      <input
        :id="id"
        class="kern-form-input__input"
        type="search"
        autocomplete="off"
        :value="value"
        @input="$emit('input', $event.target.value)"
      />
      <button type="submit" class="kern-btn kern-btn--primary" :aria-label="$words.find.go">
        <span class="kern-icon kern-icon--search" aria-hidden="true" />
      </button>
    </div>
  </form>
</template>

<script>
import search from '~/mixins/search'

export default {
  mixins: [search],
}
</script>
