<!-- A page in a list of them. -->
<template>
  <div class="kern-card">
    <div v-if="image" class="kern-card__media"><img :src="image.src" :alt="image.alt" /></div>
    <div class="kern-card__container">
      <component :is="`h${level}`" class="kern-title">
        <LocalgovAnchor
          v-if="to"
          :to="to"
          :new-window="newWindow"
          class="kern-link kern-link--no-visited-state"
          >{{ title }}</LocalgovAnchor
        >
        <template v-else>{{ title }}</template>
      </component>
      <p v-if="date" class="kern-body kern-body--small kern-body--muted">
        <time :datetime="date.iso">{{ date.text }}</time>
      </p>
      <p v-if="summary" class="kern-body kern-body--small">{{ summary }}</p>
      <slot />
      <KernTagList :tags="tags" />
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
