<!-- A guide's steps, as KERN's list of tasks: each one has a badge with how it stands. -->
<template>
  <nav class="kern-task-list localgov-kern-steps" :aria-label="title">
    <KernHeading :level="3">{{ title }}</KernHeading>
    <div class="kern-progress">
      <p id="steps-progress" class="kern-body kern-body--small kern-body--muted">{{ progress }}</p>
      <progress aria-labelledby="steps-progress" :value="count" :max="steps.length" />
    </div>
    <ol class="kern-task-list__list">
      <li v-for="(step, index) in steps" :key="step.to" class="kern-task-list__item">
        <span class="kern-number" aria-hidden="true">{{ index + 1 }}</span>
        <div class="kern-task-list__title">
          <KernLink :to="step.to" :text="step.text" :aria-current="step.current ? 'step' : null" />
        </div>
        <div class="kern-task-list__status">
          <span :class="`kern-badge kern-badge--small kern-badge--${badge(step)}`"
            ><span class="kern-label kern-label--small">{{ $words.steps[state(step)] }}</span></span
          >
        </div>
      </li>
    </ol>
  </nav>
</template>

<script>
import steps from '~/mixins/steps'

const BADGES = { done: 'success', here: 'info' }

export default {
  mixins: [steps],
  computed: {
    count: ({ steps }) => steps.filter(({ done }) => done).length,
  },
  methods: {
    state: ({ current, done }) => (done && 'done') || (current && 'here') || 'todo',
    badge(step) {
      return BADGES[this.state(step)] || 'plain'
    },
  },
}
</script>
