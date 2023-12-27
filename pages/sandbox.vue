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
    <v-container>
    <v-img @click="opendialog" src="dvfr-splash-01-min.jpg" />
      <v-dialog v-model="dialog" max-width="400px" hide-overlay>
      <v-img src="dvfr-splash-01-min.jpg" />
      <v-btn @click="closeDialog">close</v-btn>
      </v-dialog>
    </v-container
    >
  </div>
</template>

<script setup>
let selectedImageURL = ref("/gallerySquare.jpg");
let selectedImageIdx = ref(0);
const dialog=ref(false);
const opendialog= () => {
  dialog.value=true;
};
const closeDialog=()=>{
  dialog.value=false;
};
</script>

<style lang="scss"></style>
