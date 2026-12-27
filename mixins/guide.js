import { pathOf } from '~/utils/localgov'

// The overview and the pages of a guide or of a set of steps, which a reader
// goes through in the order an editor gave them. Drupal keeps the order in
// the overview, so a page asks for its overview's pages.
export default {
  computed: {
    /** Every page, the overview first, as links. */
    chapters() {
      const { overview } = this
      if (!overview) return []
      return [
        { to: pathOf(overview), text: this.chapterTitle(overview) },
        ...this.related(this.pagesField, overview).map((page) => ({
          to: pathOf(page),
          text: this.chapterTitle(page),
        })),
      ]
    },
    next: ({ chapters, to }) => {
      const at = chapters.findIndex((chapter) => chapter.to === to)
      return at < 0 ? undefined : chapters[at + 1]
    },
  },
  methods: {
    chapterTitle: ({ attributes }) =>
      attributes.localgov_guides_section_title ||
      attributes.localgov_step_section_title ||
      attributes.title,
  },
}
