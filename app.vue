<template>
  <v-app id="app-top">
    <TheNav></TheNav>

    <TheSidebar></TheSidebar>
    <!-- <TheTranslationModal v-if="isTranslationEnabled"></TheTranslationModal> -->

    <NuxtLoadingIndicator color="blue" />
    <ThePageLoader v-if="!isMounted"> </ThePageLoader>

    <v-main
      class="markdown-body"
      style="min-height: 90vh !important"
      v-if="isMounted"
    >
      <TheBreadcrumbBar v-if="!isHome"></TheBreadcrumbBar>
      <NuxtPage></NuxtPage>
      <div></div>
    </v-main>

    <TheFooter v-if="isMounted"></TheFooter>
    <v-layout-item
      model-value
      position="bottom"
      class="text-end"
      size="88"
      v-if="isMounted"
    >
      <div class="ma-4">
        <v-btn
          icon="mdi-menu-up"
          size="large"
          color="primary"
          elevation="8"
          @click.stop.prevent="scrollToTop()"
          style="z-index: 0"
        />
      </div>
    </v-layout-item>
  </v-app>
</template>

<script setup>
const { isTranslationEnabled } = useAppConfig();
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
useHead({
  meta: [{ name: "og:url", content: routePath }],
  htmlAttrs: {
    lang: "en",
  },
});

const page = useCurrentPage({ slug: "slug-here" });
console.log(page);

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
<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.1s;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
