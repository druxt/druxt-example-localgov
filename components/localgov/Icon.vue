<!-- A few plain icons, for the designs whose kit has none to use. The words
     beside each one say what it means. -->
<template>
  <svg class="localgov-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path :d="shape" />
  </svg>
</template>

<script>
const SHAPES = {
  close: 'M6 6l12 12M18 6 6 18',
  down: 'M6 9l6 6 6-6',
  information: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 7.5v.5',
  menu: 'M4 7h16M4 12h16M4 17h16',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5',
  tick: 'M5 13l4 4L19 7',
}

export default {
  props: {
    name: { type: String, required: true, validator: (name) => name in SHAPES },
  },
  computed: {
    shape: ({ name }) => SHAPES[name],
  },
}
</script>
