<template>
  <nav v-if="items.length" :class="['localgov-govuk-side', { 'localgov-contents': contents }]" :aria-label="title">
    <h2 class="govuk-heading-s">{{ title }}</h2>
    <ul class="govuk-list">
      <li
        v-for="item in items"
        :key="item.to"
        :class="{ 'localgov-govuk-side__current': item.to === current }"
      >
        <LocalgovCurrentLink
          :to="item.to"
          class="govuk-link govuk-link--no-underline"
          :current="item.to === current ? currentKind : ''"
          >{{ item.text }}</LocalgovCurrentLink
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
