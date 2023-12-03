<template>
  <div>{{ query }}</div>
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
