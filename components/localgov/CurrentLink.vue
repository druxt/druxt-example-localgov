<!-- A link in a list that says which one a reader is at. Vue Router's own link
     has a say of its own in `aria-current`, by the address, and would take the
     list's away as a reader scrolls or goes to a part of the page. -->
<template>
  <NuxtLink v-slot="{ href, navigate }" :to="to" custom>
    <a :href="href" :aria-current="current || null" @click="navigate"><slot /></a>
  </NuxtLink>
</template>

<script>
export default {
  props: {
    to: { type: String, required: true },
    /** What it is the current one of: `page` or `location`. */
    current: { type: String, default: '' },
  },
}
</script>
