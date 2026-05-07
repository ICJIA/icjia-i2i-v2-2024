<template>
  <div>
    <div
      class="media-slider-track"
      tabindex="0"
      role="region"
      aria-label="Photo gallery - use arrow keys to navigate"
    >
      <div class="media-slider-scroll">
        <div
          v-for="(n, index) in props.data.media.data.length"
          :key="n"
          class="media-slider-slide"
        >
          <button
            type="button"
            class="slide-button"
            @click="clickSlide(n - 1)"
            :aria-label="getButtonAlt(index)"
            :aria-pressed="model === index"
            :class="{ 'slide-button--selected': model === (n - 1) }"
          >
            <img
              :src="`https://i2i.icjia-api.cloud${props.data.media.data[index].attributes.formats.thumbnail.url}`"
              :alt="getThumbnailAlt(index)"
              class="info-card mx-4 slide-thumbnail"
              loading="lazy"
              decoding="async"
              width="150"
              height="150"
            />
          </button>
        </div>
      </div>
    </div>

    <div
      style="font-size: 12px; font-weight: 700;"
      class="text-center pr-1 mt-2 mb-4 hidden lg:block"
    >
      Image {{ model + 1 }} of {{ data.media.data.length }}
    </div>

    <div
      class="media-slider-panel text-center mt-6 py-8"
      style="background: #fff; min-height: 200px;"
    >
      <div class="flex items-center justify-center">
        <img
          :src="`https://i2i.icjia-api.cloud${data.media.data[model].attributes.url}`"
          :alt="getFullSizeAlt()"
          class="mx-4 slide-fullsize"
          loading="lazy"
          decoding="async"
          :width="data.media.data[model].attributes.width"
          :height="data.media.data[model].attributes.height"
          :style="`max-width: ${data.media.data[model].attributes.width}px; height: auto;`"
        />
      </div>
      <div
        class="mt-5 mb-0"
        style="font-weight: 900; font-size: 12px;"
        v-if="data?.media?.data[model]?.attributes?.caption"
      >
        {{ data.media.data[model].attributes.caption }}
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
    default: null,
  },
  isMounted: {
    type: Boolean,
  },
});
const model = ref(0);
const clickSlide = (n) => {
  model.value = n;
};

const galleryName = computed(() => {
  return props.data.mediaTitle || props.data.title || "Gallery";
});

const getButtonAlt = (index) => {
  const img = props.data.media.data[index]?.attributes;
  const caption = img?.caption;
  const total = props.data.media.data.length;
  if (caption) {
    return `View ${caption} (photo ${index + 1} of ${total})`;
  }
  return `View photo ${index + 1} of ${total} from ${galleryName.value}`;
};

const getThumbnailAlt = (index) => {
  const img = props.data.media.data[index]?.attributes;
  const caption = img?.caption;
  const total = props.data.media.data.length;
  if (caption) {
    return `${caption} (${galleryName.value}, photo ${index + 1} of ${total})`;
  }
  return `${galleryName.value}: photo ${index + 1} of ${total}`;
};

const getFullSizeAlt = () => {
  const img = props.data.media.data[model.value]?.attributes;
  const caption = img?.caption;
  const total = props.data.media.data.length;
  if (caption) {
    return `${caption} - ${galleryName.value}, full size view (photo ${model.value + 1} of ${total})`;
  }
  return `${galleryName.value}: full size photo ${model.value + 1} of ${total}`;
};
</script>

<style lang="scss" scoped>
.media-slider-track {
  margin: 0 auto;
  background: #fafafa;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1),
              0 1px 2px 0 rgba(0,0,0,0.06);
  display: flex;
  align-items: center;
  justify-content: center;
}

.media-slider-scroll {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 1rem;
  width: 100%;
}

.media-slider-slide {
  flex: 0 0 auto;
  scroll-snap-align: start;
}

.media-slider-panel {
  background: #fff;
  box-shadow: 0 6px 6px -3px rgba(0,0,0,0.2),
              0 10px 14px 1px rgba(0,0,0,0.14),
              0 4px 18px 3px rgba(0,0,0,0.12);
}

.slide-button {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid #1976d2;
    outline-offset: 2px;
  }
}

.slide-button--selected .slide-thumbnail {
  outline: 3px solid #1976d2;
  outline-offset: -3px;
}

.slide-thumbnail {
  display: block;
  width: 150px;
  height: 150px;
  object-fit: cover;
}

.slide-fullsize {
  display: block;
  height: auto;
  max-width: 100%;
}
</style>
