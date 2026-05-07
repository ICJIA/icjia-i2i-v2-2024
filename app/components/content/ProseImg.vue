<template>
  <img
    :src="src"
    :alt="alt"
    loading="lazy"
    decoding="async"
    style="max-width: 100%; height: auto;"
  />
</template>

<script setup>
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: "" }
});
</script>
