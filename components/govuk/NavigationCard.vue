<!-- TRY IT: step 1 of DEMO.md makes the title of every one of these cards bigger. -->
<template>
  <div :class="['localgov-govuk-card', { 'localgov-govuk-card--image': image }]">
    <img v-if="image" :src="image.src" :alt="image.alt" />
    <component :is="`h${level}`" class="govuk-heading-s">
      <LocalgovAnchor v-if="to" :to="to" :new-window="newWindow" class="govuk-link"
        >{{ title }}<template v-if="newWindow"> (opens in new tab)</template></LocalgovAnchor
      >
      <template v-else>{{ title }}</template>
    </component>
    <p v-if="date" class="govuk-body-s">
      <time :datetime="date.iso">{{ date.text }}</time>
    </p>
    <p v-if="summary" class="govuk-body">{{ summary }}</p>
    <slot />
    <GovukTagList :tags="tags" />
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
