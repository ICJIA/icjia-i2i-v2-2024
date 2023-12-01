<template>
  <div>
    <div class="pb-12">
      <div>
        <v-container fluid style="margin: 0; padding: 0"
          ><v-row
            ><v-col cols="12" :md="cols">
              <div v-if="data" class="mt-6 px-5">
                <h1>{{ data.title.toUpperCase() }}</h1>
                <ContentDoc
                  :key="data?.title"
                  :value="data"
                  class="markdown-body mb-5"
                >
                  <template #empty>Document not found</template>
                  <template #not-found>Document not found</template>
                </ContentDoc>

                <div v-if="mdAndUp && isMounted">
                  <MediaSlider
                    :data="data"
                    :title="data.mediaTitle"
                    :isMounted="isMounted"
                    :key="Math.random()"
                  ></MediaSlider>
                </div>
                <div v-if="smAndDown && isMounted">
                  <div class="d-flex align-center justify-center">
                    <v-sheet
                      class="mt-0 px-12 py-12 hidden-md-and-up"
                      elevation="10"
                      style="width: 100%"
                      >Gallery of images for mobile here</v-sheet
                    >
                  </div>
                </div>
              </div>
              <!-- <div v-else>{{ redirect() }}</div> -->
            </v-col>

            <v-col
              v-if="showTOC"
              cols="12"
              md="3"
              style="
                min-height: 110vh !important;
                background: #fafafa;
                margin-top: 12px;
                margin-bottom: -35px;
                border-left: 1px solid #ddd;
                z-index: 1;
                margin-left: -20px;
                margin-right: 0;
                padding-right: 0;
              "
              class="hidden-sm-and-down elevation-0"
            >
              <TheTableOfContents :data="myTocObj" class="toc" />
            </v-col> </v-row
        ></v-container>
        <v-container fluid v-if="data.media.data.length > 0"
          ><v-row> </v-row>
        </v-container>
        <v-container class="mt-5" v-else
          ><v-row
            ><v-col><TheLoader></TheLoader></v-col></v-row
        ></v-container>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useDisplay } from "vuetify";
definePageMeta({
  // middleware: ["is-valid-content"],
});

const { path } = useRoute();
const router = useRouter();

const showTOC = ref(false);
const cols = ref(12);

let sections = ref([]);
let myToc = [];

const { data } = await useAsyncData(`content-graduation-${path}`, async () => {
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
