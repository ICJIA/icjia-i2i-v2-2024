<template>
  <div>
    <!-- Add H1 heading for accessibility -->
    <h1 class="sr-only">{{ query.title }}</h1>

    <v-container class="mt-12"
      ><v-row
        ><v-col class="d-flex align-center justify-center">
          <!-- {{ query?.headshotURL }} -->
          <v-card
            elevation="10"
            class="rounded-xl fill-height mx-2"
            style="max-height: 650px; max-width: 600px"
          >
            <v-sheet
              class="text-center pt-5"
              style="
                font-size: 18px;
                background: #f2f2f2;
                min-height: 200px;
                margin-top: -25px;
              "
            >
              <img
                class="rounded-xl mt-12"
                :alt="query.title"
                :src="query?.headshotURL"
                :height="120"
              />
              <v-card-title
                tag="h1"
                class="biography-card-title"
                style="font-weight: 900; color: #000000 !important"
                >{{ query.title }}</v-card-title
              >
              <v-card-subtitle
                v-if="query.position"
                class="pb-10 biography-card-subtitle"
                style="
                  margin-top: -5px;
                  font-size: 16px;
                  font-weight: 700;
                  color: #000000 !important;
                "
                >{{ query.position }}
              </v-card-subtitle>
            </v-sheet>

            <v-card-text
              v-if="query.description"
              class="text-center pt-8 pb-12 px-5 fill-height biography-card-text"
              style="
                font-size: 15px;
                background: #d4a047;
                color: #000;
                font-weight: 700;
              "
              v-html="query.description"
            ></v-card-text>
          </v-card> </v-col></v-row
    ></v-container>
    <v-container class="pb-12"
      ><v-row
        ><v-col class="d-flex align-center justify-center">
          <v-btn variant="text" to="/" style="font-weight: 700"
            >&laquo;&nbsp;Back to Home</v-btn
          >&nbsp;|&nbsp;
          <v-btn variant="text" to="/biographies" style="font-weight: 700"
            >All i2i team members&nbsp;&raquo;</v-btn
          ></v-col
        ></v-row
      ></v-container
    >
  </div>
</template>

<script setup>
const { path } = useRoute();
const router = useRouter();
definePageMeta({
  middleware: ["is-valid-content"],
});
const isMounted = ref(false);
const { data: query } = await useAsyncData(`content-${path}`, async () => {
  const item = await queryContent().where({ _path: path }).findOne();
  return item;
});

const desc = ref(query.value.summary);
const title = ref(query.value.title);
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
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Force black text on biography cards for AAA contrast compliance */
.v-sheet[style*="background: #f2f2f2"] .v-card-title,
.v-sheet[style*="background:#f2f2f2"] .v-card-title,
.v-sheet[style*="background: #f2f2f2"] .v-card-subtitle,
.v-sheet[style*="background:#f2f2f2"] .v-card-subtitle {
  color: #000000 !important;
}

.v-card-subtitle {
  color: #000000 !important;
}

.v-card-title {
  color: #000000 !important;
}
</style>
