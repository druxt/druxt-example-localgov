<template>
  <div v-if="files.length">
    <UswdsHeading v-if="title" :level="3">{{ title }}</UswdsHeading>
    <ul class="usa-list">
      <li v-for="item in files" :key="item.src">
        <a class="usa-link" :href="item.src">{{ item.title }}</a> ({{
          [item.extension, item.size].filter(Boolean).join(', ')
        }})
      </li>
    </ul>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, default: '' },
    files: { type: Array, default: () => [] },
  },
}
</script>
