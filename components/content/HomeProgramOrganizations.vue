<template>
  <div id="program-organizations">
    <div
      style="
        min-height: 800px;
        background-color: #fff;
        padding-bottom: 50px !important;
      "
    >
      <v-container>
        <v-row>
          <v-col cols="12" class="text-center"
            ><h2 class="h2-home">Program Organizations</h2>

            <div style="font-size: 24px; color: #333" class="px-5">
              The participating organizations will receive training (i.e.,
              webinars, receive training (i.e., webinars, workshops, in-person
              workshops, in-person consultation, etc.) on various consultation,
              etc.) on various topics to strengthen their topics to strengthen
              their organization's infrastructure.
            </div>
          </v-col></v-row
        ></v-container
      >

      <v-container>
        <v-row>
          <v-col cols="12" md="4">
            <v-img
            class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-orange"
              src="/logos/image-bcc.png" 
              height="300"
             
              @click="routeToExternal('https://www.truebelieverscc.org/')"></v-img>         
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              src="/logos/image-chmbt.png" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-ash"
              height="300"
              
              @click="routeToExternal('https://www.chmbibletheatre.org/')"></v-img>
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              src="/logos/image-equiticity.jpg" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-ash"
              height="300"
              
              @click="routeToExternal('https://www.equiticity.org/')"></v-img>
              
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              src="/logos/image-meoc2.jpg" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-red"
              height="300"
              cover
              @click="routeToExternal('https://www.meoc618.org/')"></v-img>
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              src="/logos/image-nation-youth-art-movement.jpg" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-ash"
              height="300"
              cover
              @click="routeToExternal('https://www.nationalyouthmovement.org/')"></v-img>
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              src="/logos/image-public-narrative.png" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-orange"
              height="300"
              cover
              @click="routeToExternal('https://www.publicnarrative.org/')"></v-img>
          </v-col>
          <v-col cols="12" md="4" class="d-flex">
            <v-img
              src="/logos/image-ret-in-k.png" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-ash"
              height="300"
              
              @click="routeToExternal('https://www.retinc.org/')"></v-img>
          </v-col>
          <v-col cols="12" md="4" class="d-flex">
            <v-img
              src="/logos/image-urban-male-network.png" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-orange"
              height="300"
              @click="routeToExternal('https://www.urbanmalenetwork.org/')"></v-img>
          </v-col>
          <v-col cols="12" md="4" class="d-flex">
            <v-img
              src="/logos/image-vision-of-restoration.png" 
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3 border-red"
              height="300"
              @click="routeToExternal('https://www.vorhelp.org/')"></v-img>
          </v-col>
          
</v-row>
      </v-container>
    </div>
  </div>
</template>

<script setup>
const routeToExternal = (URL) => {
  window.open(URL, "_blank");
};
</script>

<style scoped>
.h2-home {
  border: none;
  font-weight: 900;
  font-size: 42px;
}

.h2-title {
  border: none;
  font-weight: 900;
  font-size: 30px;
}

.h2-title1 {
  border: none;
  font-weight: 900;
  font-size: 17px;
}
.h2-title2 {
  border: none;
  font-weight: 500;
  font-size: 15px;
}
.heavy-900 {
  font-weight: 900;
}
.large-heading {
  font-weight: 900;
  font-size: 38px;
}

.large-text {
  font-size: 24px;
  line-height: 38px;
}
.border-ash {
  border: 3rem solid rgb(203, 200, 199);
  padding: 5 px;
}
.border-red {
  border: 3rem solid rgb(255, 51, 81);
  padding: 8 px;
  text-align: bottom;
}
.border-orange {
  border: 3rem solid orangered;
  border-radius: 5px;
  padding:5px
}

</style>
