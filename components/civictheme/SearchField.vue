<!-- CivicTheme's text field, with its button beside it. -->
<template>
  <form class="localgov-search" role="search" @submit.prevent="$emit('submit')">
    <label :class="['ct-label', themeClass]" :for="id">{{ label }}</label>
    <div class="localgov-search__row">
      <input
        :id="id"
        class="ct-textfield ct-theme-light"
        type="search"
        autocomplete="off"
        :value="value"
        @input="$emit('input', $event.target.value)"
      />
      <button
        type="submit"
        class="ct-button ct-theme-light ct-button--primary ct-button--button ct-button--regular"
        :aria-label="$words.find.go"
      >
        <CivicthemeIcon symbol="magnifier" class="ct-button__icon" />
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
