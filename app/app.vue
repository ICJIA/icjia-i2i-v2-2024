<template>
  <UApp>
    <div id="app-top">
      <TheSkipLinks />
      <TheNav />
      <TheSidebar />

      <NuxtLoadingIndicator color="blue" />

      <main
        id="main-content"
        class="markdown-body"
        style="min-height: 80vh"
        tabindex="-1"
        role="main"
      >
        <TheBreadcrumbBar v-if="!isHome" :key="routePath" />
        <NuxtPage />
      </main>

      <TheFooter />

      <button
        type="button"
        aria-label="Scroll to top of page"
        class="scroll-top-btn hidden md:flex"
        @click.stop.prevent="scrollToTop"
      >
        <UIcon name="i-mdi-menu-up" class="w-7 h-7" />
      </button>
    </div>
  </UApp>
</template>

<script setup>
const isHome = ref(true);
const route = useRoute();
const routePath = ref(route.path);
watchEffect(() => {
  routePath.value = route.path;
  isHome.value = route.path === "/";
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

const getScrollBehavior = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

const scrollToTop = () => {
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
  fixOverlayContainer();
  const observer = new MutationObserver(() => {
    fixOverlayContainer();
  });
  observer.observe(document.body, { childList: true, subtree: false });
});
</script>

<style scoped>
.scroll-top-btn {
  position: fixed;
  right: 30px;
  bottom: 30px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #1976d2;
  color: white;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14),
              0 3px 14px 2px rgba(0,0,0,0.12),
              0 5px 5px -3px rgba(0,0,0,0.2);
  z-index: 9999;
  contain: layout;
  cursor: pointer;
  border: none;
  transition: filter 0.2s, background 0.2s;
}
.scroll-top-btn:hover { filter: brightness(1.1); }
.scroll-top-btn:focus-visible { outline: 2px solid white; outline-offset: 2px; box-shadow: 0 0 0 4px #1976d2; }
</style>
