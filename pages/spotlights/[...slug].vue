<template>
  <div>
    <div v-if="!isMounted" class="text-center">
      <ThePageLoader></ThePageLoader>
    </div>
    <div v-else>
      <ClientOnly>
        <div class="pb-12">
          <div>
            <v-container fluid>
              <v-row
                ><v-col cols="12" :md="cols" class="">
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
                          background: #fe6f28;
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
                            background: #fe6f28;
                            margin-left: -20px;
                            margin-right: -20px;
                          "
                          class="mb-4"
                        >
                          {{ data.tagline }}
                        </div>
                        <div class="pt-8 pb-12" v-if="data && data.logo">
                          <v-avatar
                            class="elevation-10 info-card"
                            size="130px"
                            style="
                              margin-top: -25px;
                              background: #333 !important;
                            "
                            @click="routeToExternal(data.cohortURL)"
                          >
                            <v-tooltip activator="parent" location="bottom"
                              >Click to visit the
                              {{ data.title }} website</v-tooltip
                            >
                            <v-img
                              alt="Avatar"
                              :src="`https://i2i.icjia-api.cloud${data.logo.data.attributes.url}`"
                              style="background: #ddd !important"
                            ></v-img>
                          </v-avatar>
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
                        {{ moment(data.updatedAt).fromNow() }}
                      </div>
                    </div>
                  </div>
                </v-col>

                <v-col
                  v-if="showTOC"
                  cols="12"
                  md="3"
                  style="
                    min-height: 110vh !important;
                    background: #fafafa;
                    margin-top: -4px;
                    margin-bottom: -65px;
                    border-left: 1px solid #eee;
                  "
                  class="hidden-sm-and-down elevation-0"
                >
                  <TheTableOfContents :data="myTocObj" class="toc" />
                </v-col> </v-row
            ></v-container>
          </div>
        </div>
      </ClientOnly>
    </div>
  </div>
</template>

<script setup>
import { useDisplay } from "vuetify";
import moment from "moment";
// let slugify = require("slugify");
import slugify from "slugify";
definePageMeta({
  middleware: ["is-valid-content"],
});

const { path } = useRoute();
const router = useRouter();

const showTOC = ref(false);
const cols = ref(12);

let sections = ref([]);
let myToc = [];

const { data } = await useAsyncData(`content-spotlights-${path}`, async () => {
  const post = await queryContent().where({ _path: path }).findOne();
  return post;
});
// const redirect = () => {
//   router.push("/404");
// };

let { mobile, mdAndUp, smAndDown } = useDisplay();

let myTocObj = {};
let isMounted = ref(false);
let model = ref(0);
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
  console.log("Breakpoints: ", mobile.value, mdAndUp.value);
  isMounted.value = true;
  if (data.value.showTableOfContents) {
    showTOC.value = true;
    cols.value = 9;
    console.log("showTOC", showTOC.value);
    sections = Array.from(document.querySelectorAll("h2"));
    myToc = sections.map((section) => {
      return {
        id: section.id,
        depth: 2,
        text: section.innerText,
      };
    });

    myTocObj = { title: "", searchDepth: 2, depth: 2, links: myToc };
  }
});

const desc = ref(data.value.summary);

useHead({
  meta: [
    {
      hid: "og-image",
      property: "og:image",
      content:
        "https://i2i.icjia-api.cloud/uploads/thumbnail_i2i_logo_text_small_3c874143bd.png?updated_at=2022-12-06T17:57:54.755Z",
    },
    {
      hid: "og-image-width",
      property: "og:image:width",
      content: "1200",
    },
    {
      hid: "og-image-height",
      property: "og:image:height",
      content: "630",
    },
    {
      hid: "description",
      name: "description",
      content: desc,
    },
    {
      hid: "og-desc",
      property: "og:description",
      content: desc,
    },
  ],
});
</script>
