<template>
  <div
    :class="[
      'ct-navigation-card',
      themeClass,
      {
        'ct-navigation-card--with-image': image,
        'ct-navigation-card--with-link ct-navigation-card--card-clickable': to,
      },
    ]"
  >
    <div v-if="image" class="ct-navigation-card__image">
      <img :src="image.src" :alt="image.alt" class="ct-image" />
    </div>
    <div class="ct-navigation-card__content">
      <component :is="`h${level}`" class="ct-navigation-card__title">
        <LocalgovAnchor
          v-if="to"
          :to="to"
          :new-window="newWindow"
          class="ct-navigation-card__title-link"
          >{{ title
          }}<span v-if="newWindow" class="ct-visually-hidden">
            (opens in a new tab)</span
          ></LocalgovAnchor
        >
        <template v-else>{{ title }}</template>
      </component>
      <CivicthemeParagraph
        v-if="summary"
        :theme="theme"
        no-margin
        class="ct-navigation-card__summary"
        >{{ summary }}</CivicthemeParagraph
      >
      <slot />
      <div v-if="to" class="ct-navigation-card__tags">
        <div class="ct-navigation-card__link-graphic">
          <CivicthemeIcon symbol="right-arrow-2" size="regular" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import card from '~/mixins/card'

export default { mixins: [card] }
</script>
