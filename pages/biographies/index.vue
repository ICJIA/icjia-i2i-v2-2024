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
        <v-col v-for="n in 5" :key="n" cols="12" sm="4">
          <v-card
            elevation="10"
            class="bg-grey-lighten-3 px-5 py-5 my-2 info-card"
            style="min-height: 400px"
          >
            <h3>Profile Card here</h3>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    <div class="px-12">
      <h3>Query data:</h3>
      {{ query }}
    </div>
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
