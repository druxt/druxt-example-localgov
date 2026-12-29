<template>
  <div
    :class="[
      'ct-subject-card',
      themeClass,
      { 'ct-subject-card--with-image': image, 'ct-subject-card--card-clickable': to },
    ]"
  >
    <div class="ct-subject-card__content">
      <div v-if="image" class="ct-subject-card__image">
        <img :src="image.src" :alt="image.alt" class="ct-image" />
      </div>
      <component :is="`h${level}`" class="ct-subject-card__title">
        <LocalgovAnchor
          v-if="to"
          :to="to"
          :new-window="newWindow"
          class="ct-subject-card__title-link"
          >{{ title
          }}<span v-if="newWindow" class="ct-visually-hidden">
            (opens in a new tab)</span
          ></LocalgovAnchor
        >
        <template v-else>{{ title }}</template>
      </component>
    </div>
  </div>
</template>

<script>
import card from '~/mixins/card'

export default { mixins: [card] }
</script>
