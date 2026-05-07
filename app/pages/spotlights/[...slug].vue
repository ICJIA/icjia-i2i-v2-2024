<template>
  <div>
    <div v-if="!isMounted" class="text-center" style="min-height: 1800px;">
      <ThePageLoader></ThePageLoader>
    </div>
    <div v-else>
      <ClientOnly>
        <div class="pb-12">
          <div>
            <div class="px-4">
              <div class="grid grid-cols-12 gap-4">
                <div :class="['col-span-12', cols === 9 ? 'md:col-span-9' : 'md:col-span-12']">
                  <div v-if="data">
                    <div style="margin: 0; padding: 0" class="text-center">
                      <div
                        style="
                          font-size: 24px;
                          margin-top: -17px;
                          margin-left: -20px;
                          margin-right: -20px;

                          font-weight: 900;
                          color: #fff;
                          background: #b34a14;
                        "
                        class="pt-2"
                      >
                        <h1 :id="toSlug(data.title)">
                          {{ data.title.toUpperCase() }}
                        </h1>
                        <div
                          v-if="data && data.tagline && data.tagline.length > 0"
                          style="
                            font-size: 20px;
                            margin-top: -30px;
                            font-style: italic;
                            font-weight: 900;
                            color: #fff;
                            background: #b34a14;
                            margin-left: -20px;
                            margin-right: -20px;
                          "
                          class="mb-4"
                        >
                          {{ data.tagline }}
                        </div>
                        <div class="pt-8 pb-12" v-if="data && data.logo">
                          <UTooltip :text="`Click to visit the ${data.title} website`">
                            <div
                              class="spotlight-avatar elevation-10 info-card"
                              style="
                                margin-top: -25px;
                                background: #333 !important;
                                cursor: pointer;
                              "
                              @click="routeToExternal(data.cohortURL)"
                            >
                              <img
                                alt="Avatar"
                                :src="`https://i2i.icjia-api.cloud${data.logo.data.attributes.url}`"
                                width="130"
                                height="130"
                                style="height: 130px; width: 130px; object-fit: contain; background: #ddd !important;"
                                loading="lazy"
                                decoding="async"
                              />
                            </div>
                          </UTooltip>
                        </div>
                      </div>
                    </div>
                    <div class="px-5 py-3">
                      <ContentDoc
                        :key="data?.title"
                        :value="data"
                        class="markdown-body mt-8 mb-5"
                      >
                        <template #empty>Document not found</template>
                        <template #not-found>Document not found</template>
                      </ContentDoc>
                      <h2 id="website">Website</h2>
                      <div>
                        <a :href="data.cohortURL" target="_blank">{{
                          data.cohortURL
                        }}</a>
                      </div>

                      <div
                        v-if="data.media.data && data.media.data.length > 0"
                        class="mt-12"
                      >
                        <h2
                          v-if="data.mediaTitle"
                          :id="toSlug(data.mediaTitle)"
                        >
                          {{ data.mediaTitle }}
                        </h2>
                        <h2 v-else id="photo-gallery">Photo Gallery</h2>
                        <div v-if="!isMounted"><ThePageLoader /></div>
                        <div v-if="mdAndUp && isMounted" class="px-12 mt-10">
                          <MediaSlider
                            :data="data"
                            :isMounted="isMounted"
                            :title="data?.mediaTitle"
                            :key="Math.random()"
                          ></MediaSlider>
                        </div>
                        <div v-if="smAndDown && isMounted">
                          <MediaSlider
                            :data="data"
                            :title="data?.mediaTitle"
                            :isMounted="isMounted"
                            :key="Math.random()"
                          ></MediaSlider>
                        </div>
                      </div>

                      <div
                        class="text-right pt-10 pr-5"
                        style="font-weight: 700; font-size: 12px"
                      >
                        Page last updated:
                        {{ timeAgo(data.updatedAt) }}
                      </div>
                    </div>
                  </div>
                </div>

                <aside
                  v-if="showTOC"
                  class="col-span-12 md:col-span-3 hidden md:block"
                  style="
                    min-height: 110vh !important;
                    background: #fafafa;
                    margin-top: -4px;
                    margin-bottom: -65px;
                    border-left: 1px solid #eee;
                  "
                >
                  <TheTableOfContents :data="myTocObj" class="toc" />
                </aside>
              </div>
            </div>
          </div>
        </div>
      </ClientOnly>
    </div>
  </div>
</template>

<script setup>
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";
import { timeAgo } from "~/composables/useDateFormat";
// let slugify = require("slugify");
import slugify from "slugify";
definePageMeta({
  middleware: ["is-valid-content"],
});

const { path } = useRoute();
const router = useRouter();

const showTOC = ref(false);
const cols = ref(12);

const sections = ref([]);
let myToc = [];

const { data } = await useAsyncData(`content-spotlights-${path}`, async () => {
  const post = await queryContent().where({ _path: path }).findOne();
  return post;
});
// const redirect = () => {
//   router.push("/404");
// };

const breakpoints = useBreakpoints(breakpointsTailwind);
const smAndDown = breakpoints.smaller("lg");
const mdAndUp = breakpoints.greaterOrEqual("lg");

const myTocObj = ref({ title: "", searchDepth: 2, depth: 2, links: [] });
const isMounted = ref(false);
const model = ref(0);
const clickSlide = (n) => {
  model.value = n;
};

const routeToExternal = (URL) => {
  window.open(URL, "_blank");
};

const toSlug = (str) => {
  return slugify(str, {
    lower: true,
    strict: true,
  });
};

const computedTitle = computed(() => {
  if (data.mediaTitle && data.mediaTitle.length > 0) {
    return data.mediaTitle;
  } else {
    return "Default Title";
  }
  return "test";
});

onMounted(() => {
  isMounted.value = true;
  if (data.value.showTableOfContents) {
    showTOC.value = true;
    cols.value = 9;
    sections.value = Array.from(document.querySelectorAll("h2"));
    myToc = sections.value.map((section) => {
      return {
        id: section.id,
        depth: 2,
        text: section.innerText,
      };
    });

    myTocObj.value = { title: "", searchDepth: 2, depth: 2, links: myToc };
  }
});

const desc = ref(data.value.summary);
const title = ref(`Spotlight on ${data.value.title}`);
const route = useRoute();
const routePath = ref(route.path);
const normalizedPath = routePath.value.endsWith("/") ? routePath.value : `${routePath.value}/`;
const fullPath = ref(`https://i2i.illinois.gov${normalizedPath}`);
useSeoMeta({
  ogTitle: title.value,
  ogUrl: fullPath.value,

  ogDescription: desc.value,
  title: "Spotlight",
});
useHead({
  title: "Spotlight",
  link: [
    {
      rel: "icon",
      type: "image/png",
      href: "/favicon.ico",
    },
  ],
});
</script>

<style scoped>
.spotlight-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto;
}
</style>
