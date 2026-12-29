<!-- A page in a list of them. -->
<template>
  <div class="localgov-sgds-card">
    <img v-if="image" :src="image.src" :alt="image.alt" />
    <div class="localgov-sgds-card__words">
      <component :is="`h${level}`">
        <LocalgovAnchor
          v-if="to"
          :to="to"
          :new-window="newWindow"
         
          >{{ title }}</LocalgovAnchor
        >
        <template v-else>{{ title }}</template>
      </component>
      <p v-if="date" class="localgov-sgds-small">
        <time :datetime="date.iso">{{ date.text }}</time>
      </p>
      <p v-if="summary" class="localgov-sgds-small">{{ summary }}</p>
      <slot />
      <SgdsTagList :tags="tags" />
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
