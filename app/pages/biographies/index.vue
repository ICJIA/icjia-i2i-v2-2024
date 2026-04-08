<template>
  <div style="background: #fff" class="pb-12">
    <v-container fluid
      ><v-row
        ><v-col cols="12">
          <h1 style="text-transform: uppercase">Meet the Team</h1>
        </v-col></v-row
      ></v-container
    >
    <v-container class="" fluid>
      <v-row>
        <v-col v-for="n in query.length" :key="n" cols="12" md="4" class="mb-8">
          <!-- <div class="text-right rounded-0" style="margin-top: -130px">
            <v-btn variant="text"><v-icon>mdi-link</v-icon></v-btn>
          </div> -->
          <v-card
            elevation="10"
            class="rounded-xl fill-height hover mx-2"
            @click="routeTo(`/biographies/${query[n - 1].slug}`)"
          >
            <v-sheet
              class="text-center pt-5"
              style="
                font-size: 20px;
                background: #ededed;
                min-height: 200px;
                margin-top: -25px;
              "
            >
              <img
                class="rounded-xl mt-12"
                :alt="query[n - 1].title"
                :src="`${query[n - 1].headshotURL}`"
                :height="175"
              />
              <!-- <img
                v-else
                class="mt-12 rounded-lg"
                alt="Photo"
                :width="130"
                src="/headshot.png"
              /> -->
              <v-card-title
                tag="h2"
                class="hover biography-card-title"
                style="font-weight: 900; color: #000000 !important"
                >{{ query[n - 1].title }}</v-card-title
              >
              <v-card-subtitle
                v-if="query[n - 1].position"
                class="pb-10 biography-card-subtitle"
                style="
                  margin-top: -5px;
                  font-size: 16px;
                  font-weight: 700;
                  color: #000000 !important;
                "
                >{{ query[n - 1].position }}
              </v-card-subtitle>
            </v-sheet>

            <v-card-text
              v-if="query[n - 1].description"
              class="text-center pt-8 pb-12 px-5 fill-height biography-card-text"
              style="
                font-size: 15px;
                background: #d4a047;
                color: #000;
                font-weight: 700;
              "
              v-html="query[n - 1].description"
            ></v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    <!-- <div class="px-12">
      <pre>
      <h3>Query data:</h3>
      {{ query[0].headshot.data.attributes.formats.large.url }}

      </pre>
    </div> -->
  </div>
</template>

<script setup>
const { path } = useRoute();
const router = useRouter();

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

const routeTo = (url) => {
  router.push({ path: url });
};
</script>

<style lang="scss" scoped>
.v-card-text {
  flex-grow: 1 !important;
}

/* Force black text on biography cards for AAA contrast compliance */
.v-sheet[style*="background: #ededed"] .v-card-title,
.v-sheet[style*="background:#ededed"] .v-card-title,
.v-sheet[style*="background: #ededed"] .v-card-subtitle,
.v-sheet[style*="background:#ededed"] .v-card-subtitle {
  color: #000000 !important;
}

.v-card-subtitle {
  color: #000000 !important;
}

.v-card-title {
  color: #000000 !important;
}
</style>

<style lang="scss" scoped></style>
