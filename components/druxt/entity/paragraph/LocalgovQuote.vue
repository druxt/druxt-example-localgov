<template>
  <div class="localgov-quote">
    <blockquote>
      <p>{{ attributes.localgov_text_plain }}</p>
      <cite v-if="attributes.localgov_author">{{ attributes.localgov_author }}</cite>
    </blockquote>
  </div>
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default { mixins: [paragraph] }
</script>
