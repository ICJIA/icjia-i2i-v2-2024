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

      <v-container class="mt-12" md="4"
        ><v-row class="remove-background"> 
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-orange remove-background rounded-image"
            
            ><v-img src="/logos/image-bcc.png" @click="routeToExternal('https://www.truebelieverscc.org/')" :height="300"
            > 
              </v-img>  
                <p class="h2-title">True Believers</p> </v-col>
          <v-col cols="12" md="4" class="fill-height text-center info-card py-12 border-ash rounded-image"
            ><p class="h2-title1">CHM Bible Theatre Productions,Inc.</p>
            <v-img src="/logos/image-chmbt.png" color="grey-lighten-4" @click="routeToExternal('https://www.chmbibletheatre.org/')" :height="294"
              > 
              <template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ></v-col>
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-ash rounded-image"
            ><v-img src="/logos/image-equiticity.jpg" @click="routeToExternal('https://www.equiticity.org/')" :height="300"
              ><template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ><p class="h2-title">Equiticity</p></v-col>
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-red"
            ><v-img src="/logos/image-meoc.jpg" @click="routeToExternal('https://www.meoc618.org/')" :height="300"
              ><template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ></v-col>
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-ash"
            ><v-img
              src="/logos/image-nation-youth-art-movement.jpg" @click="routeToExternal('https://www.nationalyouthartmovement.org/')"
              :height="300"
              ><template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ></v-col>
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-orange"
            ><v-img src="/logos/image-public-narrative.png" @click="routeToExternal('https://publicnarrative.org/')" :height="300"
              ><template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ></v-col>
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-ash"
            ><v-img src="/logos/image-ret-in-k.png" @click="routeToExternal('https://www.retinc.org/')" :height="300"
              ><template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ></v-col>
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-orange"
            ><v-img src="/logos/image-urban-male-network.png" @click="routeToExternal('https://www.urbanmalenetwork.org/')" :height="300"
              ><template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ></v-col>
          <v-col
            cols="12"
            md="4"
            class="fill-height text-center info-card py-12 border-red"
            ><v-img src="/logos/image-vision-of-restoration.png" @click="routeToExternal('http://www.vorhelp.org/')" :height="300"
              ><template #placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular
                    indeterminate
                    :size="70"
                    :width="7"
                    color="purple"
                    aria-label="Contact Us: Loading"
                  ></v-progress-circular>
                </v-row> </template></v-img
          ></v-col> </v-row
      ></v-container>
    </div>
  </div>
</template>

<script setup>
const routeToExternal = (URL) => {
  console.log('opening URL:',URL);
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
  padding: 8 px;

}
.border-red {
  border: 3rem solid red;
  padding: 8 px;
  text-align: bottom;
}
.border-orange {
  border: 3rem solid orangered;
  padding: 8 px;
  text-align: bottom;
}

.remove-background {
  background-color: transparent;
}

.rounded-image {
  border-radius: 20px;
}

</style>
