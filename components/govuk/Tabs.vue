<!-- GOV.UK Frontend draws its tabs only inside this class, which its own script
     sets. This component does that script's work, so it sets the class too, once it runs. -->
<template>
  <div :class="{ 'govuk-frontend-supported': ready }">
    <div class="govuk-tabs">
      <ul class="govuk-tabs__list" role="tablist">
        <li
          v-for="(panel, index) in panels"
          :key="index"
          :class="[
            'govuk-tabs__list-item',
            { 'govuk-tabs__list-item--selected': index === selected },
          ]"
          role="presentation"
        >
          <a
            :id="`${id}-${index}-tab`"
            ref="tabs"
            :href="`#${id}-${index}`"
            class="govuk-tabs__tab"
            role="tab"
            :aria-selected="index === selected ? 'true' : 'false'"
            :aria-controls="`${id}-${index}`"
            :tabindex="index === selected ? 0 : -1"
            @click.prevent="selected = index"
            @keydown.right.prevent="move(1)"
            @keydown.left.prevent="move(-1)"
            >{{ panel.title }}</a
          >
        </li>
      </ul>
      <div
        v-for="(panel, index) in panels"
        v-show="!ready || index === selected"
        :id="`${id}-${index}`"
        :key="index"
        class="govuk-tabs__panel"
        role="tabpanel"
        tabindex="0"
        :aria-labelledby="`${id}-${index}-tab`"
      >
        <GovukBasicContent :html="panel.html" />
      </div>
    </div>
  </div>
</template>

<script>
import panels from '~/mixins/panels'

export default {
  mixins: [panels],
  props: {
    id: { type: String, required: true },
    panels: { type: Array, default: () => [] },
  },
  data: () => ({ selected: 0 }),
  methods: {
    move(by) {
      this.selected = (this.selected + by + this.panels.length) % this.panels.length
      this.$refs.tabs[this.selected].focus()
    },
  },
}
</script>
