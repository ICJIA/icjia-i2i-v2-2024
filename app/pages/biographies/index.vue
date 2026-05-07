<template>
  <div style="background: #fff" class="pb-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12">
          <h1 style="text-transform: uppercase">Meet the Team</h1>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4">
      <div class="grid grid-cols-12 gap-4">
        <div v-for="n in query.length" :key="n" class="col-span-12 md:col-span-4 mb-8">
          <NuxtLink
            :to="`/biographies/${query[n - 1].slug}`"
            class="list-card bio-card"
          >
            <div
              class="bio-card-header text-center pt-5"
              style="font-size: 20px; background: #ededed; min-height: 200px"
            >
              <img
                loading="lazy"
                decoding="async"
                class="rounded-xl mt-12 bio-card-headshot"
                :alt="query[n - 1].title"
                :src="`${query[n - 1].headshotURL}`"
                width="175"
                height="175"
              />
              <h2
                class="biography-card-title"
                style="font-weight: 900; color: #000000 !important"
              >{{ query[n - 1].title }}</h2>
              <div
                v-if="query[n - 1].position"
                class="pb-10 biography-card-subtitle"
                style="
                  margin-top: -5px;
                  font-size: 16px;
                  font-weight: 700;
                  color: #000000 !important;
                "
              >{{ query[n - 1].position }}</div>
            </div>

            <div
              v-if="query[n - 1].description"
              class="text-center pt-8 pb-12 px-5 biography-card-text"
              style="
                font-size: 15px;
                background: #d4a047;
                color: #000;
                font-weight: 700;
                flex-grow: 1;
              "
              v-html="query[n - 1].description"
            ></div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { path } = useRoute();

const { data: query } = await useAsyncData("biographies", () =>
  queryContent("/biographies/").sort({ lastName: 1 }).find(),
);

const desc = ref("Meet the Team");
const title = ref("Meet the Team");
const route = useRoute();
const routePath = ref(route.path);
const normalizedPath = routePath.value.endsWith("/") ? routePath.value : `${routePath.value}/`;
const fullPath = ref(`https://i2i.illinois.gov${normalizedPath}`);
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

<style lang="scss" scoped>
.list-card {
  display: flex;
  flex-direction: column;
  margin-left: auto;
  margin-right: auto;
  height: 100%;
  color: #000;
  border-radius: 12px;
  text-decoration: none;
  overflow: hidden;
  box-shadow: 0 6px 6px -3px rgba(0, 0, 0, 0.2),
    0 10px 14px 1px rgba(0, 0, 0, 0.14),
    0 4px 18px 3px rgba(0, 0, 0, 0.12);
  transition: box-shadow 0.2s, transform 0.2s;
}

.list-card:hover {
  box-shadow: 0 8px 10px -5px rgba(0, 0, 0, 0.2),
    0 16px 24px 2px rgba(0, 0, 0, 0.14),
    0 6px 30px 5px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.list-card:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}

.bio-card-header {
  padding-top: 1.25rem;
}

.bio-card-headshot {
  width: 175px;
  height: 175px;
  object-fit: cover;
  display: inline-block;
}

.biography-card-title {
  font-size: 1.25rem;
  margin: 0.5rem 0 0;
  padding: 0 1rem;
  color: #000000 !important;
}

.biography-card-subtitle {
  padding: 0 1rem;
  color: #000000 !important;
}

.biography-card-text {
  flex-grow: 1;
}
</style>
