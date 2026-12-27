<!-- The page for a path that Drupal does not know, or that failed. -->
<template>
  <div>
    <UiBanner theme="dark" :title="missing ? 'Page not found' : 'Something went wrong'">
      <UiParagraph theme="dark" size="large">{{
        missing ? 'There is no page at this address.' : error.message
      }}</UiParagraph>
      <UiButton theme="dark" to="/" text="Go to the front page" />
    </UiBanner>
  </div>
</template>

<script>
export default {
  props: {
    error: { type: Object, default: () => ({}) },
  },
  head() {
    return { title: this.missing ? 'Page not found' : 'Something went wrong' }
  },
  computed: {
    missing: ({ error }) => error.statusCode === 404,
  },
}
</script>
