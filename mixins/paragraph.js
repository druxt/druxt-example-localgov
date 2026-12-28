import { DruxtEntityMixin } from 'druxt-entity'
import resource from './resource'

// For the wrapper of a paragraph type, in components/druxt/entity/paragraph/.
// The paragraph came with its page, and so did the pictures and the files it
// names: the page's own wrapper finds them.
export default {
  mixins: [DruxtEntityMixin, resource],

  inject: { includedInPage: { default: () => () => undefined } },

  computed: {
    /** The heading an editor chose, such as "h3", as its number. */
    level: ({ attributes }) => Number((attributes.localgov_heading_level || 'h2').slice(1)) || 2,
    title: ({ attributes }) => attributes.localgov_title || '',
  },

  methods: {
    included(linkage) {
      return this.includedInPage(linkage)
    },
  },
}
