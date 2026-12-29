<!-- Cards in columns, on CivicTheme's grid, with a heading above them. Its List
     component has the same rows, for a list that fills the page. -->
<template>
  <div v-if="items.length" class="ct-list">
    <CivicthemeHeading v-if="title" :level="level">{{ title }}</CivicthemeHeading>
    <div class="row row--equal-heights-content row--vertically-spaced">
      <div v-for="(item, index) in items" :key="item.id || index" :class="column">
        <slot :item="item" :index="index" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    items: { type: Array, default: () => [] },
    title: { type: String, default: '' },
    level: { type: Number, default: 2 },
    columns: { type: Number, default: 3 },
  },
  computed: {
    column: ({ columns }) =>
      ({
        1: 'col-xxs-12',
        2: 'col-xxs-12 col-m-6',
        3: 'col-xxs-12 col-m-6 col-l-4',
        4: 'col-xxs-12 col-m-6 col-l-3',
      })[columns],
  },
}
</script>
