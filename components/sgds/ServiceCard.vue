<template>
  <div class="localgov-sgds-card localgov-sgds-card--service">
    <div class="localgov-sgds-card__words">
      <component :is="`h${level}`">
        <SgdsLink v-if="to" :to="to" :text="title" />
        <template v-else>{{ title }}</template>
      </component>
      <ul>
        <li v-for="(link, index) in links" :key="index">
          <SgdsLink :to="link.to" :text="link.text" :new-window="link.newWindow" />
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
