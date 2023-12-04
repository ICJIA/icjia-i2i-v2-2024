<template>
  <div>
    <pre>
    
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
