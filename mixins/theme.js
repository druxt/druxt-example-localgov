// A component is light or dark, and CivicTheme's says so in a class.
export default {
  props: {
    theme: {
      type: String,
      default: 'light',
      validator: (theme) => ['light', 'dark'].includes(theme),
    },
  },
  computed: {
    themeClass: ({ theme }) => `ct-theme-${theme}`,
  },
}
