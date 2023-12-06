<template>
  <div
    style="
      background: #0e4474;
      border-bottom: 1px solid #aaa;
      font-size: 13px;
      z-index: 99999 !important;
    "
    class="text-left pr-5 pl-5 py-1 elevation-0"
  >
    <nuxt-link to="/" class="breadcrumb-link" style="color: white"
      >i2i HOME</nuxt-link
    >
    <span style="color: #fff" class="breadcrumb-link"
      >&nbsp;&nbsp;>&nbsp;&nbsp;</span
    >
    <span class="breadcrumb-link" style="color: #fff">{{
      makeTitle(route.path.toUpperCase())
    }}</span>
  </div>
</template>

<script setup>
const route = useRoute();

const makeTitle = (slug) => {
  // remove initial slash
  slug = slug.replace(/^\/+/g, "").replace("/", " > ");

  const words = slug.split("-");

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    words[i] = word.charAt(0).toUpperCase() + word.slice(1);
  }

  return words.join(" ");
};
</script>

<style scoped>
.breadcrumb-link {
  font-size: 12px;
}
</style>
