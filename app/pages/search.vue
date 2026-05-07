<template>
  <div>
    <keep-alive>
      <div class="container mx-auto px-4 mb-12">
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

        <form class="pl-2 mt-4" style="margin-top: -15px;">
          <label for="textfield" class="block font-bold text-sm mb-1">Search i2i</label>
          <input
            id="textfield"
            ref="textfield"
            v-model="query"
            type="search"
            autocomplete="off"
            placeholder="Enter search term"
            class="search-input"
            @input="instantSearch"
            @keypress.enter.prevent
          />
        </form>

        <div class="text-center">
          <button
            type="button"
            class="search-clear-btn"
            aria-label="Clear search results"
            @click.prevent="clearAll"
          >Clear</button>
        </div>
        <div v-if="result && query?.length" class="mt-10">
          <!-- <div class="text-center">
            <h2>Search results:</h2>
          </div> -->
          <div v-if="result.length">
            <NuxtLink
              v-for="(result, index) in result"
              :key="`fuse-${index}`"
              :to="result.item.path"
              class="search-result-card hover info-card"
            >
              <div
                class="text-right mb-8"
                style="font-weight: 900; font-size: 0.75rem; color: #00376b;"
              >
                {{ result.item.url }}
              </div>
              <h2 style="border-bottom: 0px;">{{ result.item.title }}</h2>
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
            </NuxtLink>
          </div>
        </div>
      </div>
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
.search-input {
  display: block;
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 900;
  background: #fff;
  color: #000;
}

.search-input:focus {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}

.search-clear-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 4px;
  background: #0d47a1; /* blue-darken-4 */
  color: #fff;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  margin-right: 0.75rem;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
}

.search-clear-btn:hover { background: #0a3a82; }
.search-clear-btn:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }

.search-result-card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: #f5f5f5; /* grey-lighten-4 */
  border-radius: 4px;
  padding: 1.25rem;
  margin: 2.5rem 1.25rem;
  text-align: left;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
  transition: box-shadow 0.2s, transform 0.2s;
}

.search-result-card:hover {
  box-shadow: 0 6px 6px -3px rgba(0,0,0,0.2),
              0 10px 14px 1px rgba(0,0,0,0.14),
              0 4px 18px 3px rgba(0,0,0,0.12);
  transform: translateY(-2px);
}

.search-result-card:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}

.info-card:focus {
  outline: 0.125rem solid #1976d2 !important;
  outline-offset: 0.125rem !important;
  box-shadow: 0 0 0 0.25rem rgba(25, 118, 210, 0.2) !important;
}
</style>
