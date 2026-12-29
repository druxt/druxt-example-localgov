<template>
  <div
    :class="[
      'ct-promo-card',
      themeClass,
      { 'ct-promo-card--with-image': image, 'ct-promo-card--card-clickable': to },
    ]"
  >
    <div v-if="image" class="ct-promo-card__image">
      <img :src="image.src" :alt="image.alt" class="ct-image" />
    </div>
    <div class="ct-promo-card__content">
      <div v-if="date" class="ct-promo-card__date">
        <CivicthemeTag :theme="theme" kind="tertiary"
          ><time :datetime="date.iso">{{ date.text }}</time></CivicthemeTag
        >
      </div>
      <component :is="`h${level}`" class="ct-promo-card__title">
        <LocalgovAnchor v-if="to" :to="to" :new-window="newWindow" class="ct-promo-card__title-link"
          >{{ title
          }}<span v-if="newWindow" class="ct-visually-hidden">
            (opens in a new tab)</span
          ></LocalgovAnchor
        >
        <template v-else>{{ title }}</template>
      </component>
      <CivicthemeParagraph v-if="summary" :theme="theme" no-margin class="ct-promo-card__summary">{{
        summary
      }}</CivicthemeParagraph>
      <div v-if="tags.length || to" class="ct-promo-card__tags">
        <CivicthemeTagList :theme="theme" :tags="tags" />
        <div v-if="to" class="ct-promo-card__link-graphic">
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
    tags: { type: Array, default: () => [] },
  },
}
</script>
