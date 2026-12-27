<template>
  <div :class="`localgov-nldesign-alert localgov-nldesign-alert--${type}`" role="region" :aria-label="title">
    <div class="localgov-nldesign-width">
      <div>
        <h2 class="utrecht-heading-4">{{ title }}</h2>
        <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
        <div class="utrecht-html localgov-text" @click="$followLink" v-html="html" />
      </div>
      <button
        v-if="canClose"
        type="button"
        class="utrecht-button utrecht-button--secondary-action"
        :aria-label="`Hide: ${title}`"
        @click="$emit('close')"
      >
        Hide
      </button>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    html: { type: String, default: '' },
    type: { type: String, default: 'information' },
    canClose: { type: Boolean, default: true },
  },
}
</script>
