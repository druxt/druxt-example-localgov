// The step-by-step guide a reader follows, and the steps they marked as done.
// components/localgov/FollowedGuide.vue keeps both in the browser.
export const state = () => ({
  /** Its title, its address, and its steps as links. */
  guide: null,
  /** The address of each step that is done, of every guide. */
  done: [],
})

export const getters = {
  /** Where the first step that is not done comes in the guide, or -1. */
  next: ({ done, guide }) => (guide ? guide.steps.findIndex(({ to }) => !done.includes(to)) : -1),
}

export const mutations = {
  restore(state, { done, guide }) {
    state.guide = guide
    state.done = done
  },
  /** Marks a step as done, or as not done, and follows its guide. */
  mark(state, { guide, step }) {
    state.guide = guide
    state.done = state.done.includes(step)
      ? state.done.filter((to) => to !== step)
      : [...state.done, step]
  },
  /** The marks stay, for a reader who comes back to the guide. */
  stop(state) {
    state.guide = null
  },
}
