<template>
  <div>
    <v-container
      ><v-row
        ><v-col>
          <v-expand-transition>
            <v-sheet
              v-if="model != null"
              style="background: #eee; min-height: 200px"
            >
              <div class="d-flex fill-height align-center justify-center">
                <h3 class="text-h6">Selected {{ model }}</h3>
              </div>
            </v-sheet>
          </v-expand-transition>
          <v-sheet class="mx-auto mt-10" elevation="8">
            <v-slide-group
              v-model="model"
              class="pa-4"
              selected-class="bg-primary"
              show-arrows
            >
              <v-slide-group-item
                v-for="n in 15"
                :key="n"
                v-slot="{ isSelected, selectedClass }"
              >
                <v-img
                  cover
                  width="300"
                  height="200"
                  @click="clickSlide(n - 1)"
                  src="/gallerySquare.jpg"
                  lazy-src="/gallerySquare.jpg"
                  class="info-card mx-4"
                >
                </v-img>
              </v-slide-group-item>
            </v-slide-group>
          </v-sheet> </v-col></v-row
    ></v-container>
  </div>
</template>
<script setup>
const model = ref(0);

const clickSlide = (n) => {
  model.value = n;
};
</script>
