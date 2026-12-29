<template>
  <section
    :class="`usa-site-alert usa-site-alert--${type === 'error' ? 'emergency' : 'info'} usa-site-alert--slim`"
    :aria-label="title"
  >
    <div class="usa-alert">
      <div class="usa-alert__body">
        <div class="localgov-uswds-alert">
          <h2>{{ title }}</h2>
          <button
            type="button"
            class="usa-button usa-button--unstyled"
            :aria-label="`${more}: ${title}`"
            :aria-expanded="open ? 'true' : 'false'"
            @click="$emit('toggle')"
          >
            {{ more }}
          </button>
          <button
            v-if="canClose"
            type="button"
            class="usa-button usa-button--unstyled"
            :aria-label="`${$words.alert.hide}: ${title}`"
            @click="$emit('close')"
          >
            {{ $words.alert.hide }}
          </button>
        </div>
        <UswdsBasicContent v-show="open" :html="html" />
      </div>
    </div>
  </section>
</template>

<script>
import alert from '~/mixins/alert'

export default {
  mixins: [alert],
}
</script>
