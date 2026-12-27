<!-- A link to anywhere: a page of this site changes with no reload, and any
     other address is a plain link. Every design's
     links, buttons and cards are built on this one. -->
<template>
  <NuxtLink v-if="inside" :to="link.to" v-on="$listeners"><slot /></NuxtLink>
  <a
    v-else
    :href="href"
    :target="newWindow ? '_blank' : null"
    :rel="newWindow ? 'noopener' : null"
    v-on="$listeners"
    ><slot
  /></a>
</template>

<script>
export default {
  props: {
    to: { type: String, default: '' },
    newWindow: { type: Boolean, default: false },
  },
  computed: {
    inside: ({ link, newWindow }) => !newWindow && !!link.to,
    link: ({ $links, to }) => $links.resolve(to),
    /** A page of this site has an address here, however Drupal wrote it. */
    href: ({ $router, link, to }) =>
      link.href || (link.to && $router.resolve(link.to).href) || to || null,
  },
}
</script>
