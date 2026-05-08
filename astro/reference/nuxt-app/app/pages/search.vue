<template>
  <div data-aos="fade-in">
    <keep-alive>
      <v-container class="mb-12"
        ><v-row
          ><v-col>
            <h1>Search</h1>
            <div
              class="text-right"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {{ result.length }} search
              {{ result.length === 1 ? "result" : "results" }} found
            </div>

            <v-form class="pl-2 mt-4" style="margin-top: -15px">
              <v-text-field
                id="textfield"
                ref="textfield"
                v-model="query"
                autocomplete="off"
                clearable
                label="Search i2i"
                placeholder="Enter search term"
                style="font-weight: 900"
                @input="instantSearch"
                @keypress.enter.prevent
              />
            </v-form>

            <div class="text-center">
              <v-btn
                class="mr-3"
                color="blue-darken-4"
                aria-label="Clear search results"
                @click.prevent="clearAll"
                >Clear</v-btn
              >
            </div>
            <div v-if="result && query?.length" class="mt-10">
              <!-- <div class="text-center">
                <h2>Search results:</h2>
              </div> -->
              <div v-if="result.length">
                <v-card
                  v-for="(result, index) in result"
                  :key="`fuse-${index}`"
                  class="px-5 py-5 mx-5 my-10 hover text-left info-card"
                  elevation="2"
                  color="grey-lighten-4"
                  role="article"
                  tabindex="0"
                  :aria-label="`Search result: ${result.item.title}. Press Enter to navigate.`"
                  @click="navigateTo(result.item)"
                  @keydown.enter="navigateTo(result.item)"
                  @keydown.space.prevent="navigateTo(result.item)"
                >
                  <div
                    class="text-right mb-8"
                    style="font-weight: 900; font-size: 0.75rem; color: #00376b"
                  >
                    {{ result.item.url }}
                  </div>
                  <h2 style="border-bottom: 0px">{{ result.item.title }}</h2>
                  <p class="mt-2">{{ result.item.summary }}</p>
                  <!-- <p>{{ result.item }}</p> -->
                  <!-- <p
                    style="
                      font-size: 11px;
                      font-weight: 900;
                      border: 1px solid #ccc;
                      display: inline-block;
                      float: right;
                      padding: 5px;
                      background: #ddd;
                      color: #000;
                    "
                    class="mt-2"
                  >
                    Score: {{ result.score }}
                  </p> -->
                </v-card>
              </div>
            </div>
          </v-col></v-row
        ></v-container
      >
    </keep-alive>
  </div>
</template>

<script setup>
import Fuse from "fuse.js";
import searchIndex from "../src/searchIndex.json";

const desc = ref("Search i2i");
const title = ref("Search i2i");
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

const options = {
  isCaseSensitive: false,
  includeScore: true,
  shouldSort: true,
  includeMatches: true,
  findAllMatches: true,
  minMatchCharLength: 2,
  location: 0,
  threshold: 0.4,
  distance: 500,
  useExtendedSearch: false,
  ignoreLocation: false,
  ignoreFieldNorm: false,
  keys: ["title", "slug", "summary", "searchMeta", "rawText"],
};
const query = ref("");

const fuse = new Fuse(searchIndex, options);

const result = ref(fuse.search(query.value.toLowerCase));

const instantSearch = () => {
  result.value = fuse.search(query.value);
};

const showIndex = ref(false);
const toggleIndex = () => {
  showIndex.value = !showIndex.value;
};

watch(query, (val) => {
  if (!val) {
    result.value = [];
  }
});

const router = useRouter();
const navigateTo = (item) => {
  router.push({ path: item.path });
};

const clearAll = () => {
  query.value = "";
  result.value = [];
  showIndex.value = false;
  const el = document.getElementById("textfield");
  el.focus();
};

onMounted(() => {
  const el = document.getElementById("textfield");
  el.focus();
});
</script>

<style lang="scss" scoped>
.info-card:focus {
  outline: 0.125rem solid #1976d2 !important;
  outline-offset: 0.125rem !important;
  box-shadow: 0 0 0 0.25rem rgba(25, 118, 210, 0.2) !important;
}
</style>
