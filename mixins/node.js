import { DruxtEntityMixin } from 'druxt-entity'
import resource from './resource'
import { pathOf, summaryOf } from '~/utils/localgov'

// For the wrapper of a content type, in components/druxt/entity/node/. The
// wrapper says which related resources its page needs, in
// `druxt.query.include`, and hands them on to the page's paragraphs.
export default {
  mixins: [DruxtEntityMixin, resource],

  provide() {
    return { includedInPage: (linkage) => this.included(linkage) }
  },

  // The page's title and meta tags, which Drupal sends with the node.
  head() {
    const { metatag } = this.attributes
    const tags = (Array.isArray(metatag) ? metatag : []).filter(
      (item) => item && item.tag === 'meta' && item.attributes
    )
    const title = tags.find(({ attributes }) => attributes.name === 'title')
    return {
      title: title ? title.attributes.content : this.title,
      meta: tags
        .filter((item) => item !== title)
        .map(({ attributes }) => ({ hid: attributes.name || attributes.property, ...attributes })),
    }
  },

  computed: {
    body: ({ attributes }) => (attributes.body || {}).processed || '',
    summary: ({ entity }) => summaryOf(entity),
    title: ({ attributes }) => attributes.title || '',
    to: ({ entity }) => pathOf(entity),
  },

  methods: {
    included({ id, type }) {
      // An answer never repeats the resource it was asked for, which may be one
      // that another names: a guide's overview names the page it came with.
      if (this.entity.id === id) return this.entity
      return (this.entity.included || []).find((o) => o.id === id && o.type === type)
    },
  },
}
