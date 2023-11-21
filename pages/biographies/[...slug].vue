<template>
  <div>{{ data }}</div>
</template>

<script setup>
const { path } = useRoute();
const router = useRouter();
const isMounted = ref(false);
console.log("bio path: ", path);
const { data } = await useAsyncData(`content-${path}`, async () => {
  const item = await queryContent().where({ _path: path }).findOne();
  return item;
});
</script>

<style lang="scss" scoped></style>
