<template>
  <div>
    <v-container
      ><v-row
        ><v-col cols="12">
          <h2>Meet the Team</h2>
        </v-col></v-row
      ></v-container
    >
    <v-container class="">
      <v-row>
        <v-col v-for="n in query.length" :key="n" cols="12" sm="4">
          <v-card
            elevation="10"
            class="bg-grey-lighten-4 px-5 py-5 my-2 info-card"
            style="min-height: 550px"
          >
            <h4 class="text-center">{{ query[n - 1].attributes }}</h4>
            <div class="text-center" style="font-size: 18px">
              <img
                width="100"
                :alt="query[n - 1].title"
                :src="`https://i2i.icjia-api.cloud${
                  query[n - 1].headshot.data.attributes.formats.thumbnail.url
                }`"
              />
              <v-card-title>{{ query[n - 1].title }}</v-card-title>
              <v-card-subtitle style="margin-top: -5px"
                >{{ query[n - 1].position }}
              </v-card-subtitle>
            </div>

            <v-card-text
              class="text-left"
              style="font-size: 14px"
              v-html="query[n - 1].description"
            ></v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    <!-- <div class="px-12">
      <pre>
      <h3>Query data:</h3>
      {{ query[0].headshot.data.attributes.formats.thumbnail.url }}

      </pre>
    </div> -->
  </div>
</template>

<script setup>
import moment from "moment";
import _ from "lodash";
const { path } = useRoute();
const router = useRouter();

const { data: query } = await useAsyncData("biographies", () =>
  queryContent("/biographies/").find()
);

useHead({
  title: "Biographies",
});
</script>

<style lang="scss" scoped>
.v-card-text {
  flex-grow: 1 !important;
}
</style>

<style lang="scss" scoped></style>
