<!-- A guide's steps, in the kit's process list. The step a reader is on is open in
     the list, so its title there is the page's own. -->
<template>
  <section class="localgov-steps localgov-uswds-guide" :aria-label="title">
    <div class="localgov-uswds-guide__title">
      <p class="text-base-dark">{{ title }}</p>
      <p class="font-heading-2xl">{{ guide }}</p>
      <div class="usa-step-indicator usa-step-indicator--no-labels">
        <ol class="usa-step-indicator__segments" aria-hidden="true">
          <li
            v-for="{ current, done, to } in steps"
            :key="to"
            :class="[
              'usa-step-indicator__segment',
              {
                'usa-step-indicator__segment--complete': done && !current,
                'usa-step-indicator__segment--current': current,
              },
            ]"
          />
        </ol>
        <div v-if="here" class="usa-step-indicator__header">
          <p class="usa-step-indicator__heading">
            <span class="usa-step-indicator__heading-counter"
              ><span class="usa-sr-only">Step </span
              ><span class="usa-step-indicator__current-step">{{ steps.indexOf(here) + 1 }}</span>
              <span class="usa-step-indicator__total-steps">of {{ steps.length }}</span></span
            >
            <span class="usa-step-indicator__heading-text">{{ here.text }}</span>
          </p>
        </div>
      </div>
      <p class="text-base-dark">{{ progress }}</p>
    </div>
    <ol class="usa-process-list">
      <li
        v-for="{ current, done, summary, text, to } in steps"
        :key="to"
        :class="['usa-process-list__item', { 'is-done': done, 'is-here': current }]"
        :aria-current="current ? 'step' : null"
      >
        <h1 v-if="current" class="usa-process-list__heading">{{ text }}</h1>
        <p v-else class="usa-process-list__heading"><UswdsLink :to="to" :text="text" /></p>
        <p v-if="done" class="localgov-uswds-state">
          <span class="localgov-uswds-icon localgov-uswds-icon--done" aria-hidden="true" />{{ $words.steps.done }}
        </p>
        <p v-else-if="current" class="localgov-uswds-state">{{ $words.steps.here }}</p>
        <StepBody v-if="current" />
        <p v-else-if="summary">{{ summary }}</p>
      </li>
    </ol>
  </section>
</template>

<script>
import steps from '~/mixins/steps'

export default {
  components: {
    /** What the page says, from Layout.vue. */
    StepBody: {
      functional: true,
      inject: ['stepBody'],
      render: (h, { injections }) => h('div', { class: 'localgov-stack' }, injections.stepBody()),
    },
  },
  mixins: [steps],
  computed: {
    here: ({ steps }) => steps.find(({ current }) => current),
  },
}
</script>
