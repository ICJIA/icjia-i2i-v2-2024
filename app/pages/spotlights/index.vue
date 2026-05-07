<template>
  <div style="background: #eee; padding-bottom: 100px">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12">
          <h1 style="text-transform: uppercase">Cohort Spotlights</h1>
        </div>
      </div>
    </div>
    <div v-if="query && query.length > 0" class="container mx-auto px-4">
      <div class="grid grid-cols-12 gap-4">
        <div v-for="n in query.length" :key="n" class="col-span-12 md:col-span-4">
          <CardVertical :data="query[n - 1]"></CardVertical>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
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

<style lang="scss" scoped></style>
