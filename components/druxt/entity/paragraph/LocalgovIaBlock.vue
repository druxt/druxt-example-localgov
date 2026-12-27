<template>
  <UiServiceCard
    :title="attributes.localgov_ia_block_title || ''"
    :to="(link || {}).to"
    :links="links"
    :theme="attributes.localgov_ia_block_promoted ? 'dark' : 'light'"
  />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    link: ({ attributes }) => linkOf(attributes.localgov_ia_block_link),
    links: ({ attributes }) =>
      (attributes.localgov_ia_block_links || []).map((link) => linkOf(link)).filter(Boolean),
  },
}
</script>
