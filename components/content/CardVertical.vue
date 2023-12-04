<template>
  <div class="d-flex fill-height pb-15">
    <v-card
      class="justify-center align-center info-card text-center rounded-xl"
      :min-height="100"
      elevation="10"
      style="background: #fe702b"
      @click="routeTo(`/spotlights/${data.slug}`)"
    >
      <v-sheet
        class="px-10 py-10"
        style="background: #fff"
        v-if="data.logoThumbnail"
      >
        <v-img :src="data.logoThumbnail" :height="150">
          <template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height">
              <v-progress-circular
                color="orange"
                indeterminate
              ></v-progress-circular>
            </div> </template
        ></v-img>
      </v-sheet>
      <v-sheet
        style="background: #fe702b; color: #fff; font-weight: 700"
        class="px-8 py-8"
      >
        {{ data.summary }}
      </v-sheet>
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
