<template>
  <div v-if="files.length">
    <KernHeading v-if="title" :level="3">{{ title }}</KernHeading>
    <ul class="kern-list">
      <li v-for="item in files" :key="item.src">
        <a :href="item.src" class="kern-link kern-link--no-visited-state">{{ item.title }}</a> ({{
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
