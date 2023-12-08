<template>
  <div><Debug :data="query" /></div>
</template>

<script setup>
const { path } = useRoute();
const router = useRouter();
const isMounted = ref(false);
console.log("announcement path: ", path);
const { data: query } = await useAsyncData(`announcement-${path}`, async () => {
  const item = await queryContent().where({ _path: path }).findOne();
  return item;
});
</script>

<style lang="scss" scoped></style>
