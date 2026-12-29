<template>
  <div class="usa-table-container--scrollable" tabindex="0">
    <table :class="['usa-table', { 'usa-table--striped': striped }]">
      <caption v-if="caption">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr>
          <th v-for="(cell, index) in header" :key="index" scope="col">{{ cell }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in rows" :key="index">
          <td v-for="(cell, at) in row" :key="at">{{ cell }}</td>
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
