<template>
  <div style="margin-top: -35px;">
    <UModal
      v-model:open="dialog"
      title="Redirect to External Website"
      :ui="{ content: 'max-w-lg' }"
    >
      <template #body>
        <div id="redirect-description" v-html="bodyText"></div>
        <p class="mt-2" style="font-size: 12px; font-style: italic;">
          This link will open in a new window.
        </p>
      </template>
      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <button
            type="button"
            class="modal-btn-secondary"
            @click="close"
            aria-label="Cancel redirect"
          >Cancel</button>
          <button
            type="button"
            class="modal-btn-primary"
            @click="redirect"
            aria-label="Redirect to external website (opens in a new window)"
          >Yes, Please redirect me</button>
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup>
import DOMPurify from "dompurify";

const url = ref("");
const bodyText = ref("");
const dialog = ref(false);

const close = () => {
  dialog.value = false;
};

const redirect = () => {
  dialog.value = false;
  window.open(url.value, "_blank");
};

useListen("modal:text", (e) => {
  url.value = e.url || null;
  bodyText.value = DOMPurify.sanitize(e.bodyText || "No text specified");
  dialog.value = true;
});

onUnmounted(() => {
  dialog.value = false;
  bodyText.value = null;
  url.value = null;
});

onMounted(() => {
  dialog.value = false;
});
</script>

<style scoped>
.modal-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-height: 44px;
  min-width: 88px;
  padding: 0 16px;
  background: #5865f2;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
}
.modal-btn-primary:hover { filter: brightness(1.1); }
.modal-btn-primary:focus-visible { outline: 2px solid #5865f2; outline-offset: 2px; }

.modal-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-height: 44px;
  min-width: 88px;
  padding: 0 16px;
  background: transparent;
  color: #1976d2;
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  cursor: pointer;
}
.modal-btn-secondary:hover { background: rgba(25, 118, 210, 0.08); }
.modal-btn-secondary:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }
</style>
