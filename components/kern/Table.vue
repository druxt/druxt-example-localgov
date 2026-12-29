<template>
  <div class="kern-table-responsive">
    <table :class="['kern-table', { 'kern-table--striped': striped }]">
      <caption v-if="caption" class="kern-title">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr class="kern-table__row">
          <th v-for="(cell, index) in header" :key="index" scope="col" class="kern-table__header">
            {{ cell }}
          </th>
        </tr>
      </thead>
      <tbody class="kern-table__body">
        <tr v-for="(row, index) in rows" :key="index" class="kern-table__row">
          <td v-for="(cell, at) in row" :key="at" class="kern-table__cell">{{ cell }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    caption: { type: String, default: '' },
    header: { type: Array, default: () => [] },
    rows: { type: Array, default: () => [] },
    striped: { type: Boolean, default: false },
  },
}
</script>
