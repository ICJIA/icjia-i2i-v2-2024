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
      <v-container fluid v-if="data">
        <v-row
          ><v-col cols="12" :md="cols">
            <h1 :id="toSlug(data.title)">
              {{ data?.title }}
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
            <div v-if="data.media.data && data.media.data.length > 0">
              <h2 v-if="data.mediaTitle" :id="toSlug(data.mediaTitle)">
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
              border-left: 1px solid #ddd;
            "
            class="hidden-sm-and-down elevation-0"
          >
            <!-- TOC HERE -->

            <TheTableOfContents :data="myTocObj" class="toc" />
          </v-col>
        </v-row>
      </v-container>
      <!-- <v-container v-if="data?.attachments?.data?.length > 0"
        ><v-row
          ><v-col><h2 id="attachments">Attachments</h2></v-col></v-row
        ></v-container
      >
      <v-container v-if="data?.attachments?.data?.length > 0">
        <v-row
          ><v-col style="margin-top: -25px" class="px-12">
            <attachments
              :attachments="data.attachments.data"
              :links="data.link"
              :showTableDisplay="true"
              style="
                font-size: 14px;
                margin-left: -10px;
                margin-top: 0px;
              " /></v-col></v-row
      ></v-container>
      <v-container v-if="data.media.data && data.media.data.length > 0">
        <v-row
          ><v-col cols="12" style="margin-top: -25px">
            <div class="mt-0">
              <h2 v-if="data.mediaTitle" :id="toSlug(data.mediaTitle)">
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
            </div> </v-col></v-row
      ></v-container> -->
    </div>
  </div>
</template>

<script setup>
import slugify from "slugify";
import { useDisplay } from "vuetify";
const { path } = useRoute();
const router = useRouter();
const isMounted = ref(false);
let { mobile, mdAndUp, smAndDown } = useDisplay();
const showTOC = ref(false);
const cols = ref(12);
let sections = ref([]);
let myToc = [];
let myTocObj = {};

//console.log("announcement path: ", path);
const { data } = await useAsyncData(`announcement-${path}`, async () => {
  const item = await queryContent().where({ _path: path }).findOne();
  return item;
});

const toSlug = (str) => {
  return slugify(str, {
    lower: true,
    strict: true,
  });
};

onMounted(() => {
  isMounted.value = true;
  if (data.value.showTableOfContents) {
    showTOC.value = true;
    cols.value = 9;
    //console.log("showTOC", showTOC.value);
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
</script>

<style lang="scss" scoped></style>
