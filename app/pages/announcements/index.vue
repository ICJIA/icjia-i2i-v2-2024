<template>
  <div style="background: #eee; height: 100%" class="pb-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12">
          <h1 style="text-transform: uppercase" id="special-announcements">
            Special Announcements
          </h1>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4">
      <div class="grid grid-cols-12 gap-4">
        <div v-for="n in query.length" :key="n" class="col-span-12 md:col-span-4">
          <NuxtLink
            :to="`/announcements/${query[n - 1].slug}`"
            class="list-card"
          >
            <div class="list-card-item">
              <div style="font-size: 12px; color: #000; font-weight: 900">
                {{ query[n - 1].category.toUpperCase() }}
              </div>
              <h2 class="list-card-title" style="font-weight: 900; color: #000 !important">
                {{ query[n - 1].title.toUpperCase() }}
              </h2>
              <div class="text-caption" style="color: #000">
                <div v-html="query[n - 1].summary"></div>
              </div>
            </div>
            <div class="list-card-actions">
              <div style="font-size: 14px; font-weight: 700; color: #000">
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
import { formatDateShort } from "~/composables/useDateFormat";

const { path } = useRoute();

const { data: query } = await useAsyncData("announcements", () =>
  queryContent("/announcements/").sort({ postDate: -1 }).find(),
);

const formatDate = (date) => {
  return formatDateShort(date);
};

const desc = ref("Special Announcements");
const title = ref("Special Announcements");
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
