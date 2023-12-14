<template>
  <ClientOnly fallback-tag="span" fallback="Loading content ...">
    <!-- <pre>{{ props }}</pre> -->

    <div>
      <div v-if="!props.float && isMounted" class="my-10">
        <v-img
          :src="props.url"
          :alt="props.alt"
          :max-height="props.maxHeight ? props.maxHeight : 800"
          :max-width="props.maxWidth ? props.maxWidth : null"
          :width="props.width ? props.width : null"
          :height="props.height ? props.height : null"
          contain
          ><template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height">
              <v-progress-circular
                color="grey-lighten-4"
                indeterminate
              ></v-progress-circular>
            </div> </template
        ></v-img>
        <div
          class="d-flex align-center justify-center text-center mt-1 mb-1"
          style="font-size: 12px; font-weight: 900"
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
        <v-img
          :src="props.url"
          :alt="props.alt"
          :width="props.width ? props.width : null"
          :height="props.height ? props.height : null"
          contain
          class="d-flex align-center justify-center"
        >
          <template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height">
              <v-progress-circular
                color="grey-lighten-4"
                indeterminate
              ></v-progress-circular>
            </div> </template
        ></v-img>
        <div
          class="d-flex align-center justify-center text-center mt-1 mb-1"
          style="font-size: 12px; font-weight: 900"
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
        <v-img
          :src="props.url"
          :alt="props.alt"
          :width="props.width ? props.width : null"
          :height="props.height ? props.height : null"
          contain
          class="d-flex align-center justify-center"
          ><template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height">
              <v-progress-circular
                color="grey-lighten-4"
                indeterminate
              ></v-progress-circular>
            </div> </template
        ></v-img>
        <div
          class="d-flex align-center justify-center text-center mt-1 mb-1"
          style="font-size: 12px; font-weight: 900"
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
    default: "/icjia-logo.png",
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
    default: null,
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
