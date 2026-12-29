<template>
  <div v-if="files.length">
    <SgdsHeading v-if="title" :level="3">{{ title }}</SgdsHeading>
    <ul>
      <li v-for="item in files" :key="item.src">
        <a :href="item.src">{{ item.title }}</a> ({{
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
