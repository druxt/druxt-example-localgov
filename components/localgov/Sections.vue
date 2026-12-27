<!-- An editor's paragraphs, in the columns Layout Paragraphs put them in.
     Druxt draws each one with the wrapper of its type, in
     components/druxt/entity/paragraph/. -->
<template>
  <div class="localgov-sections">
    <div v-for="{ paragraph, layout, regions } in tree" :key="paragraph.id">
      <DruxtEntity v-if="!layout" :type="paragraph.type" :uuid="paragraph.id" :value="paragraph" />
      <div v-else class="localgov-columns">
        <div
          v-for="column in columns(layout)"
          :key="column.region"
          :class="`localgov-columns__${column.size}`"
        >
          <DruxtEntity
            v-for="child in regions[column.region] || []"
            :key="child.id"
            :type="child.type"
            :uuid="child.id"
            :value="child"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { sections } from '~/utils/localgov'

// How much of the row each region of a layout has.
const COLUMNS = {
  layout_onecol: { content: 'full' },
  layout_twocol: { top: 'full', first: 'half', second: 'half', bottom: 'full' },
  layout_threecol_33_34_33: {
    top: 'full',
    first: 'third',
    second: 'third',
    third: 'third',
    bottom: 'full',
  },
}

export default {
  props: {
    paragraphs: { type: Array, default: () => [] },
  },
  computed: {
    tree: ({ paragraphs }) => sections(paragraphs),
  },
  methods: {
    columns: (layout) =>
      Object.entries(COLUMNS[layout] || COLUMNS.layout_onecol).map(([region, size]) => ({
        region,
        size,
      })),
  },
}
</script>
