<template>
  <div>
    <v-container fluid
      ><v-row
        ><v-col>
          <h1>{{ data.title }}</h1>

          <pre>{{ data }}</pre>
        </v-col></v-row
      ></v-container
    >
  </div>
</template>

<script setup>
let isMounted = ref(false);
const { path, params } = useRoute();
const router = useRouter();

const { data } = await useAsyncData(`content-spotlights-${path}`, async () => {
  const post = await queryContent().where({ _path: path }).findOne();
  return post;
});

useHead({
  title: () => {
    return `Spotlight - ${data.value.title}`;
  },
});
</script>

<style lang="scss" scoped></style>
