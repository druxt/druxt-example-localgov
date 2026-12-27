import node from './node'
import { PUBLICATION } from '~/utils/includes'
import { dateOf, pathOf } from '~/utils/localgov'

// The cover of a publication, and its pages.
export default {
  mixins: [node],
  druxt: { query: { include: PUBLICATION } },
  computed: {
    dates: ({ attributes }) =>
      [
        ['Published', attributes.localgov_published_date],
        ['Updated', attributes.localgov_updated_date],
      ]
        .filter(([, date]) => date)
        .map(([label, date]) => `${label} ${dateOf(date).text}`),
  },
  methods: { pathOf },
}
