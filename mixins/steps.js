import theme from './theme'

// The steps of a guide, which each design draws its own way.
export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    /** The guide's name. */
    guide: { type: String, default: '' },
    /** Each a link, with its `summary`, whether it is `done`, and whether it is the `current` page. */
    steps: { type: Array, default: () => [] },
  },
  computed: {
    progress: ({ $words, steps }) =>
      $words.steps.progress(steps.filter(({ done }) => done).length, steps.length),
  },
}
