<template>
  <div>
    <div class="gallery mt-12" style="margin-left: 0px">
      <div
        class="gallery-panel hover my-5"
        style=""
        v-for="(n, index) in props.data.media.data.length"
        :key="`images-${index}`"
      >
        <v-img
          cover
          @click="clickSlide(n - 1)"
          :src="`https://i2i.icjia-api.cloud${props.data.media.data[index].attributes.formats.thumbnail.url}`"
          :alt="`${props.data.title || 'Graduation'} photo ${index + 1} of ${props.data.media.data.length}`"
          class="info-card mx-4"
        >
          <template #placeholder>
            <v-row class="fill-height ma-0" align="center" justify="center">
              <v-progress-circular
                indeterminate
                :size="70"
                :width="10"
                color="orange"
                aria-label="Progress bar: Loading"
              ></v-progress-circular>
            </v-row>
          </template>
        </v-img>
      </div>
    </div>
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
let model = ref(0);
const clickSlide = (n) => {
  model.value = n;
};
</script>

<style lang="scss" scoped></style>
