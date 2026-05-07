<template>
  <div>
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12">
          <h1 style="text-transform: uppercase" id="graduations">
            Graduations
          </h1>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4" style="margin-bottom: 100px">
      <div class="grid grid-cols-12 gap-4">
        <div v-for="n in query.length" :key="n" class="col-span-12 md:col-span-6">
          <NuxtLink
            :to="`/graduations/${query[n - 1].slug}`"
            class="list-card"
          >
            <div class="list-card-item">
              <img
                loading="lazy"
                decoding="async"
                class="list-card-img rounded-xl"
                :src="query[n - 1].previewImage"
                :alt="`${query[n - 1].title} - ${query[n - 1].cohort.data.attributes.title} graduation ceremony`"
              />

              <div>
                <h2 class="list-card-title mt-3" style="font-weight: 900">{{
                  query[n - 1].title.toUpperCase()
                }}</h2>
                <div style="color: #333; font-weight: 700">
                  {{ query[n - 1].cohort.data.attributes.title }}
                </div>
                <div class="text-caption pt-5">
                  <div v-html="query[n - 1].summary"></div>
                </div>
              </div>
            </div>
            <div class="list-card-actions">
              <div style="font-size: 14px; font-weight: 700" class="pr-8">
                {{ formatDate(query[n - 1].postDate) }}
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { formatDateMonthYear } from "~/composables/useDateFormat";

const { path } = useRoute();

const { data: query } = await useAsyncData("graduations", () =>
  queryContent("/graduations/").sort({ postDate: -1 }).find(),
);

const formatDate = (date) => {
  return formatDateMonthYear(date);
};

const desc = ref("I2I graduations");
const title = ref("graduations");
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

<style lang="scss" scoped>
.list-card {
  display: flex;
  flex-direction: column;
  margin-left: auto;
  margin-right: auto;
  height: 100%;
  background: #fff;
  color: #000;
  border-radius: 12px;
  padding: 12px;
  text-decoration: none;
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

.list-card-item {
  flex-grow: 1;
}

.list-card-img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.list-card-title {
  font-size: 1.5rem;
  margin: 0.5rem 0;
}

.list-card-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: auto;
  padding-top: 1rem;
}
</style>
