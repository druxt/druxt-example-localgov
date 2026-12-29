<template>
  <div :class="`localgov-kern-alert localgov-kern-alert--${type}`" role="region" :aria-label="title">
    <div class="localgov-kern-width">
      <div class="localgov-alert">
        <span class="kern-icon kern-icon--info" aria-hidden="true" />
        <h2 class="kern-title kern-title--small">{{ title }}</h2>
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
      <div v-show="open" class="localgov-text" @click="$followLink" v-html="html" />
    </div>
  </div>
</template>

<script>
import alert from '~/mixins/alert'

export default {
  mixins: [alert],
}
</script>
