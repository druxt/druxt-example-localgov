import theme from './theme'

// A notice across the top of the site, on one line. "More" opens its words, and
// "Hide" takes it away. components/localgov/Alerts.vue does both.
export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    html: { type: String, default: '' },
    type: { type: String, default: 'information' },
    canClose: { type: Boolean, default: true },
    open: { type: Boolean, default: false },
  },
  computed: {
    more: ({ $words, open }) => $words.alert[open ? 'less' : 'more'],
  },
}
