import theme from './theme'

// A field to type in, with a button beside it. It works with `v-model`.
export default {
  mixins: [theme],
  props: {
    id: { type: String, required: true },
    label: { type: String, required: true },
    value: { type: String, default: '' },
  },
}
