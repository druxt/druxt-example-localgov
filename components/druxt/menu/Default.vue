<!-- Every menu DruxtMenu renders, as the design's plain navigation. The
     attributes on DruxtMenu say which kind: a line of small links in the
     header, or a column in the footer. -->
<template>
  <UiNavigation
    v-if="links.length"
    :name="label"
    :title="heading"
    :type="kind"
    :variant="variant"
    :theme="theme"
    :items="links"
  />
</template>

<script>
import { DruxtMenuMixin, getMenuLinkUrl } from 'druxt-menu'

export default {
  mixins: [DruxtMenuMixin],
  props: {
    label: { type: String, default: 'Links' },
    heading: { type: String, default: '' },
    kind: { type: String, default: 'none' },
    variant: { type: String, default: '' },
    theme: { type: String, default: 'light' },
  },
  computed: {
    links: ({ items }) =>
      items.map(({ entity: { attributes } }) => ({
        to: getMenuLinkUrl(attributes),
        text: attributes.title,
      })),
  },
}
</script>
