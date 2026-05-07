<template>
  <div>
    <div
      style="
        background: #eee;
        height: 100% !important;
        min-height: 100vh !important;
      "
      class="pb-12"
    >
      <div v-if="data?.splash?.data?.attributes?.formats.large.url">
        <img
          :src="`https://i2i.icjia-api.cloud${data?.splash?.data?.attributes?.formats.large.url}`"
          :alt="data?.splash?.data?.attributes?.caption || ''"
          style="max-height: 1100px; min-height: 300px; width: 100%; object-fit: cover; aspect-ratio: 16/9;"
          loading="lazy"
          decoding="async"
        />
        <div class="text-center mt-3" style="font-weight: 700">
          {{ data?.splash?.data?.attributes?.caption }}
        </div>
      </div>
      <div v-if="data" class="px-4" style="min-height: 60vh">
        <div class="grid grid-cols-12 gap-4">
          <div :class="['col-span-12', cols === 9 ? 'md:col-span-9' : 'md:col-span-12']">
            <div
              class="mt-5 mb-12 pl-1"
              style="
                font-size: 14px;
                font-weight: 900;

                color: #333;
                display: block;
              "
            >
              {{ data.category.toUpperCase() }} |
              {{ formatDate(data.postDate).toUpperCase() }}
            </div>
            <h1 :id="toSlug(data.title)" style="margin-top: -43px">
              {{ data?.title.toUpperCase() }}
            </h1>

            <ContentDoc
              :key="data?.title"
              :value="data"
              class="markdown-body mb-5"
            >
              <template #empty>Document not found</template>
              <template #not-found>Document not found</template>
            </ContentDoc>
            <div
              v-if="data.attachments.data && data.attachments.data.length > 0"
            >
              <h2 id="attachments" v-if="data?.attachments?.data?.length > 0">
                Attachments
              </h2>
              <attachments
                :attachments="data.attachments.data"
                :links="data.link"
                :showTableDisplay="true"
                style="font-size: 14px; margin-left: -10px; margin-top: 0px"
              />
            </div>
            <div v-if="data.media.data && data.media.data.length > 0" style="min-height: 500px">
              <h2 v-if="data.mediaTitle" :id="toSlug(data.mediaTitle)">
                {{ data.mediaTitle }}
              </h2>
              <h2 v-else id="photo-gallery">Photo Gallery</h2>
              <div v-if="!isMounted" style="min-height: 400px"><ThePageLoader /></div>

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
              <span style="font-weight: 900">{{
                timeAgo(data.updatedAt)
              }}</span>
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
              border-left: 1px solid #ddd;
            "
          >
            <!-- TOC HERE -->

            <TheTableOfContents :data="myTocObj" class="toc" />
          </aside>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { timeAgo, formatDateShort } from "~/composables/useDateFormat";
import slugify from "slugify";
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";
const { path } = useRoute();
const router = useRouter();
const isMounted = ref(false);
const breakpoints = useBreakpoints(breakpointsTailwind);
const smAndDown = breakpoints.smaller("lg");
const mdAndUp = breakpoints.greaterOrEqual("lg");
const sections = ref([]);
let myToc = [];
const myTocObj = ref({ title: "", searchDepth: 2, depth: 2, links: [] });

definePageMeta({
  middleware: ["is-valid-content"],
});

//console.log("announcement path: ", path);
const { data } = await useAsyncData(`announcement-${path}`, async () => {
  const item = await queryContent().where({ _path: path }).findOne();
  return item;
});

// Set TOC columns immediately from SSR data to prevent CLS
const showTOC = ref(data.value?.showTableOfContents || false);
const cols = ref(data.value?.showTableOfContents ? 9 : 12);

const formatDate = (date) => {
  return formatDateShort(date);
};

const toSlug = (str) => {
  return slugify(str, {
    lower: true,
    strict: true,
  });
};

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

<style lang="scss" scoped>
.splash-caption {
  font-size: 12px;
  margin-top: -15px;
  margin-bottom: 25px;
  color: #777;
}
</style>
