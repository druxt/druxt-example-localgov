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
export default {
  inject: ['services'],
  methods: {
    tasks(landings) {
      return landings.flatMap(({ attributes }) =>
        (attributes.localgov_common_tasks || [])
          .map(({ uri }) => this.services().find(({ id }) => uri === `entity:node/${id}`))
          .filter(Boolean)
          // "Request support for an adult: step by step" is short on a card.
          .map(({ text, to }) => ({ to, title: text.split(': ')[0], section: attributes.title }))
      )
    },
  },
}
</script>
