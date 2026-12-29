<template>
  <div class="kern-card">
    <div class="kern-card__container">
      <component :is="`h${level}`" class="kern-title">
        <KernLink v-if="to" :to="to" :text="title" />
        <template v-else>{{ title }}</template>
      </component>
      <ul class="kern-list">
        <li v-for="(link, index) in links" :key="index">
          <KernLink :to="link.to" :text="link.text" :new-window="link.newWindow" />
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
