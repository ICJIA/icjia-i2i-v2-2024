<template>
  <div>
    <!-- Add H1 heading for accessibility -->
    <h1 class="sr-only">{{ query.title }}</h1>

    <div class="container mx-auto px-4 mt-12">
      <div class="col-span-12 flex items-center justify-center">
        <!-- {{ query?.headshotURL }} -->
        <div
          class="bio-card rounded-xl fill-height mx-2"
          style="max-height: 650px; max-width: 600px"
        >
          <div
            class="bio-sheet text-center pt-5"
            style="
              font-size: 18px;
              background: #f2f2f2;
              min-height: 200px;
              margin-top: -25px;
            "
          >
            <img
              class="rounded-xl mt-12"
              :alt="query.title"
              :src="query?.headshotURL"
              :height="120"
            />
            <h2
              class="bio-card-title biography-card-title"
              style="font-weight: 900; color: #000000 !important"
              >{{ query.title }}</h2
            >
            <p
              v-if="query.position"
              class="bio-card-subtitle pb-10 biography-card-subtitle"
              style="
                margin-top: -5px;
                font-size: 16px;
                font-weight: 700;
                color: #000000 !important;
              "
              >{{ query.position }}
            </p>
          </div>

          <div
            v-if="query.description"
            class="bio-card-text text-center pt-8 pb-12 px-5 fill-height biography-card-text"
            style="
              font-size: 15px;
              background: #d4a047;
              color: #000;
              font-weight: 700;
            "
            v-html="query.description"
          ></div>
        </div>
      </div>
    </div>
    <div class="container mx-auto px-4 pb-12">
      <div class="col-span-12 flex items-center justify-center">
        <NuxtLink to="/" class="bio-back-btn"
          >&laquo;&nbsp;Back to Home</NuxtLink
        >&nbsp;|&nbsp;
        <NuxtLink to="/biographies" class="bio-back-btn"
          >All i2i team members&nbsp;&raquo;</NuxtLink
        >
      </div>
    </div>
  </div>
</template>

<script setup>
const { path } = useRoute();
const router = useRouter();
definePageMeta({
  middleware: ["is-valid-content"],
});
const isMounted = ref(false);
const { data: query } = await useAsyncData(`content-${path}`, async () => {
  const item = await queryContent().where({ _path: path }).findOne();
  return item;
});

const desc = ref(query.value.summary);
const title = ref(query.value.title);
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
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.bio-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin: 0 auto;
  max-width: 800px;
  box-shadow: 0 6px 6px -3px rgba(0, 0, 0, 0.2),
    0 10px 14px 1px rgba(0, 0, 0, 0.14), 0 4px 18px 3px rgba(0, 0, 0, 0.12);
}

.bio-sheet {
  /* preserve existing v-sheet inline styles for header/banner area */
}

.bio-card-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 1rem 0 0.5rem;
}

.bio-card-subtitle {
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 1rem;
}

.bio-card-text {
  font-size: 1rem;
  line-height: 1.6;
}

.bio-back-btn {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  font-weight: 700;
  text-decoration: none;
  color: inherit;
  letter-spacing: 0.0892857143em;
}

.bio-back-btn:hover {
  text-decoration: underline;
}
</style>
