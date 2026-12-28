<!-- Files to download, in a list. -->
<template>
  <div v-if="files.length" :class="['ct-attachment', themeClass]">
    <div class="ct-attachment__wrapper">
      <div v-if="title" class="ct-attachment__inner">
        <CivicthemeHeading :level="3" :theme="theme" class="ct-attachment__title">{{
          title
        }}</CivicthemeHeading>
      </div>
      <CivicthemeItemList :items="files" direction="vertical" class="ct-attachment__links">
        <template #default="{ item }">
          <CivicthemeIcon
            symbol="download-file"
            size="large"
            class="ct-attachment__links__link__icon"
          />
          <div class="ct-attachment__links__link__wrapper">
            <a :href="item.src" :class="['ct-link', themeClass, 'ct-attachment__links__link']"
              >{{ item.title }}
              <span class="ct-attachment__links__link__extension"
                >({{ [item.extension, item.size].filter(Boolean).join(', ') }})</span
              ></a
            >
          </div>
        </template>
      </CivicthemeItemList>
    </div>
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
