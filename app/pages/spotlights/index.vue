<template>
  <div style="background: #eee; padding-bottom: 100px">
    <v-container
      ><v-row
        ><v-col cols="12">
          <h1 style="text-transform: uppercase">Cohort Spotlights</h1>
        </v-col></v-row
      ></v-container
    >
    <v-container v-if="query && query.length > 0"
      ><v-row
        ><v-col v-for="n in query.length" :key="n" cols="12" md="4">
          <CardVertical :data="query[n - 1]"></CardVertical> </v-col></v-row
    ></v-container>
  </div>
</template>

<script setup>
const { path } = useRoute();
const router = useRouter();

const { data: query } = await useAsyncData("spotlights", () =>
  queryContent("/spotlights/").sort({ title: 1 }).find(),
);

const desc = ref("Cohort Spotlights");
const title = ref("Cohort Spotlights");
const route = useRoute();
const routePath = ref(route.path);
const normalizedPath = routePath.value.endsWith("/") ? routePath.value : `${routePath.value}/`;
const fullPath = ref(`https://i2i.illinois.gov${normalizedPath}`);
useSeoMeta({
  title: title.value,
  ogTitle: title.value,
  ogUrl: fullPath.value,
  description: desc.value,
  ogDescription: desc.value,
});
useHead({
  link: [
    {
      rel: "icon",
      type: "image/png",
      href: "/favicon.ico",
    },
  ],
});
</script>

<style lang="scss" scoped>
.v-card-text {
  flex-grow: 1 !important;
}
</style>

<style lang="scss" scoped></style>
