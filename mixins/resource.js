import { fileSize } from '~/utils/localgov'

// What the wrapper of any Drupal entity here works with. Druxt gives it the
// entity as JSON:API sends it, in `entity`. A node asks for everything its
// page shows in one request, and Druxt keeps what came with it in
// `entity.included`. These find it there.
export default {
  computed: {
    attributes: ({ entity }) => (entity || {}).attributes || {},
  },

  methods: {
    /**
     * The resources a relationship names.
     *
     * @param {string} field - The relationship's name.
     * @param {object} [from] - The resource it belongs to, or this one.
     * @returns {object[]} Those the page's request brought back.
     */
    related(field, from = this.entity) {
      const { data } = ((from || {}).relationships || {})[field] || {}
      return []
        .concat(data || [])
        .map((linkage) => this.included(linkage))
        .filter(Boolean)
    },

    /**
     * The files of a media field, with the media's own words.
     *
     * @param {string} field - The field that names the media.
     * @param {object} [from] - The resource it belongs to, or this one.
     * @returns {object[]} Each picture, document or video.
     */
    media(field, from) {
      return this.related(field, from)
        .map((media) => {
          const { field_media_oembed_video: video, name } = media.attributes || {}
          if (video) return { title: name, video }
          const [source, linkage] =
            Object.entries(media.relationships || {}).find(([key]) => /^field_media_/.test(key)) ||
            []
          const file = source && this.related(source, media)[0]
          const { filemime, filename, filesize, uri } = (file || {}).attributes || {}
          if (!uri) return null
          const { alt, height, width } = linkage.data.meta || {}
          return {
            src: uri.url,
            alt: alt || '',
            height,
            width,
            title: name,
            name: filename,
            extension: (filename || filemime || '').split(/[./]/).pop().toUpperCase(),
            size: fileSize(filesize),
          }
        })
        .filter(Boolean)
    },
  },
}
