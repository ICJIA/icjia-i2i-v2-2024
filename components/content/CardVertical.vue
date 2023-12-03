<template>
  <div>
    <v-card
      class="px-3 py-3 info-card text-center rounded-xl"
      :min-height="400"
      elevation="10"
      @click="routeTo(`/spotlights/${data.slug}`)"
    >
      {{ data.slug }}
    </v-card>
  </div>
</template>

<script setup>
const router = useRouter();
const routeTo = (url) => {
  router.push({ path: url });
};
const props = defineProps({
  data: {
    type: Object,
    default: null,
  },
});
</script>

<style lang="scss" scoped></style>
