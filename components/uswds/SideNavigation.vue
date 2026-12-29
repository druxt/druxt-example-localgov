<!-- Links to the parts of a page, or to the pages beside it. The kit has one of
     its own for each. -->
<template>
  <div v-if="contents" class="usa-in-page-nav">
    <nav class="usa-in-page-nav__nav" :aria-label="title">
      <h2 class="usa-in-page-nav__heading">{{ title }}</h2>
      <ul class="usa-in-page-nav__list">
        <li v-for="{ text, to } in items" :key="to" class="usa-in-page-nav__item">
          <LocalgovCurrentLink
            :to="to"
            :class="['usa-in-page-nav__link', { 'usa-current': to === current }]"
            :current="to === current ? currentKind : ''"
            >{{ text }}</LocalgovCurrentLink
          >
        </li>
      </ul>
    </nav>
  </div>
  <nav v-else-if="items.length" class="localgov-uswds-side" :aria-label="title">
    <h2 class="font-heading-sm">{{ title }}</h2>
    <ul class="usa-sidenav">
      <li v-for="{ text, to } in items" :key="to" class="usa-sidenav__item">
        <LocalgovCurrentLink
          :to="to"
          :class="{ 'usa-current': to === current }"
          :current="to === current ? currentKind : ''"
          >{{ text }}</LocalgovCurrentLink
        >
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
