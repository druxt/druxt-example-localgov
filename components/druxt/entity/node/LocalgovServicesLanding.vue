<template>
  <LocalgovPage :title="title" :summary="attributes.body && attributes.body.summary">
    <template v-if="tasks.length" #banner>
      <UiItemList v-slot="{ item, index }" :items="tasks" size="small">
        <UiButton
          :to="item.to"
          :text="item.text"
          theme="dark"
          :kind="index ? 'secondary' : 'primary'"
        />
      </UiItemList>
    </template>

    <DruxtExampleNote
      match="/jsonapi/node/localgov_services_landing"
      file="components/druxt/entity/node/LocalgovServicesLanding.vue"
      body="One request to Drupal brought this page, its buttons and its links. Choose another design in the bar: the page is drawn again from the same answer."
    />
    <UiBasicContent :html="body" />
    <LocalgovList
      v-slot="{ items }"
      type="node--localgov_services_status"
      :filter="{ 'localgov_services_parent.id': entity.id }"
    >
      <UiHeading>Service updates</UiHeading>
      <UiMessage
        v-for="item in items"
        :key="item.id"
        :title="item.attributes.title"
        :to="pathOf(item)"
        :type="status(item).type"
        >{{ status(item).text }}</UiMessage
      >
    </LocalgovList>
    <UiGrid v-slot="{ item }" :items="destinations" title="Services" :columns="contact ? 2 : 3">
      <UiNavigationCard
        :title="item.attributes.title"
        :to="pathOf(item)"
        :summary="summaryOf(item)"
      />
    </UiGrid>

    <template v-if="contact" #sidebar><LocalgovContact v-bind="contact" /></template>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { linkOf, pathOf, plain, SERVICE_STATUS, summaryOf } from '~/utils/localgov'

export default {
  mixins: [node],
  druxt: { query: { include: ['localgov_destinations'] } },
  computed: {
    /** An editor can name a service twice, and the demo does. */
    destinations() {
      return [...new Set(this.related('localgov_destinations'))]
    },
    tasks: ({ attributes }) =>
      (attributes.localgov_common_tasks || []).map((link) => linkOf(link)).filter(Boolean),
    contact: ({ attributes }) => {
      const address = [
        attributes.localgov_address_first_line,
        ...((attributes.localgov_address || {}).value || '').split(/\r?\n/),
      ].filter(Boolean)
      if (!address.length && !attributes.localgov_phone && !attributes.localgov_email_address)
        return null
      const online = attributes.localgov_contact_us_online
      const map = linkOf(attributes.localgov_link_to_map)
      return {
        address,
        phone: attributes.localgov_phone || '',
        email: attributes.localgov_email_address || '',
        hours: plain((attributes.localgov_opening_hours || {}).processed),
        more: [
          online && { label: 'Online', to: online, text: 'Contact us online' },
          map && { label: 'Map', to: map.to, text: 'See it on a map' },
        ].filter(Boolean),
      }
    },
  },
  methods: {
    pathOf,
    summaryOf,
    status: ({ attributes }) =>
      SERVICE_STATUS[attributes.localgov_service_status] || { text: '', type: 'information' },
  },
}
</script>
