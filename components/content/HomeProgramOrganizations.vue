<template>
  <div id="program-organizations">
    <div
      style="
        min-height: 800px;
        background-color: #fff;
        padding-bottom: 50px !important;
      "
    >
      <v-container fluid>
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

      <v-container class="mt-12" md="4"
        ><v-row align="center"> 
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column justify-space-between ga-10 pb-3 px-14"
            style="
                width: 100%;
                background: orangered;
                color:black;"
            ><v-img  src="/logos/image-bcc.png" @click="routeToExternal('https://www.truebelieverscc.org/')" :height="150"
            > 
              </v-img>
                <v-card-title style="background: orangered">True Believers</v-card-title>
                </v-col>
          <v-col cols="12" md="4" class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
          style="
            width:100%;
            background: solid rgb(203, 200, 199)"
            >
            <v-img src="/logos/image-chmbt.png" @click="routeToExternal('https://www.chmbibletheatre.org/')" :height="150"
              > 
              </v-img
          ><v-card-title style="background:solid rgb(203, 200, 199)s">CMH Bible Theatre Production, Inc</v-card-title>
          </v-col>
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
            style="background : solid rgb(203, 200, 199);
                    width:100%;"
            ><v-img src="/logos/image-equiticity.jpg" @click="routeToExternal('https://www.equiticity.org/')" :height="150"
              ></v-img
          ><v-card-title style="background : solid rgb(203, 200, 199)">Equiticity</v-card-title></v-col>
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
            style="background : rgb(255, 0, 60);
                    width:100%;"
            >
            <v-img src="/logos/image-meoc.jpg" @click="routeToExternal('https://www.meoc618.org/')" :height="150"
              ></v-img
          ><v-card-title style="background : solid rgb(203, 200, 199)">Metro East Organizing coalition(MEOC)</v-card-title></v-col>
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
            style="background:solid rgb(203, 200, 199)
                    width:100%;"
            >
            <v-img
              src="/logos/image-nation-youth-art-movement.jpg" @click="routeToExternal('https://www.nationalyouthartmovement.org/')"
              :height="150"
              ></v-img
          >
          <v-card-title style="background:solid rgb(203, 200, 199)">National Youth Art Movement</v-card-title></v-col>
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
            style="background:orangered;
            width:100%"
            >
            <v-img src="/logos/image-public-narrative.png" @click="routeToExternal('https://publicnarrative.org/')" :height="150"
              ></v-img
          ><v-card-title style="background:orangered">Public Narrative</v-card-title></v-col>
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
            style="background:orangered;
                    width:100%;"
            >
            <v-img src="/logos/image-ret-in-k.png" @click="routeToExternal('https://www.retinc.org/')" :height="150"
              ></v-img
          ><v-card-title style="background:orangered">Reassemble Education & Training Inc(RETINC)</v-card-title>
          </v-col>
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
            style="background:orangered;
                    width:100%"
            >
            <v-img src="/logos/image-urban-male-network.png" @click="routeToExternal('https://www.urbanmalenetwork.org/')" :height="150"
              ></v-img
          ><v-card-title style="background:orangered">Urban Male Network</v-card-title>
          </v-col>
          <v-col
            cols="12"
            md="4"
            class="mx-auto rounded-xl text-center elevation-10 d-flex flex-column ga-10 pb-3 px-14"
            style="background:rgb(255, 0, 60)"
            >
            <v-img src="/logos/image-vision-of-restoration.png" @click="routeToExternal('http://www.vorhelp.org/')" :height="150"
              ></v-img
          ><v-card-title style="background:rgb(255, 0, 60)">Vision of Restoration, INC</v-card-title>
          </v-col> </v-row
      ></v-container>
    </div>
  </div>
</template>

<script setup>
const routeToExternal = (URL) => {
  window.open(URL,'_blank');
}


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
</style>
