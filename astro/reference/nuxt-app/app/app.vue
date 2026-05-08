<template>
  <div>
    <v-app id="app-top">
      <TheSkipLinks></TheSkipLinks>
      <TheNav></TheNav>

      <TheSidebar></TheSidebar>

      <NuxtLoadingIndicator color="blue" />
      <!-- <ThePageLoader v-if="!isMounted && isHome"> </ThePageLoader> -->

      <v-main
        id="main-content"
        class="markdown-body"
        style="min-height: 80vh !important"
        tabindex="-1"
        role="main"
      >
        <TheBreadcrumbBar v-if="!isHome" :key="routePath"></TheBreadcrumbBar>

        <NuxtPage></NuxtPage>
      </v-main>

      <TheFooter></TheFooter>

      <v-btn
        v-show="isMounted"
        icon="mdi-menu-up"
        size="large"
        color="primary"
        elevation="8"
        aria-label="Scroll to top of page"
        @click.stop.prevent="scrollToTop()"
        style="
          font-size: 30px;
          margin-bottom: 30px;
          margin-right: 30px;
          z-index: 9999;
          contain: layout;
        "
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
  if (route.path === "/") {
    isHome.value = true;
  } else {
    isHome.value = false;
  }
});
const fullPath = computed(() => {
  const path = routePath.value.endsWith("/")
    ? routePath.value
    : `${routePath.value}/`;
  return `https://i2i.illinois.gov${path}`;
});
useHead({
  meta: [
    {
      property: "og:url",
      content: fullPath,
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      hid: "og-image",
      property: "og:image",
      content: "https://i2i.illinois.gov/og-template.png",
    },
    {
      property: "og:image:alt",
      content:
        "Institute 2 Innovate (i2i) - Capacity-building hub for Illinois community organizations",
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
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:image",
      content: "https://i2i.illinois.gov/og-template.png",
    },
    {
      name: "twitter:image:alt",
      content:
        "Institute 2 Innovate (i2i) - Capacity-building hub for Illinois community organizations",
    },
    {
      name: "author",
      content: "Illinois Criminal Justice Information Authority",
    },
    {
      property: "article:published_time",
      content: "2024-01-01T00:00:00Z",
    },
    {
      property: "article:modified_time",
      content: new Date().toISOString(),
    },
  ],
  link: [
    {
      rel: "canonical",
      href: fullPath,
    },
    {
      rel: "alternate",
      hreflang: "en",
      href: fullPath,
    },
    {
      rel: "alternate",
      hreflang: "x-default",
      href: fullPath,
    },
  ],
  htmlAttrs: {
    lang: "en",
  },
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Institute 2 Innovate (i2i)",
        url: "https://i2i.illinois.gov",
        description:
          "Institute 2 Innovate (i2i) is ICJIA's capacity-building hub for Illinois community-based organizations seeking training and support.",
        publisher: {
          "@type": "GovernmentOrganization",
          name: "Illinois Criminal Justice Information Authority",
          url: "https://icjia.illinois.gov",
        },
        inLanguage: "en",
      }),
    },
  ],
});

// const page = useCurrentPage({ slug: "slug-here" });

const isMounted = ref(false);
const getScrollBehavior = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

const scrollToTop = () => {
  if (!isMounted.value) {
    return;
  }
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: getScrollBehavior(),
  });
};

const fixOverlayContainer = () => {
  const overlayContainer = document.querySelector(".v-overlay-container");
  if (overlayContainer) {
    overlayContainer.setAttribute("aria-hidden", "true");
    overlayContainer.setAttribute("role", "presentation");
  }
};

onMounted(() => {
  isMounted.value = true;

  // Fix Vuetify overlay container accessibility issue
  // The v-overlay-container is added by Vuetify and should be hidden from screen readers
  fixOverlayContainer();

  // Observe for Vuetify dynamically adding the overlay container
  const observer = new MutationObserver(() => {
    fixOverlayContainer();
  });
  observer.observe(document.body, { childList: true, subtree: false });
});
</script>
<style></style>
