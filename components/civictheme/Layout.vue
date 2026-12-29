<!-- The body of a page, with a column beside it when there is something to put
     there. -->
<template>
  <div
    :class="[
      'ct-layout',
      'ct-layout--no-sidebar-left ct-layout--no-top-left ct-layout--no-bottom-left ct-layout--no-bottom-right',
      'ct-vertical-spacing--both',
      { 'ct-layout--no-sidebar-right ct-layout--no-top-right': !$slots.sidebar && !$slots.steps },
    ]"
  >
    <div class="ct-layout__inner container">
      <section class="ct-layout__main"><slot /></section>
      <aside v-if="$slots.sidebar || $slots.steps" class="ct-layout__sidebar_top_right">
        <slot name="steps" /><slot name="sidebar" />
      </aside>
    </div>
  </div>
</template>
