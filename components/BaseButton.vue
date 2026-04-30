<template>
  <button
    class="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
    @click="$emit('click')"
  >
    <!-- Slot allows reusable content -->
    <slot />
  </button>
</template>

<script setup>
// No logic needed - purely reusable UI component
</script>