<!-- A guide's steps, across the page. On a phone they are one above another. -->
<template>
  <nav class="localgov-steps localgov-sgds-steps" :aria-label="title">
    <p class="localgov-sgds-hidden">{{ progress }}</p>
    <ol class="localgov-steps__list">
      <li
        v-for="({ current, done, text, to }, index) in steps"
        :key="to"
        :class="{ 'localgov-steps__step--done': done, 'localgov-steps__step--current': current }"
      >
        <span class="localgov-steps__mark" aria-hidden="true"
          ><LocalgovIcon v-if="done" name="tick" /><template v-else>{{ index + 1 }}</template></span
        >
        <div>
          <SgdsLink :to="to" :text="text" :aria-current="current ? 'step' : null" />
          <p v-if="done || current" class="localgov-sgds-small">
            {{ $words.steps[done ? 'done' : 'here'] }}
          </p>
        </div>
      </li>
    </ol>
  </nav>
</template>

<script>
import steps from '~/mixins/steps'

export default {
  mixins: [steps],
}
</script>
