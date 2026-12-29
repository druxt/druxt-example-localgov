<template>
  <div
    :class="[
      'ct-event-card',
      themeClass,
      { 'ct-event-card--with-image': image, 'ct-event-card--card-clickable': to },
    ]"
  >
    <div v-if="image" class="ct-event-card__image">
      <img :src="image.src" :alt="image.alt" class="ct-image" />
    </div>
    <div class="ct-event-card__content">
      <div v-if="date" class="ct-event-card__date">
        <CivicthemeTag :theme="theme" kind="secondary" icon="calendar-2"
          ><time :datetime="date.iso">{{ date.text }}</time></CivicthemeTag
        >
      </div>
      <component :is="`h${level}`" class="ct-event-card__title">
        <LocalgovAnchor v-if="to" :to="to" :new-window="newWindow" class="ct-event-card__title-link"
          >{{ title
          }}<span v-if="newWindow" class="ct-visually-hidden">
            (opens in a new tab)</span
          ></LocalgovAnchor
        >
        <template v-else>{{ title }}</template>
      </component>
      <CivicthemeParagraph v-if="location" :theme="theme" class="ct-event-card__location">{{
        location
      }}</CivicthemeParagraph>
      <CivicthemeParagraph v-if="summary" :theme="theme" no-margin class="ct-event-card__summary">{{
        summary
      }}</CivicthemeParagraph>
      <div v-if="tags.length || to" class="ct-event-card__tags">
        <CivicthemeTagList :theme="theme" :tags="tags" />
        <div v-if="to" class="ct-event-card__link-graphic">
          <CivicthemeIcon symbol="right-arrow-2" size="regular" />
        </div>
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
    location: { type: String, default: '' },
    tags: { type: Array, default: () => [] },
  },
}
</script>
