<script setup>
definePageMeta({
  middleware: ["is-valid-content"],
});

const { path } = useRoute();
const router = useRouter();

const sections = ref([]);
let myToc = [];

// const error = useError();
const { data } = await useAsyncData(`content-${path}`, async () => {
  const post = await queryContent().where({ _path: path }).findOne();
  return post;
});
const redirect = () => {
  router.push("/404");
};

// Set TOC columns immediately from SSR data to prevent CLS
const showTOC = ref(data.value?.showTableOfContents || false);
const cols = ref(data.value?.showTableOfContents ? 9 : 12);

const myTocObj = ref({ title: "", searchDepth: 2, depth: 2, links: [] });
const isMounted = ref(false);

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
</script>

<template>
  <div class="pb-12" style="min-height: 80vh">
    <div>
      <v-container fluid style=""
        ><v-row
          ><v-col cols="12" :md="cols">
            <div v-if="data" class="mt-6 px-5" style="min-height: 60vh">
              <h1>{{ data.title.toUpperCase() }}</h1>
              <ContentDoc
                :key="data?.title"
                :value="data"
                class="markdown-body"
              >
                <template #empty>Document not found</template>
                <template #not-found>Document not found</template>
              </ContentDoc>
            </div>
            <div v-else>{{ redirect() }}</div>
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
          </v-col> </v-row
      ></v-container>
    </div>
  </div>
</template>
