<template>
  <div class="localgov-scroll">
    <table :class="['govuk-table', { 'localgov-govuk-table--striped': striped }]">
      <caption v-if="caption" class="govuk-table__caption govuk-table__caption--m">
        {{
          caption
        }}
      </caption>
      <thead class="govuk-table__head">
        <tr class="govuk-table__row">
          <th v-for="(cell, index) in header" :key="index" scope="col" class="govuk-table__header">
            {{ cell }}
          </th>
        </tr>
      </thead>
      <tbody class="govuk-table__body">
        <tr v-for="(row, index) in rows" :key="index" class="govuk-table__row">
          <td v-for="(cell, at) in row" :key="at" class="govuk-table__cell">{{ cell }}</td>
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
