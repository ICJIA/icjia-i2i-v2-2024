<template>
  <div>
    <div v-if="isMounted">
      <v-sheet
        class="mx-auto mt-0 d-flex align-center justify-center"
        elevation="3"
        style="background: #fafafa"
      >
        <v-slide-group
          v-model="photoIdx"
          class="pa-4"
          selected-class="bg-primary"
          show-arrows
        >
          <v-slide-group-item
            v-for="(n, index) in data.media.data.length"
            :key="n"
            v-slot="{ isSelected, selectedClass }"
          >
            <v-img
              cover
              height="150"
              width="150"
              :max-width="150"
              @click="clickSlide(n - 1)"
              :src="`https://i2i.icjia-api.cloud${data.media.data[index].attributes.formats.thumbnail.url}`"
              :lazy-src="`https://i2i.icjia-api.cloud${data.media.data[index].attributes.formats.thumbnail.url}`"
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

      photoIdx: {{ photoIdx }}<br />
      {{ data.media.data[photoIdx].attributes }}
    </div>
  </div>
</template>

<script setup>
let path = "/graduations/2023-i2i-graduation";
const photoIdx = ref(0);
const isMounted = ref(false);
const clickSlide = (idx) => {
  photoIdx.value = idx;
};
const { data } = await useAsyncData(`content-graduation-${path}`, async () => {
  const post = await queryContent().where({ _path: path }).findOne();
  return post;
});
onMounted(() => {
  isMounted.value = true;
});
</script>

<style lang="scss" scoped></style>
