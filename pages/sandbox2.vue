<template>
<<<<<<< HEAD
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
                  @click="openModal(n)"
                  src="/gallerySquare${n}.jpg"
                  lazy-src="/gallerySquare${n}.jpg"
                  class="info-card mx-4"
                  :class="{ [selectedClass]:isSelected}"
                >
                </v-img>
              </v-slide-group-item>
            </v-slide-group>
            <modal v-if="isModalOpen" @click="closeModal">
              <v-img
                  cover
                  width="300"
                  height="200"
                  @click="openModal(n)"
                  src="/gallerySquare${model}.jpg"
                  lazy-src="/gallerySquare${model}.jpg"
                  class="info-card mx-4"
                ></v-img>
            </modal>
          </v-sheet> </v-col></v-row
    ></v-container>
  </div>
</template>
<script>

export default {
data()
{
  return {
    isModalOpen:false,
    model:0,
  };
},
methods:{
  openModal(index){
    this.model=index;
    this.isModalOpen=true;
  },
  closeModal(){
    this.isModalOpen=false;

  },
},
};
const model = ref(0);
const clickSlide = (n) => {
  model.value = n;
};
</script>
=======
  <div>test</div>
</template>

<script setup></script>

<style lang="scss" scoped></style>
>>>>>>> main
