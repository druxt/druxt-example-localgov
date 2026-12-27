<!-- A button, or a link that looks like one when it has somewhere to go. -->
<template>
  <component
    :is="to ? 'LocalgovAnchor' : 'button'"
    :to="to || undefined"
    :new-window="to ? newWindow : undefined"
    :type="to ? undefined : 'button'"
    :class="[
      'ct-button',
      themeClass,
      kind && `ct-button--${kind}`,
      to ? 'ct-button--link' : 'ct-button--button',
      `ct-button--${size}`,
      { 'ct-button--external': external },
    ]"
    v-on="$listeners"
  >
    <CivicthemeTextIcon
      v-if="text"
      :text="text"
      :icon="icon"
      :before="iconBefore"
      :external="external"
      :new-window="newWindow"
      icon-class="ct-button__icon"
    />
    <CivicthemeIcon v-else-if="icon" :symbol="icon" class="ct-button__icon" />
  </component>
</template>

<script>
import LocalgovAnchor from '~/components/localgov/Anchor.vue'
import theme from '~/mixins/theme'

export default {
  components: { LocalgovAnchor },
  mixins: [theme],
  props: {
    to: { type: String, default: '' },
    text: { type: String, default: '' },
    icon: { type: String, default: '' },
    iconBefore: { type: Boolean, default: false },
    kind: { type: String, default: 'primary' },
    size: { type: String, default: 'regular' },
    newWindow: { type: Boolean, default: false },
  },
  computed: {
    external: ({ $links, to }) => $links.isExternal(to),
  },
}
</script>
