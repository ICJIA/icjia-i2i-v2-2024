<template>
  <div>
    <v-card class="px-3 py-3 info-card" :min-height="400" elevation="10">{{
      props.data.title
    }}</v-card>
  </div>
</template>

<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: null,
  },
  title: {
    type: String,
    default: "Gallery",
  },
  isMounted: {
    type: Boolean,
  },
});
</script>

<style lang="scss" scoped></style>
