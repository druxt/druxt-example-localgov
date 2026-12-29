<!-- The trail to the page, which Druxt Breadcrumb builds from the path. It
     sits in the banner, so it is on a dark ground. -->
<template>
  <UiBreadcrumb :links="crumbs" theme="dark" />
</template>

<script>
import { DruxtBreadcrumbMixin } from 'druxt-breadcrumb'

export default {
  mixins: [DruxtBreadcrumbMixin],
  inheritAttrs: false,
}
</script>
