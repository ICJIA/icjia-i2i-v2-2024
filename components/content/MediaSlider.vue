<template>
  <div>
    <!-- <h2 :id="toSlug(computedTitle)">
      {{ computedTitle }}
    </h2> -->

    <v-sheet
      class="mx-auto mt-0 d-flex align-center justify-center"
      elevation="3"
      style="background: #fafafa"
    >
      <v-slide-group
        v-model="model"
        class="pa-4"
        selected-class="bg-primary"
        show-arrows
      >
        <v-slide-group-item
          v-for="(n, index) in props.data.media.data.length"
          :key="n"
          v-slot="{ isSelected, selectedClass }"
        >
          <v-img
            cover
            height="150"
            width="150"
            :max-width="150"
            @click="clickSlide(n - 1)"
            :src="`https://i2i.icjia-api.cloud${props.data.media.data[index].attributes.formats.thumbnail.url}`"
            class="info-card mx-4"
          >
            <template #placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular
                  indeterminate
                  :size="70"
                  :width="7"
                  color="orange"
                  aria-label="Progress bar: Loading"
                ></v-progress-circular>
              </v-row>
            </template>
          </v-img>
        </v-slide-group-item>
      </v-slide-group>
    </v-sheet>
    <div
      style="font-size: 12px; font-weight: 700"
      class="text-center pr-1 mt-2 mb-4 hidden-sm-and-down"
    >
      Image {{ model + 1 }} of {{ data.media.data.length }}
    </div>

    <v-expand-transition>
      <v-sheet
        style="background: #fff; min-height: 200px"
        class="text-center mt-6 py-8 elevation-0"
      >
        <div class="d-flex align-center justify-center">
          <v-img
            :max-width="data.media.data[model].attributes.width"
            :src="`https://i2i.icjia-api.cloud${data.media.data[model].attributes.url}`"
            :lazy-src="`https://i2i.icjia-api.cloud${data.media.data[model].attributes.formats.thumbnail.url}`"
            class="mx-4"
            ><template #placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular
                  indeterminate
                  :size="70"
                  :width="7"
                  color="orange"
                  aria-label="Progress bar: Loading"
                ></v-progress-circular>
              </v-row> </template
          ></v-img>
          <!-- <div
            class="pl-3 mt-2 mb-5"
            style="font-weight: 900; font-size: 12px"
            v-if="data?.media?.data[model]?.attributes?.caption"
          >
            {{ data.media.data[model].attributes.caption }}
          </div> -->
        </div>
        <div
          class="pl-3 mt-4 mb-0"
          style="font-weight: 900; font-size: 12px"
          v-if="data?.media?.data[model]?.attributes?.caption"
        >
          {{ data.media.data[model].attributes.caption }}
        </div>
      </v-sheet>
    </v-expand-transition>
  </div>
</template>

<script setup>
import slugify from "slugify";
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
let model = ref(0);
const clickSlide = (n) => {
  model.value = n;
};

const computedTitle = computed(() => {
  if (props.title && props.title.length > 0) {
    return props.title;
  } else {
    return "Gallery";
  }
  return "test";
});

const toSlug = (str) => {
  return slugify(str, {
    lower: true,
    strict: true,
  });
};
</script>

<style lang="scss" scoped></style>
