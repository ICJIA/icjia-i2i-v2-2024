<template>
  <div>
    <pre class="elevation-5 px-5 py-5">
    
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
