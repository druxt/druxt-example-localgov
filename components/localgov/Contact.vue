<!-- How to reach a service or a place, beside its page. -->
<template>
  <UiCallout v-if="rows.length" :title="title" theme="light" class="localgov-contact">
    <dl>
      <template v-for="{ label, lines, to, text } in rows">
        <dt :key="label">{{ label }}</dt>
        <dd :key="`${label}-value`">
          <UiLink v-if="to" :to="to" :text="text" />
          <template v-for="(line, index) in lines || []" v-else
            >{{ index ? ', ' : '' }}{{ line }}</template
          >
        </dd>
      </template>
    </dl>
  </UiCallout>
</template>

<script>
export default {
  props: {
    title: { type: String, default: 'Contact' },
    address: { type: Array, default: () => [] },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    website: { type: Object, default: null },
    hours: { type: String, default: '' },
    /** Anything else, each with a label. */
    more: { type: Array, default: () => [] },
  },
  computed: {
    rows: ({ address, email, hours, more, phone, website }) =>
      [
        address.length && { label: 'Address', lines: address },
        phone && { label: 'Phone', to: `tel:${phone.replace(/[^\d+]/g, '')}`, text: phone },
        email && { label: 'Email', to: `mailto:${email}`, text: email },
        website && {
          label: 'Website',
          to: website.to,
          text: website.text.replace(/^https?:\/\/|\/$/g, ''),
        },
        hours && { label: 'Opening hours', lines: [hours] },
        ...more,
      ].filter(Boolean),
  },
}
</script>
