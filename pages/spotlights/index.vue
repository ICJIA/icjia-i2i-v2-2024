<template>
  <div style="background: #eee; padding-bottom: 100px">
    <v-container fluid
      ><v-row
        ><v-col cols="12">
          <h1 style="text-transform: uppercase">Cohort Spotlights</h1>
        </v-col></v-row
      ></v-container
    >
    <v-container fluid v-if="query && query.length > 0"
      ><v-row
        ><v-col v-for="n in query.length" :key="n" cols="12" md="4">
          <CardVertical :data="query[n - 1]"></CardVertical> </v-col></v-row
    ></v-container>
  </div>
</template>

<script setup>
// import moment from "moment";
// import _ from "lodash";
const { path } = useRoute();
const router = useRouter();

const { data: query } = await useAsyncData("spotlights", () =>
  queryContent("/spotlights/").sort({ title: 1 }).find()
);

useHead({
  title: "Cohort Spotlights",
});
</script>

<style lang="scss" scoped>
.v-card-text {
  flex-grow: 1 !important;
}
</style>

<style lang="scss" scoped></style>
