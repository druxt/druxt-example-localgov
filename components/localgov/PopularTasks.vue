<!-- The front page's shortcuts: the "common tasks" that editors chose for each
     landing page in Drupal, each with the title of the page it goes to. -->
<template>
  <LocalgovList v-slot="{ items }" type="node--localgov_services_landing" class="localgov-tasks">
    <UiGrid v-slot="{ item }" :items="tasks(items)" :title="$words.page.tasks">
      <UiNavigationCard :title="item.title" :to="item.to" :summary="item.section" />
    </UiGrid>
  </LocalgovList>
</template>

<script>
import { taskTitle } from '~/utils/localgov'

export default {
  inject: ['services'],
  methods: {
    tasks(landings) {
      return landings.flatMap(({ attributes }) =>
        (attributes.localgov_common_tasks || [])
          .map(({ uri }) => this.services().find(({ id }) => uri === `entity:node/${id}`))
          .filter(Boolean)
          .map(({ text, to }) => ({ to, title: taskTitle(text), section: attributes.title }))
      )
    },
  },
}
</script>
