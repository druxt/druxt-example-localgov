// The icons components/civictheme/Icon.vue draws, by name. modules/civictheme.js
// fills them in from CivicTheme's kit as Nuxt builds, encoded so that the
// quotes in the drawings end nothing here.
const icons = JSON.parse(
  decodeURIComponent('<%= encodeURIComponent(JSON.stringify(options.icons)) %>')
)

export default (context, inject) => {
  inject('civicthemeIcons', icons)
}
