// What a page's paragraphs need with them, as JSON:API's `include`. Drupal
// answers a page's one request with all of it, so no paragraph asks again.
//
// Drupal refuses the whole request for a path that no paragraph the field
// allows has. The mock answers it, so check a new path against a real site.

/** The paths from a paragraph to the pictures, files and paragraphs it names. */
const PARAGRAPHS = ['', '.localgov_image.field_media_image', '.localgov_paragraphs']

/** The further ones that a subsite's paragraphs have. */
const SUBSITES = [
  '.localgov_background_image.field_media_image',
  '.localgov_documents.field_media_document',
  '.localgov_media_item.field_media_image',
  '.localgov_paragraphs.localgov_image.field_media_image',
  '.localgov_video',
]

/** The further ones that a publication's have. */
const PUBLICATIONS = ['.localgov_background_image.field_media_image', '.localgov_video']

const under = (field, paths) => paths.map((path) => `${field}${path}`)

export const SUBSITE = [
  ...under('localgov_subsites_banner', ['', '.localgov_image.field_media_image']),
  ...under('localgov_subsites_content', [...PARAGRAPHS, ...SUBSITES]),
]

/** The front page of a subsite can have news as well. A page in it cannot. */
export const SUBSITE_FRONT = [
  ...SUBSITE,
  'localgov_subsites_content.localgov_newsroom_teaser_image.field_media_image',
]

export const PUBLICATION = under('localgov_publication_content', [...PARAGRAPHS, ...PUBLICATIONS])
