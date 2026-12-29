<!-- The frame of a content type's page: the design's banner with the trail and
     the title, then the body, with a column beside it when a page has one. The
     steps of a guide have a slot of their own, as a design may have them over
     the body, or round it. -->
<template>
  <div>
    <UiBanner :title="title" :section="section" :image="image" :wide="wide" :guide="!!$slots.steps" theme="dark">
      <template #breadcrumb><DruxtBreadcrumb /></template>
      <template v-if="summary || $slots.banner" #default>
        <UiParagraph v-if="summary" theme="dark" size="large">{{ summary }}</UiParagraph>
        <slot name="banner" />
      </template>
    </UiBanner>
    <UiLayout>
      <slot />
      <template v-if="$slots.steps" #steps><slot name="steps" /></template>
      <template v-if="$slots.sidebar" #sidebar><slot name="sidebar" /></template>
    </UiLayout>
  </div>
</template>

<script>
export default {
  props: {
    title: { type: String, required: true },
    summary: { type: String, default: '' },
    section: { type: String, default: '' },
    image: { type: Object, default: null },
    /** Whether the picture is as wide as the page, as on the front page. */
    wide: { type: Boolean, default: false },
  },
}
</script>
