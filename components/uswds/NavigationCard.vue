<!-- A page in a list of them. -->
<template>
  <div class="usa-card">
    <div class="usa-card__container">
      <div class="usa-card__header">
        <component :is="`h${level}`" class="usa-card__heading">
          <UswdsLink v-if="to" :to="to" :text="title" :new-window="newWindow" />
          <template v-else>{{ title }}</template>
        </component>
      </div>
      <div v-if="image" class="usa-card__media">
        <div class="usa-card__img"><img :src="image.src" :alt="image.alt" /></div>
      </div>
      <div v-if="date || summary || $slots.default || tags.length" class="usa-card__body">
        <p v-if="date">
          <time :datetime="date.iso">{{ date.text }}</time>
        </p>
        <p v-if="summary">{{ summary }}</p>
        <slot />
        <UswdsTagList :tags="tags" />
      </div>
    </div>
  </div>
</template>

<script>
import card from '~/mixins/card'

export default {
  mixins: [card],
  props: {
    date: { type: Object, default: null },
    tags: { type: Array, default: () => [] },
  },
}
</script>
