import node from './node'
import { pathOf } from '~/utils/localgov'

// The front page of a subsite, and the pages in it: a banner paragraph, then
// the sections an editor laid out.
export default {
  mixins: [node],
  computed: {
    banner() {
      const [paragraph] = this.related('localgov_subsites_banner')
      const { localgov_subsites_banner_text: text, localgov_title: title } =
        (paragraph || {}).attributes || {}
      return { title, text, image: paragraph ? this.media('localgov_image', paragraph)[0] : null }
    },
  },
  methods: { pathOf },
}
