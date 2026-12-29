<template>
  <nav v-if="items.length" :class="['localgov-sgds-side', { 'localgov-contents': contents }]" :aria-label="title">
    <h2>{{ title }}</h2>
    <ul>
      <li v-for="item in items" :key="item.to">
        <LocalgovCurrentLink :to="item.to" :current="item.to === current ? currentKind : ''">{{
          item.text
        }}</LocalgovCurrentLink>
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
