<template>
  <div>
    <v-card
      class="px-3 py-3 info-card text-center rounded-xl"
      :min-height="400"
      elevation="10"
    >
      <v-card-title> {{ props.data.title }}</v-card-title>
    </v-card>
  </div>
</template>

<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: null,
  },
});
</script>

<style lang="scss" scoped></style>
