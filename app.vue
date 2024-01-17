<template>
  <div>
    <v-app id="app-top">
      <TheNav></TheNav>
      <!-- <TheNav v-if="!isHome"></TheNav>
      <TheNavHome v-if="isHome"></TheNavHome> -->
      <!-- <ImageModal></ImageModal> -->
      <!-- <LazyTextModal></LazyTextModal> -->

      <TheSidebar></TheSidebar>
      <!-- <TheTranslationModal v-if="isTranslationEnabled"></TheTranslationModal> -->

      <NuxtLoadingIndicator color="blue" />
      <!-- <ThePageLoader v-if="!isMounted && isHome"> </ThePageLoader> -->

      <v-main class="markdown-body" style="min-height: 80vh !important">
        <TheBreadcrumbBar v-if="!isHome" :key="routePath"></TheBreadcrumbBar>

        <NuxtPage></NuxtPage>
      </v-main>

      <TheFooter v-if="isMounted"></TheFooter>

      <!-- <v-layout-item
        model-value
        position="bottom"
        class="text-end hidden-sm-and-down"
        size="88"
        v-if="isMounted"
        style="z-index: 1 !important"
      >
        <div class="ma-4">
          <v-btn
            icon="mdi-menu-up"
            size="large"
            color="primary"
            elevation="8"
            @click.stop.prevent="scrollToTop()"
            style="font-size: 20px"
          >
          </v-btn>
        </div>
      </v-layout-item> -->
      <v-btn
        icon="mdi-menu-up"
        size="large"
        color="primary"
        elevation="8"
        @click.stop.prevent="scrollToTop()"
        style="font-size: 20px; margin-bottom: 30px; margin-right: 30px"
        position="fixed"
        location="bottom right"
        class="hidden-sm-and-down"
      >
      </v-btn>
    </v-app>
  </div>
</template>

<script setup>
// const { isTranslationEnabled } = useAppConfig();
const isHome = ref(true);
const route = useRoute();
const routePath = ref(route.path);
watchEffect(() => {
  routePath.value = route.path;
  console.log("route.path: ", routePath.value);

  if (route.path === "/") {
    isHome.value = true;
  } else {
    isHome.value = false;
  }
});
// let fullPath = ref(`https://i2i.illinois.gov${routePath.value}`);
useHead({
  meta: [
    // { name: "og:url", content: fullPath.value },
    {
      hid: "og-image",
      property: "og:image",
      content: "https://i2i.illinois.gov/og-template.png",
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
  ],
  htmlAttrs: {
    lang: "en",
  },
});

// const page = useCurrentPage({ slug: "slug-here" });
// console.log(page);

let isMounted = ref(false);
const scrollToTop = () => {
  if (!isMounted.value) {
    return;
  }
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};

onMounted(() => {
  isMounted.value = true;
});
</script>
<style></style>
