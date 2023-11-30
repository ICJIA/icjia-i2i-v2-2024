<template>
  <div>
    <v-container
      ><v-row
        ><v-col> <h1>Page title here</h1></v-col></v-row
      >
      <v-row
        ><v-col class="text-center">
          URL: {{ selectedImageURL }} -- Index: {{ selectedImageIdx }}
        </v-col></v-row
      ></v-container
    >
    <v-container
      ><v-row
        ><v-col>
          <!-- <div class="gallery mt-3" style="margin-left: 0px">
            <div
              class="gallery-panel my-5"
              style=""
              v-for="(image, index) in 15"
              :key="`images-${index}`"
            >
              <v-img
                src="/gallerySquare.jpg"
                lazy-src="/gallerySquare.jpg"
                class="info-card"
                ><template v-slot:placeholder>
                  <div class="d-flex align-center justify-center fill-height">
                    <v-progress-circular
                      color="grey-lighten-4"
                      indeterminate
                    ></v-progress-circular>
                  </div> </template
              ></v-img>
              <div
                style="font-size: 11px; font-weight: 900"
                class="text-center pl-1 pt-4"
              >
                {{ index }}<br />
              </div>
            </div>
          </div>  -->
        </v-col></v-row
      ></v-container
    >
  </div>
</template>

<script setup>
let selectedImageURL = ref("/gallerySquare.jpg");
let selectedImageIdx = ref(0);
</script>

<style lang="scss"></style>
