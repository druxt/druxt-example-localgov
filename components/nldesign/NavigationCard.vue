<!-- A page in a list of them. -->
<template>
  <!-- TRY IT: step 1 of DEMO.md changes the title on every one of these cards. -->
  <div :class="['localgov-nldesign-card', { 'localgov-nldesign-card--image': image }]">
    <img v-if="image" :src="image.src" :alt="image.alt" />
    <div class="localgov-nldesign-card__words">
      <component :is="`h${level}`" class="utrecht-heading-4">
        <LocalgovAnchor
          v-if="to"
          :to="to"
          :new-window="newWindow"
          class="utrecht-link utrecht-link--html-a"
          >{{ title
          }}<span v-if="newWindow" class="localgov-nldesign-hidden">
            (opens in a new tab)</span
          ></LocalgovAnchor
        >
        <template v-else>{{ title }}</template>
      </component>
      <p v-if="date" class="utrecht-paragraph utrecht-paragraph--small">
        <time :datetime="date.iso">{{ date.text }}</time>
      </p>
      <p v-if="summary" class="utrecht-paragraph">{{ summary }}</p>
      <slot />
      <NldesignTagList :tags="tags" />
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
