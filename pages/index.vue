<template>
  <div>
    <HomeSplash :key="Math.random()"></HomeSplash>
    <div v-if="isMounted">
      <HomeDirectory> </HomeDirectory>
      <!-- <HomeProgramOverview></HomeProgramOverview>
      <HomeProgramApproach></HomeProgramApproach>
      <HomeCohorts></HomeCohorts>
      <HomeResources></HomeResources>
      <HomeContact></HomeContact> -->
    </div>
    <div v-else>
      <ThePageLoader></ThePageLoader>
    </div>
  </div>
</template>

<script setup>
let isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
});

const title = ref("Home");
const desc = ref(
  "The Illinois Criminal Justice Information Authority (ICJIA) has launched a new capacity-building hub for statewide community- based organizations entitled Institute 2 Innovate (i2i)."
);
const route = useRoute();

let fullPath = ref(`https://i2i.illinois.gov`);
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

<style>
.white-heading {
  color: #fff !important;
}
.dark-rule {
  border-bottom: 1px solid #000 !important;
}
</style>
