<template>
  <ClientOnly>
    <!-- <pre>{{ props }}</pre> -->

    <div>
      <div
        v-if="!props.float && isMounted"
        class="text-center flex-row align-center justify-center my-10"
      >
        <img
          cover
          aspect-ratio="16/9"
          :src="props.url"
          :alt="props.alt"
          :max-height="props.maxHeight ? props.maxHeight : 'auto'"
          :width="props.width ? props.width : 'auto'"
          style="object-fit: cover; object-position: bottom"
        />

        <div
          class="d-flex flex-row align-center justify-center mt-1 mb-1"
          :style="`font-size: 12px; font-weight: 900; max-width: ${
            props.width - 25
          }px`"
          v-if="props.caption"
        >
          {{ props.caption }}
        </div>
      </div>
      <div
        v-if="props.float === 'left' && isMounted"
        :class="props.alignment"
        class="text-center d-flex align-center justify-center"
        style="
          float: left;
          padding-right: 10px;
          padding-bottom: -0px;
          padding-top: 15px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        "
      >
        <img
          :src="props.url"
          :alt="props.alt"
          :width="props.width ? props.width : null"
          :height="props.height ? props.height : null"
          contain
          aspect-ratio="16/9"
          class="d-flex align-center justify-center"
        />

        <div
          class="d-flex align-center justify-center text-center mt-1 mb-1"
          :style="`font-size: 12px; font-weight: 900; max-width: ${
            props.width - 20
          }px`"
          v-if="props.caption"
        >
          {{ props.caption }}
        </div>
      </div>
      <div
        v-if="props.float === 'right' && isMounted"
        :class="props.alignment"
        style="
          float: right;
          padding-left: 10px;
          padding-bottom: 0px;
          padding-top: 15px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        "
      >
        <img
          :src="props.url"
          :alt="props.alt"
          :width="props.width ? props.width : 150"
          :height="props.height ? props.height : null"
          contain
          aspect-ratio="16/9"
          class="d-flex align-center justify-center"
        />
        <div
          class="d-flex align-center justify-center text-center mt-1 mb-1"
          :style="`font-size: 12px; font-weight: 900; max-width: ${
            props.width - 20
          }px`"
          v-if="props.caption"
        >
          {{ props.caption }}
        </div>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup>
const props = defineProps({
  url: {
    type: String,
    default: "https://i2i.icjia.dev/icjia-logo.png",
  },
  alt: {
    type: String,
    default: "i2i Image",
  },
  caption: {
    type: String,
    default: "",
  },
  alignment: {
    type: String,
    default: "text-center",
  },
  float: {
    type: String,
    default: null,
  },
  height: {
    type: Number,
    default: null,
  },
  width: {
    type: Number,
    default: 200,
  },
  "max-width": {
    type: Number,
    default: null,
  },
  "max-height": {
    type: Number,
    default: null,
  },
  "margin-top": {
    type: Number,
    default: 60,
  },
  "margin-bottom": {
    type: Number,
    default: 60,
  },
});

let isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
});
</script>

<style lang="scss" scoped></style>
