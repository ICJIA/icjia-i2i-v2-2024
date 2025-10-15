<template>
  <div>
    <HomeResources />
  </div>
</template>

<script setup>
const desc = ref("i2i Resources");
const title = ref("i2i Resources");
const route = useRoute();
const routePath = ref(route.path);
let fullPath = ref(`https://i2i.illinois.gov${routePath.value}`);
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
