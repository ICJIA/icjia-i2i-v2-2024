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
              webinars, workshops, in-person workshops, in-person consultation,
              etc.) on various topics to strengthen their organization's
              infrastructure.
            </div>
          </v-col></v-row
        ></v-container
      >

      <v-container>
        <v-row>
          <v-col cols="12" md="4">
<<<<<<< HEAD
          <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-blue">
            <v-img
              src="/logos/image-bcc.png" 
              height="150"
              @click="routeToExternal('https://www.truebelieverscc.org/')"></v-img>
              <v-card-text class="heavy-900 resource-title">True Believers</v-card-text>
            </v-card>
               
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-blue">
            <v-img
              src="/logos/image-chmbt.png"
              height="150"
              @click="routeToExternal('https://www.chmbibletheatre.org/')"></v-img>
              <v-card-text class="large-text resource-title">CHM Bible Theatre Productions,Inc.</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-blue">
            <v-img
              src="/logos/image-equiticity.jpg" 
              height="150"
              @click="routeToExternal('https://www.equiticity.org/')"></v-img>
              <v-card-text class="heavy-900 resource-title">Equiticity</v-card-text>
            </v-card>  
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-ash">
            <v-img
              src="/logos/image-meoc2.jpg" 
              height="150"
              cover
              @click="routeToExternal('https://www.meoc618.org/')"></v-img>
              <v-card-text class="large-text resource-title">Metro East Organizing coalition(MEOC)</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-ash">
            <v-img
              src="/logos/image-nation-youth-art-movement.jpg" 
              height="150"
              cover
              @click="routeToExternal('https://www.nationalyouthmovement.org/')"></v-img>
              <v-card-text class="large-text resource-title">National Youth Art Movement</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-ash">
            <v-img
              src="/logos/image-public-narrative.png" 
              height="150"
              cover
              @click="routeToExternal('https://www.publicnarrative.org/')"></v-img>
              <v-card-text class="heavy-900 resource-title">Public Narrative</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-blue">
            <v-img
              src="/logos/image-ret-in-k.png" 
              height="150"
              @click="routeToExternal('https://www.retinc.org/')"></v-img>
              <v-card-text class="large-text resource-title">Reassemble Education</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-blue">
            <v-img
              src="/logos/image-urban-male-network.png" 
              height="150"
              @click="routeToExternal('https://www.urbanmalenetwork.org/')"></v-img>
              <v-card-text class="heavy-900 resource-title" style="white-space: normal">Urban Male Network</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-blue">
            <v-img
              src="/logos/image-vision-of-restoration.png" 
              height="150"
              @click="routeToExternal('https://www.vorhelp.org/')"></v-img>
              <v-card-text class="heavy-900 resource-title">Vision of Restoration</v-card-text>
=======
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-orange"
            >
              <v-img
                src="/logos/image-bcc.png"
                height="300"
                @click="routeToExternal('https://www.truebelieverscc.org/')"
              ></v-img>
              <v-card-text class="heavy-900 resource-title"
                >True Believers</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-ash"
            >
              <v-img
                src="/logos/image-chmbt.png"
                height="300"
                @click="routeToExternal('https://www.chmbibletheatre.org/')"
              ></v-img>
              <v-card-text class="large-text resource-title"
                >CHM Bible Theatre Productions,Inc.</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-ash"
            >
              <v-img
                src="/logos/image-equiticity.jpg"
                height="300"
                @click="routeToExternal('https://www.equiticity.org/')"
              ></v-img>
              <v-card-text class="heavy-900 resource-title"
                >Equiticity</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-red"
            >
              <v-img
                src="/logos/image-meoc2.jpg"
                height="300"
                cover
                @click="routeToExternal('https://www.meoc618.org/')"
              ></v-img>
              <v-card-text class="large-text resource-title"
                >Metro East Organizing coalition(MEOC)</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-ash"
            >
              <v-img
                src="/logos/image-nation-youth-art-movement.jpg"
                height="300"
                cover
                @click="
                  routeToExternal('https://www.nationalyouthmovement.org/')
                "
              ></v-img>
              <v-card-text class="large-text resource-title"
                >National Youth Art Movement</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-orange"
            >
              <v-img
                src="/logos/image-public-narrative.png"
                height="300"
                cover
                @click="routeToExternal('https://www.publicnarrative.org/')"
              ></v-img>
              <v-card-text class="heavy-900 resource-title"
                >Public Narrative</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-ash"
            >
              <v-img
                src="/logos/image-ret-in-k.png"
                height="300"
                @click="routeToExternal('https://www.retinc.org/')"
              ></v-img>
              <v-card-text class="large-text resource-title"
                >Reassemble Education & Training Inc (RETINC)</v-card-text
              >
>>>>>>> main
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-orange"
            >
              <v-img
                src="/logos/image-urban-male-network.png"
                height="300"
                @click="routeToExternal('https://www.urbanmalenetwork.org/')"
              ></v-img>
              <v-card-text
                class="heavy-900 resource-title"
                style="white-space: normal"
                >Urban Male Network</v-card-text
              >
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="d-flex flex-column elevation-10 text-center info-card rounded-xl border-red"
            >
              <v-img
                src="/logos/image-vision-of-restoration.png"
                height="300"
                @click="routeToExternal('https://www.vorhelp.org/')"
              ></v-img>
              <v-card-text class="heavy-900 resource-title"
                >Vision of Restoration</v-card-text
              >
            </v-card>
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
  font-weight: 600;
  white-space: normal;
}

.large-text {
  font-weight: 600;
  flex-grow: 1 !important;
}
.border-ash {
  border: 4rem solid rgb(236, 138, 18);
  border-radius: 5px;
  padding: 5 px;
}
.border-blue {
  border: 4rem solid rgba(34, 115, 236, 0.967);
  border-radius: 5px;
  padding: 5px;
}
.resource-title {
  font-size: 18px;
}
</style>
