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
          :alt="getImageAlt(index)"
          class="info-card mx-4"
          role="button"
          tabindex="0"
          @keydown.enter="clickSlide(n - 1)"
          @keydown.space.prevent="clickSlide(n - 1)"
        >
          <template #placeholder>
            <v-row class="fill-height ma-0" align="center" justify="center">
              <v-progress-circular
                indeterminate
                :size="70"
                :width="10"
                color="orange"
                aria-label="Loading gallery image"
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
const model = ref(0);
const clickSlide = (n) => {
  model.value = n;
};

const getImageAlt = (index) => {
  const img = props.data.media.data[index]?.attributes;
  const caption = img?.caption;
  const galleryName = props.data.mediaTitle || props.data.title || "Gallery";
  const total = props.data.media.data.length;
  if (caption) {
    return `${caption} (${galleryName}, photo ${index + 1} of ${total})`;
  }
  return `${galleryName}: photo ${index + 1} of ${total}. Select to view full size.`;
};
</script>

<style lang="scss" scoped></style>
