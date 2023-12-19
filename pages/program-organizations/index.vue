<template>
  <div>
    <HomeProgramOrganizations />
  </div>
</template>

<script setup>
const desc = ref("i2i Program Organizations");
const title = ref("i2i Program Organizations");
const route = useRoute();
const routePath = ref(route.path);
let fullPath = ref(`https://i2i.icjia.dev${routePath.value}`);
useSeoMeta({
  title: title.value,
  ogTitle: title.value,
  ogUrl: fullPath.value,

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
