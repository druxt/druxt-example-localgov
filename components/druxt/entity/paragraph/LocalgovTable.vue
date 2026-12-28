<template>
  <UiTable
    :caption="table.caption"
    :header="table.header"
    :rows="table.rows"
    :striped="attributes.localgov_table_theme === 'striped'"
  />
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default {
  mixins: [paragraph],
  computed: {
    /** Drupal numbers the rows, and keeps the caption beside them. */
    table: ({ attributes }) => {
      const { caption, value } = attributes.localgov_table || {}
      const rows = Object.entries(value || {})
        .filter(([key]) => /^\d+$/.test(key))
        .map(([, row]) => Object.values(row))
      return { caption, header: rows[0] || [], rows: rows.slice(1) }
    },
  },
}
</script>
