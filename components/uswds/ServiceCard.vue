<!-- A part of the services, with a line under each of its links. -->
<template>
  <div class="localgov-uswds-service">
    <component :is="`h${level}`" class="font-heading-md">
      <UswdsLink v-if="to" :to="to" :text="title" />
      <template v-else>{{ title }}</template>
    </component>
    <ul class="usa-list usa-list--unstyled">
      <li v-for="(link, index) in links" :key="index">
        <UswdsLink :to="link.to" :text="link.text" :new-window="link.newWindow" />
      </li>
    </ul>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    to: { type: String, default: '' },
    links: { type: Array, default: () => [] },
    level: { type: Number, default: 3 },
  },
}
</script>
