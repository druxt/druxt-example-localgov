<!-- The pages of a section, beside each of them, or the parts of a page. -->
<template>
  <nav v-if="items.length" :class="['ct-side-navigation', themeClass, { 'localgov-contents': contents }]" :aria-label="title">
    <CivicthemeHeading :theme="theme" class="ct-side-navigation__title">{{
      title
    }}</CivicthemeHeading>
    <ul :class="['ct-menu', 'ct-menu--level-0', 'ct-side-navigation__menu', themeClass]">
      <li
        v-for="item in items"
        :key="item.to"
        :class="[
          'ct-menu__item',
          'ct-menu__item--level-0',
          { 'ct-menu__item--active-trail': item.to === current },
        ]"
      >
        <LocalgovCurrentLink
          :to="item.to"
          :current="item.to === current ? currentKind : ''"
          :class="[
            'ct-menu__item__link ct-link',
            themeClass,
            { 'ct-link--active': item.to === current },
          ]"
          ><CivicthemeTextIcon :text="item.text"
        /></LocalgovCurrentLink>
      </li>
    </ul>
  </nav>
</template>

<script>
import contents from '~/mixins/contents'

export default {
  mixins: [contents],
}
</script>
