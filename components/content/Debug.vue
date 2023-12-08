<template>
  <div style="mt-5">
    <h2 class="px-3" style="border: none">Debug:</h2>
    <pre class="elevation-10 px-5 py-5">
    
    {{ data }}</pre
    >
  </div>
</template>

<script setup>
const props = defineProps({
  data: {
    type: [String, Object],
    default: () => null,
  },
});
</script>

<style lang="scss" scoped></style>
