<template>
  <div>
    <h1 class="sr-only">Home - Institute 2 Innovate (i2i)</h1>
    <p class="sr-only">
      Welcome to Institute 2 Innovate (i2i), a capacity-building hub by the
      Illinois Criminal Justice Information Authority for statewide
      community-based organizations.
    </p>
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
const isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
});

const title = ref("Home");
const desc = ref(
  "The Illinois Criminal Justice Information Authority (ICJIA) has launched a new capacity-building hub for statewide community- based organizations entitled Institute 2 Innovate (i2i).",
);
const route = useRoute();

const fullPath = ref(`https://i2i.illinois.gov`);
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
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.white-heading {
  color: #fff !important;
}
.dark-rule {
  border-bottom: 1px solid #000 !important;
}
</style>
