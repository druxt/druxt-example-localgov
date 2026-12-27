import theme from './theme'

// What every design's cards share. In CivicTheme the whole card is a link: its CSS stretches
// the link in the title over the card.
export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    to: { type: String, default: '' },
    summary: { type: String, default: '' },
    image: { type: Object, default: null },
    newWindow: { type: Boolean, default: false },
  },
}
