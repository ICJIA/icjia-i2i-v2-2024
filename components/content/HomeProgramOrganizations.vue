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
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #19509f;
                color: white;
                text-align: center;
                height: 300px;
                border: 16px solid #19509f;
              "
            >
              <v-img
                src="/logos/image-bcc.png"
                height="150"
                @click="routeToExternal('https://www.truebelieverscc.org/')"
              ></v-img>
              <v-card-title class="resource-title">True Believers</v-card-title>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #19509f;
                color: white;
                text-align: center;
                height: 300px;
                border: 16px solid #19509f;
              "
            >
              <v-img
                src="/logos/image-chmbt.png"
                height="150"
                @click="routeToExternal('https://www.chmbibletheatre.org/')"
              ></v-img>
              <v-card-title class="resource-title"
                >CHM Bible Theatre Productions,Inc.</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #19509f;
                color: white;
                text-align: center;
                height: 300px;
                border: 16px solid #19509f;
              "
            >
              <v-img
                src="/logos/image-equiticity.jpg"
                height="150"
                @click="routeToExternal('https://www.equiticity.org/')"
              ></v-img>
              <v-card-title class="resource-title">Equiticity</v-card-title>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #fea30b;
                color: black;
                text-align: center;
                height: 300px;
                border: 16px solid #fea30b;
              "
            >
              <v-img
                src="/logos/image-meoc2.jpg"
                height="150"
                @click="routeToExternal('https://www.meoc618.org/')"
              ></v-img>
              <v-card-title class="resource-title"
                >Metro East Organizing coalition(MEOC)</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #fea30b;
                color: black;
                text-align: center;
                height: 300px;
                border: 16px solid #fea30b;
              "
            >
              <v-img
                src="/logos/image-nation-youth-art-movement.jpg"
                height="150"
                @click="
                  routeToExternal('https://www.nationalyouthmovement.org/')
                "
              ></v-img>
              <v-card-title class="resource-title"
                >National Youth Art Movement</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #fea30b;
                color: black;
                text-align: center;
                height: 300px;
                border: 16px solid #fea30b;
              "
            >
              <v-img
                src="/logos/image-public-narrative.png"
                height="150"
                @click="routeToExternal('https://www.publicnarrative.org/')"
              ></v-img>
              <v-card-title class="resource-title"
                >Public Narrative</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #19509f;
                color: white;
                text-align: center;
                height: 300px;
                border: 16px solid #19509f;
                overflow: auto;
              "
            >
              <v-img
                src="/logos/image-ret-in-k.png"
                height="150"
                @click="routeToExternal('https://www.retinc.org/')"
              ></v-img>
              <v-card-title class="resource-title"
                >Reassemble Education & Training Inc(RETINC)</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #19509f;
                color: white;
                text-align: center;
                height: 300px;
                border: 16px solid #19509f;
                overflow: auto;
              "
            >
              <v-img
                src="/logos/image-urban-male-network.png"
                height="150"
                @click="routeToExternal('https://www.urbanmalenetwork.org/')"
              ></v-img>
              <v-card-title class="resource-title"
                >Urban Male Network</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card
              class="rounded-xl info-card elevation-10 d-flex flex-column pb-3 px-3 pt-4"
              style="
                background: #19509f;
                color: white;
                text-align: center;
                height: 300px;
                border: 16px solid #19509f;
                overflow: auto;
              "
            >
              <v-img
                src="/logos/image-vision-of-restoration.png"
                height="150"
                @click="routeToExternal('https://www.vorhelp.org/')"
              ></v-img>
              <v-card-title class="resource-title"
                >Vision of Restoration</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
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

.resource-title {
  font-size: 18px;
  font-weight: 600;
}
</style>
