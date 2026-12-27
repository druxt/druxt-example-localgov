<template>
  <LocalgovAnchor
    :to="to"
    :new-window="newWindow"
    :class="['ct-link', themeClass, { 'ct-link--external': external, 'ct-link--active': active }]"
    v-on="$listeners"
  >
    <CivicthemeTextIcon
      :text="text"
      :icon="icon"
      :before="iconBefore"
      :external="external"
      :new-window="newWindow"
      icon-class="ct-link__icon"
    />
  </LocalgovAnchor>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    to: { type: String, default: '' },
    text: { type: String, required: true },
    icon: { type: String, default: '' },
    iconBefore: { type: Boolean, default: false },
    active: { type: Boolean, default: false },
    newWindow: { type: Boolean, default: false },
  },
  computed: {
    external: ({ $links, to }) => $links.isExternal(to),
  },
}
</script>
