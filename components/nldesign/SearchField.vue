<template>
  <form class="localgov-search" role="search" @submit.prevent="$emit('submit')">
    <label class="utrecht-form-label" :for="id">{{ label }}</label>
    <div class="localgov-search__row">
      <input
        :id="id"
        class="utrecht-textbox utrecht-textbox--html-input"
        type="search"
        autocomplete="off"
        :value="value"
        @input="$emit('input', $event.target.value)"
      />
      <button type="submit" class="utrecht-button utrecht-button--primary-action" :aria-label="$words.find.go">
        <LocalgovIcon name="search" />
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
