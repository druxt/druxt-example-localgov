<!-- A guide's steps, in order, with a tick on each one that is done. -->
<template>
  <nav class="localgov-steps localgov-nldesign-steps" :aria-label="title">
    <div class="localgov-steps__head">
      <NldesignHeading :level="3">{{ title }}</NldesignHeading>
      <p class="utrecht-paragraph utrecht-paragraph--small">{{ progress }}</p>
    </div>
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
          <NldesignLink :to="to" :text="text" :aria-current="current ? 'step' : null" />
          <p v-if="done || current" class="utrecht-paragraph utrecht-paragraph--small">{{ $words.steps[done ? 'done' : 'here'] }}</p>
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
