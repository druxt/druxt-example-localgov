<template>
  <div class="localgov-govuk-card">
    <component :is="`h${level}`" class="govuk-heading-m">
      <GovukLink v-if="to" :to="to" :text="title" />
      <template v-else>{{ title }}</template>
    </component>
    <ul class="govuk-list">
      <li v-for="(link, index) in links" :key="index">
        <GovukLink :to="link.to" :text="link.text" :new-window="link.newWindow" />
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
