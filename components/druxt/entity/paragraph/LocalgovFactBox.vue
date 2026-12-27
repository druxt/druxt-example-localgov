<!-- TRY IT: step 2 of DEMO.md turns every fact box dark. -->
<template>
  <UiFastFactCard
    :title="attributes.localgov_fact || ''"
    :theme="attributes.localgov_background === 'fact-box-dark' ? 'dark' : 'light'"
  >
    {{ attributes.localgov_above_text }}<br />{{ attributes.localgov_below_text }}
  </UiFastFactCard>
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default { mixins: [paragraph] }
</script>
