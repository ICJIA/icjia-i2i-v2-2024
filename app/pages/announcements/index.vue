<template>
  <div style="background: #eee; height: 100%" class="pb-12">
    <v-container
      ><v-row
        ><v-col cols="12">
          <h1 style="text-transform: uppercase" id="special-announcements">
            Special Announcements
          </h1>
        </v-col></v-row
      ></v-container
    >
    <v-container class="">
      <v-row>
        <v-col v-for="n in query.length" :key="n" cols="12" md="4" class="">
          <v-card
            class="mx-auto rounded-xl fill-height hover info-card flexcard px-3 py-3 elevation-10"
            style="height: 100%"
            @click="router.push(`/announcements/${query[n - 1].slug}`)"
          >
            <v-card-item>
              <div style="font-size: 12px; color: #000; font-weight: 900">
                {{ query[n - 1].category.toUpperCase() }}
              </div>
              <div>
                <v-card-title
                  tag="h2"
                  class="hover"
                  style="font-weight: 900; color: #000 !important"
                  >{{ query[n - 1].title.toUpperCase() }}</v-card-title
                >
                <div class="text-caption" style="color: #000">
                  <div v-html="query[n - 1].summary"></div>
                </div>
              </div>
            </v-card-item>
            <v-spacer></v-spacer>
            <v-card-actions>
              <v-spacer></v-spacer>
              <div style="font-size: 14px; font-weight: 700; color: #000">
                {{ formatDate(query[n - 1].postDate) }}
              </div>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { formatDateShort } from "~/composables/useDateFormat";

const { path } = useRoute();
const router = useRouter();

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

const routeTo = (url) => {
  router.push({ path: url });
};
</script>

<style lang="scss" scoped>
.v-card-text {
  flex-grow: 1 !important;
}
</style>

<style lang="scss" scoped>
.flexcard {
  display: flex;
  flex-direction: column;
}
</style>
