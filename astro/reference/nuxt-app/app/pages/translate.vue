<template>
  <div data-aos="fade-in">
    <v-container>
      <v-row>
        <v-col>
          <h1 id="page-title">Translation Options</h1>
          <p class="mt-3 mb-5" style="font-size: 1rem">
            Select a language below to translate this website using Google
            Translate. The translation will open in a new browser window.
          </p>

          <nav aria-label="Available translation languages" role="navigation">
            <v-row>
              <v-col
                v-for="language in languages"
                :key="language.code"
                cols="12"
                sm="6"
                md="4"
              >
                <v-btn
                  :id="`translate-btn-${language.code}`"
                  variant="text"
                  class="translate-button"
                  :aria-label="`Translate website to ${language.name}. Opens in a new window.`"
                  @click="googleTranslate(language.code)"
                  @keydown.enter="googleTranslate(language.code)"
                  @keydown.space.prevent="googleTranslate(language.code)"
                >
                  {{ language.name }}
                </v-btn>
              </v-col>
            </v-row>
          </nav>

          <v-divider class="my-6" aria-hidden="true"></v-divider>

          <section aria-labelledby="disclaimer-heading">
            <h2 id="disclaimer-heading" class="sr-only">
              Translation Disclaimer
            </h2>
            <div style="font-size: 1rem; font-weight: 400">
              <p>
                The Illinois Criminal Justice Information Authority ('ICJIA')
                offers translations of the content through Google Translate.
                Because Google Translate is an external website, ICJIA does not
                control the quality or accuracy of translated content. All ICJIA
                content is filtered through Google Translate which may result in
                unexpected and unpredictable degradation of portions of text,
                images and the general appearance on translated pages. Google
                Translate may maintain unique privacy and use policies. These
                policies are not controlled by ICJIA and are not associated with
                ICJIA's privacy and use policies.
              </p>
              <p class="mt-4">
                ICJIA would like to ensure that it provides Limited English
                Proficiency (LEP) individuals with meaningful and universal
                access to ICJIA services, programs, and activities by all
                persons, including those who self-identify as an LEP individual
                or have a preference for information and materials in a language
                other than English. To support its goals of being inclusive and
                accessible to all, ICJIA provides free language assistance
                services to individuals whose primary language is not English.
                Language assistance services include providing qualified
                interpreters and translating documents to ease access to
                important information about ICJIA programs, benefits, and
                activities.
              </p>
              <div
                class="text-center mt-5"
                style="font-weight: 700; font-size: 1rem"
              >
                If you need additional language assistance services for this
                website, please email:
                <a
                  href="mailto:LAPRequests@illinois.gov"
                  aria-label="Email Language Access Program Requests at LAPRequests@illinois.gov"
                  style="text-decoration: underline; color: #004085"
                >
                  LAPRequests@illinois.gov
                </a>
              </div>
            </div>
          </section>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
// Top 5 most popular languages in Illinois (2025 data)
const languages = [
  { code: "es", name: "Spanish" },
  { code: "pl", name: "Polish" },
  { code: "zh-CN", name: "Chinese (Simplified)" },
  { code: "fil", name: "Tagalog" },
  { code: "ar", name: "Arabic" },
];

const desc = ref(
  "Translate the i2i site into Spanish, Polish, Chinese, Tagalog, or Arabic",
);
const title = ref("Translate");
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

const googleTranslate = (lang) => {
  const { root } = useAppConfig();
  const route = `${root}`;
  const url =
    `https://translate.google.com/translate?hl=en&sl=en&u=${route}&tl=` + lang;
  window.open(url, "_blank", "noopener,noreferrer");
};
</script>

<style lang="scss" scoped>
.translate-button {
  font-weight: 900;
  min-height: 2.75rem !important; /* WCAG AAA 2.5.5: Minimum 44px height */
  min-width: 2.75rem !important; /* WCAG AAA 2.5.5: Minimum 44px width */
  width: 100%;
  justify-content: flex-start;
  text-align: left;
  font-size: 1rem;
}

.translate-button:focus {
  outline: 0.125rem solid #1976d2 !important;
  outline-offset: 0.125rem !important;
  box-shadow: 0 0 0 0.25rem rgba(25, 118, 210, 0.2) !important;
}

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
</style>
