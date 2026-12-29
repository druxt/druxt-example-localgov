<!-- An item of the kit's collection, which is a list of news, events or places. -->
<template>
  <div class="usa-collection__item">
    <img v-if="image" class="usa-collection__img" :src="image.src" :alt="image.alt" />
    <div class="usa-collection__body">
      <component :is="`h${level}`" class="usa-collection__heading">
        <UswdsLink v-if="to" :to="to" :text="title" :new-window="newWindow" />
        <template v-else>{{ title }}</template>
      </component>
      <p v-if="date" class="usa-collection__description text-base-dark">
        <time :datetime="date.iso">{{ date.text }}</time>
      </p>
      <p v-if="summary" class="usa-collection__description">{{ summary }}</p>
      <slot />
      <UswdsTagList :tags="tags" />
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
