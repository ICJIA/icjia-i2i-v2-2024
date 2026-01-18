<template>
  <v-no-ssr>
    <div class="text-center">
      <v-dialog
        v-model="dialog"
        scroll-strategy="none"
        role="dialog"
        aria-labelledby="translation-modal-title"
        aria-describedby="translation-modal-description"
        @keydown.escape="closeDialog"
      >
        <v-card role="document">
          <v-card-title
            id="translation-modal-title"
            class="text-center py-3"
            style="background: #eee; font-size: 1.25rem; font-weight: 900"
          >
            ICJIA Website Translation Options
          </v-card-title>
          <v-card-text class="mt-3 mb-3">
            <div
              id="translation-modal-description"
              class="sr-only"
            >
              Select a language to translate this website. The translation will open in a new window using Google Translate.
            </div>
            <v-container fluid>
              <v-row role="list" aria-label="Available translation languages">
                <v-col
                  v-for="language in languages"
                  :key="language.code"
                  cols="12"
                  sm="6"
                  md="4"
                  role="listitem"
                  class="language-option"
                >
                  <v-btn
                    :id="`translate-btn-${language.code}`"
                    size="small"
                    variant="text"
                    class="translate-button"
                    :aria-label="`Translate website to ${language.name}`"
                    @click="googleTranslate(language.code)"
                    @keydown.enter="googleTranslate(language.code)"
                    @keydown.space.prevent="googleTranslate(language.code)"
                  >
                    {{ language.name }}
                  </v-btn>
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>

          <v-divider aria-hidden="true"></v-divider>

          <v-expand-transition>
            <div class="mt-3">
              <v-card-text style="font-size: 0.875rem; font-weight: 700">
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
                <p>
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
                  class="text-center mt-3"
                  style="font-weight: 700; font-size: 0.875rem"
                >
                  If you need additional language assistance services, please
                  email:
                  <a
                    href="mailto:LAPRequests@illinois.gov"
                    aria-label="Email LAP Requests at LAPRequests@illinois.gov"
                  >
                    LAPRequests@illinois.gov
                  </a>
                  .
                </div>
              </v-card-text>
            </div>
          </v-expand-transition>
        </v-card>
      </v-dialog>
    </div>
  </v-no-ssr>
</template>

<script setup>
// Top 5 most popular languages in Illinois (2025 data)
const languages = [
  { code: 'es', name: 'Spanish' },
  { code: 'pl', name: 'Polish' },
  { code: 'zh-CN', name: 'Chinese (Simplified)' },
  { code: 'fil', name: 'Tagalog' },
  { code: 'ar', name: 'Arabic' },
];

const dialog = ref(false);
const toggleState = useTranslateToggle();

const closeDialog = () => {
  dialog.value = false;
  toggleState.value = false;
};

watch(dialog, (newValue) => {
  toggleState.value = newValue;
  // Focus management for accessibility
  if (newValue) {
    nextTick(() => {
      // Focus first language button when dialog opens
      const firstButton = document.getElementById('translate-btn-es');
      if (firstButton) {
        firstButton.focus();
      }
    });
  }
});

watchEffect(() => {
  dialog.value = toggleState.value;
});

const googleTranslate = (lang) => {
  dialog.value = false;
  toggleState.value = false;
  const { root } = useAppConfig();
  const { fullPath } = useRoute();
  const route = `${root}${fullPath}`;
  const url =
    `https://translate.google.com/translate?hl=en&sl=en&u=${route}&tl=` + lang;
  window.open(url, '_blank', 'noopener,noreferrer');
};
</script>

<style scoped>
.translate-button {
  font-weight: 900;
  min-height: 2.75rem !important; /* WCAG AAA 2.5.5: Minimum 44px height */
  min-width: 2.75rem !important; /* WCAG AAA 2.5.5: Minimum 44px width */
  width: 100%;
  justify-content: flex-start;
  text-align: left;
  font-size: 1rem;
}
</style>
