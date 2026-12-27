<!-- GOV.UK Frontend draws its accordion only inside this class, which its own
     script sets. This component does that script's work, so it sets the class
     too, once it runs, and has the markup the script makes. -->
<template>
  <div :class="{ 'govuk-frontend-supported': ready }">
    <div class="govuk-accordion">
      <div
        v-for="(panel, index) in panels"
        :key="index"
        :class="['govuk-accordion__section', { 'govuk-accordion__section--expanded': open[index] }]"
      >
        <div class="govuk-accordion__section-header">
          <component :is="`h${level}`" class="govuk-accordion__section-heading">
            <button
              type="button"
              class="govuk-accordion__section-button"
              :aria-expanded="!ready || open[index] ? 'true' : 'false'"
              :aria-controls="`${id}-${index}`"
              @click="$set(open, index, !open[index])"
            >
              <span class="govuk-accordion__section-heading-text">
                <span class="govuk-accordion__section-heading-text-focus">{{ panel.title }}</span>
              </span>
              <span class="govuk-accordion__section-toggle" aria-hidden="true">
                <span class="govuk-accordion__section-toggle-focus">
                  <span
                    :class="[
                      'govuk-accordion-nav__chevron',
                      { 'govuk-accordion-nav__chevron--down': !open[index] },
                    ]"
                  />
                  <span class="govuk-accordion__section-toggle-text">{{
                    open[index] ? 'Hide' : 'Show'
                  }}</span>
                </span>
              </span>
            </button>
          </component>
        </div>
        <div :id="`${id}-${index}`" class="govuk-accordion__section-content">
          <GovukBasicContent :html="panel.html" />
        </div>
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
    level: { type: Number, default: 3 },
    panels: { type: Array, default: () => [] },
  },
  data: () => ({ open: [] }),
}
</script>
