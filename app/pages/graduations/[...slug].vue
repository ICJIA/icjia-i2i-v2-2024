<template>
  <div>
    <div class="pb-12">
      <div>
        <div class="px-4" style="min-height: 60vh">
          <div class="grid grid-cols-12 gap-4">
            <div :class="['col-span-12', cols === 9 ? 'md:col-span-9' : 'md:col-span-12']">
              <div v-if="data" class="mt-6 px-5" style="min-height: 50vh">
                <h1 :id="toSlug(data.title)">
                  {{ data.title.toUpperCase() }}
                </h1>
                <ContentDoc
                  :key="data?.title"
                  :value="data"
                  class="markdown-body mb-5"
                >
                  <template #empty>Document not found</template>
                  <template #not-found>Document not found</template>
                </ContentDoc>

                <div v-if="data.media.data && data.media.data.length > 0" style="min-height: 500px">
                  <h2 v-if="data.mediaTitle" :id="toSlug(data.mediaTitle)">
                    {{ data.mediaTitle }}
                  </h2>
                  <h2 v-else id="photo-gallery">Photo Gallery</h2>
                  <div v-if="!isMounted" style="min-height: 400px"><ThePageLoader /></div>
                  <div v-if="mdAndUp && isMounted">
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
              </div>
              <div
                class="text-right mt-10 pr-12"
                style="font-weight: 700; font-size: 12px"
              >
                Page last updated:
                {{ timeAgo(data.updatedAt) }}
              </div>
              <!-- <div v-else>{{ redirect() }}</div> -->
            </div>

            <aside
              v-if="showTOC"
              class="col-span-12 md:col-span-3 hidden md:block"
              style="
                min-height: 110vh !important;
                background: #fafafa;
                margin-top: -4px;
                margin-bottom: -65px;
                border-left: 1px solid #ddd;
              "
            >
              <TheTableOfContents :data="myTocObj" class="toc" />
            </aside>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  middleware: ["is-valid-content"],
});
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";
import { timeAgo } from "~/composables/useDateFormat";
import slugify from "slugify";

const { path } = useRoute();
const router = useRouter();

const sections = ref([]);
let myToc = [];

const { data } = await useAsyncData(`content-graduation-${path}`, async () => {
  const post = await queryContent().where({ _path: path }).findOne();
  return post;
});

// Set TOC columns immediately from SSR data to prevent CLS
const showTOC = ref(data.value?.showTableOfContents || false);
const cols = ref(data.value?.showTableOfContents ? 9 : 12);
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
const title = ref(data.value.title);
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
