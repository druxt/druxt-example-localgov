<template>
  <div class="localgov-scroll">
    <table :class="[
        'utrecht-table utrecht-table--html-table',
        { 'localgov-nldesign-table--striped': striped },
      ]">
      <caption v-if="caption" class="utrecht-table__caption">
        {{
          caption
        }}
      </caption>
      <thead class="utrecht-table__header">
        <tr class="utrecht-table__row">
          <th
            v-for="(cell, index) in header"
            :key="index"
            scope="col"
            class="utrecht-table__header-cell"
          >
            {{ cell }}
          </th>
        </tr>
      </thead>
      <tbody class="utrecht-table__body">
        <tr v-for="(row, index) in rows" :key="index" class="utrecht-table__row">
          <td v-for="(cell, at) in row" :key="at" class="utrecht-table__cell">{{ cell }}</td>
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
