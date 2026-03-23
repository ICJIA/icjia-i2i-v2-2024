<template>
  <div style="margin-top: -35px">
    <v-dialog width="500" v-model="dialog">
      <template v-slot:activator="{ props }">
        <v-btn v-bind="props" text="Open Dialog"> </v-btn>
      </template>

      <template v-slot:default="{ isActive }">
        <v-card
          title="Redirect to External Website"
          role="alertdialog"
          aria-describedby="redirect-description"
        >
          <v-card-text class="text-left">
            <div id="redirect-description" v-html="bodyText"></div>
            <p class="mt-2" style="font-size: 12px; font-style: italic">
              This link will open in a new window.
            </p>
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn
              size="small"
              text="Cancel"
              @click="close()"
              aria-label="Cancel redirect"
            ></v-btn>
            <v-btn
              color="#5865f2"
              size="small"
              variant="flat"
              text="Yes, Please redirect me"
              @click="redirect()"
              aria-label="Redirect to external website (opens in a new window)"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>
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
/* The Modal (background) */
</style>
