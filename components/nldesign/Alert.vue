<template>
  <div :class="`localgov-nldesign-alert localgov-nldesign-alert--${type}`" role="region" :aria-label="title">
    <div class="localgov-nldesign-width">
      <div class="localgov-alert">
        <LocalgovIcon name="information" />
        <h2 class="utrecht-heading-5">{{ title }}</h2>
        <button
          type="button"
          :aria-label="`${more}: ${title}`"
          :aria-expanded="open ? 'true' : 'false'"
          @click="$emit('toggle')"
        >
          {{ more }}
        </button>
        <button v-if="canClose" type="button" :aria-label="`${$words.alert.hide}: ${title}`" @click="$emit('close')">
          {{ $words.alert.hide }}
        </button>
      </div>
      <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
      <div v-show="open" class="utrecht-html localgov-text" @click="$followLink" v-html="html" />
    </div>
  </div>
</template>

<script>
import alert from '~/mixins/alert'

export default {
  mixins: [alert],
}
</script>
