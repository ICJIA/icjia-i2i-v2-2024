<template>
  <ClientOnly>
    <UModal
      v-model:open="dialog"
      :ui="{ content: 'max-w-2xl' }"
      :overlay="true"
      :transition="true"
    >
      <template #header>
        <div
          id="translation-modal-title"
          class="text-center py-3"
          style="background: #eee; font-size: 1.25rem; font-weight: 900; width: 100%;"
        >
          ICJIA Website Translation Options
        </div>
      </template>

      <template #body>
        <div id="translation-modal-description" class="sr-only">
          Select a language to translate this website. The translation will
          open in a new window using Google Translate.
        </div>

        <div class="px-4">
          <ul class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 list-none p-0" role="list" aria-label="Available translation languages">
            <li v-for="language in languages" :key="language.code" class="language-option">
              <button
                :id="`translate-btn-${language.code}`"
                type="button"
                class="translate-button"
                :aria-label="`Translate website to ${language.name}`"
                @click="googleTranslate(language.code)"
              >
                {{ language.name }}
              </button>
            </li>
          </ul>
        </div>

        <hr aria-hidden="true" class="my-4" />

        <div class="mt-3" style="font-size: 0.875rem; font-weight: 700;">
          <p>
            The Illinois Criminal Justice Information Authority ('ICJIA')
            offers translations of the content through Google Translate.
            Because Google Translate is an external website, ICJIA does
            not control the quality or accuracy of translated content. All
            ICJIA content is filtered through Google Translate which may
            result in unexpected and unpredictable degradation of portions
            of text, images and the general appearance on translated
            pages. Google Translate may maintain unique privacy and use
            policies. These policies are not controlled by ICJIA and are
            not associated with ICJIA's privacy and use policies.
          </p>
          <p>
            ICJIA would like to ensure that it provides Limited English
            Proficiency (LEP) individuals with meaningful and universal
            access to ICJIA services, programs, and activities by all
            persons, including those who self-identify as an LEP
            individual or have a preference for information and materials
            in a language other than English. To support its goals of
            being inclusive and accessible to all, ICJIA provides free
            language assistance services to individuals whose primary
            language is not English. Language assistance services include
            providing qualified interpreters and translating documents to
            ease access to important information about ICJIA programs,
            benefits, and activities.
          </p>
          <div class="text-center mt-3" style="font-weight: 700; font-size: 0.875rem;">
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
        </div>
      </template>
    </UModal>
  </ClientOnly>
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
      const firstButton = document.getElementById("translate-btn-es");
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
  window.open(url, "_blank", "noopener,noreferrer");
};
</script>

<style scoped>
.translate-button {
  font-weight: 900;
  min-height: 2.75rem;
  min-width: 2.75rem;
  width: 100%;
  justify-content: flex-start;
  text-align: left;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.75rem;
  background: transparent;
  color: #1976d2;
  border: 1px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  letter-spacing: 0.0892857143em;
}

.translate-button:hover { background: rgba(25, 118, 210, 0.08); }
.translate-button:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }

.language-option {
  list-style: none;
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
