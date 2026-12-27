<!-- The words of a link or a button, with an icon. The last word and the icon
     stay on one line, so an icon is never left on a line of its own. -->
<template>
  <span class="ct-text-icon">
    <CivicthemeIcon v-if="icon && before" :symbol="icon" :class="iconClass" />
    <template v-if="icons.length"
      ><span class="ct-text-icon__text">{{ start }} </span
      ><span class="ct-text-icon__group"
        ><span class="ct-text-icon__text">{{ end }}</span>
        <CivicthemeIcon
          v-for="symbol in icons"
          :key="symbol"
          :symbol="symbol"
          :class="iconClass" /></span
    ></template>
    <span v-else class="ct-text-icon__text">{{ text }}</span>
    <span v-if="newWindow" class="ct-visually-hidden">(Opens in a new tab/window)</span>
  </span>
</template>

<script>
export default {
  props: {
    text: { type: String, default: '' },
    icon: { type: String, default: '' },
    iconClass: { type: String, default: '' },
    before: { type: Boolean, default: false },
    external: { type: Boolean, default: false },
    newWindow: { type: Boolean, default: false },
  },
  computed: {
    words: ({ text }) => text.trim().split(/\s+/),
    start: ({ words }) => words.slice(0, -1).join(' '),
    end: ({ words }) => words[words.length - 1],
    /** Those after the words. */
    icons: ({ before, external, icon }) => [!before && icon, external && 'upper-right-arrow'].filter(Boolean),
  },
}
</script>
