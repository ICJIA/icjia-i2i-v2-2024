<template>
  <div>
    <v-container
      ><v-row
        ><v-col cols="12">
          <h1 style="text-transform: uppercase" id="graduations">
            Graduations
          </h1>
        </v-col></v-row
      ></v-container
    >

    <v-container style="margin-bottom: 100px">
      <v-row>
        <v-col v-for="n in query.length" :key="n" cols="12" md="6" class="">
          <v-card
            class="mx-auto rounded-xl fill-height hover info-card flexcard px-3 py-3 elevation-10"
            style="height: 100%"
            @click="router.push(`/graduations/${query[n - 1].slug}`)"
          >
            <v-card-item>
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                :src="query[n - 1].previewImage"
                :lazy-src="query[n - 1].previewThumbnail"
                :alt="`${query[n - 1].title} - ${query[n - 1].cohort.data.attributes.title} graduation ceremony`"
                cover
                ><template #placeholder>
                  <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                  >
                    <v-progress-circular
                      indeterminate
                      :size="70"
                      :width="7"
                      color="purple"
                      aria-label="Contact Us: Loading"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>

              <div>
                <v-card-title tag="h2" class="hover mt-3" style="font-weight: 900">{{
                  query[n - 1].title.toUpperCase()
                }}</v-card-title>
                <div style="color: #333; font-weight: 700">
                  {{ query[n - 1].cohort.data.attributes.title }}
                </div>
                <div class="text-caption pt-5">
                  <div v-html="query[n - 1].summary"></div>
                </div>
              </div>
            </v-card-item>
            <v-spacer></v-spacer>
            <v-card-actions>
              <v-spacer></v-spacer>
              <div style="font-size: 14px; font-weight: 700" class="pr-8">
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
import { formatDateMonthYear } from "~/composables/useDateFormat";

const { path } = useRoute();
const router = useRouter();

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

const routeTo = (url) => {
  router.push({ path: url });
};
</script>

<style lang="scss" scoped></style>
