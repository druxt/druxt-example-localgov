<template>
  <div class="localgov-nldesign-card">
    <div class="localgov-nldesign-card__words">
      <component :is="`h${level}`" class="utrecht-heading-3">
        <NldesignLink v-if="to" :to="to" :text="title" />
        <template v-else>{{ title }}</template>
      </component>
      <ul class="utrecht-link-list utrecht-link-list--html-ul">
        <li v-for="(link, index) in links" :key="index">
          <NldesignLink :to="link.to" :text="link.text" :new-window="link.newWindow" />
        </li>
      </ul>
    </div>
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
