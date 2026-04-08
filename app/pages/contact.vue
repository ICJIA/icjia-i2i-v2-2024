<template>
  <div
    style="min-height: 400px; background-color: #fff"
    class="pt-0 pb-12"
    id="contact-us"
  >
    <!-- <v-img
      src="https://i2i.icjia-api.cloud/uploads/contact_cropped_56288c4e5d.jpg"
      lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_contact_cropped_56288c4e5d.jpg"
      cover
      alt="Contact Us image"
      class="mt-0"
      style="height: 750px"
    > -->
    <v-img
      src="https://i2i.icjia-api.cloud/uploads/istockphoto_1442306672_2048x2048_b36a1a706f.jpg"
      lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_istockphoto_1442306672_2048x2048_b36a1a706f.jpg"
      cover
      alt="Contact Us image"
      class="mt-0"
      style="height: 800px"
    >
      <template #placeholder>
        <v-row class="fill-height ma-0" align="center" justify="center">
          <v-progress-circular
            indeterminate
            :size="70"
            :width="7"
            color="purple"
            aria-label="Contact Us: Loading"
          ></v-progress-circular>
        </v-row>
      </template>
    </v-img>
    <v-container fluid>
      <v-row>
        <v-col cols="12" class="text-center"
          ><h1 class="h2-home">Contact Us</h1></v-col
        ></v-row
      ></v-container
    >
    <v-container class="mt-0 text-center"
      ><v-row>
        <v-col cols="12" md="4"
          ><div class="contact-sub">Suggestions?</div>
          <div class="contact-sub">Questions?</div>
          <div class="contact-sub">Contact Us.</div></v-col
        >
        <v-col cols="12" md="4" class="mt-3">
          <v-btn
            class="ma-2 info-card"
            style="text-transform: none; background: #0d47a1; color: #fff"
            href="https://www.facebook.com/ICJIA/"
            target="_blank"
            aria-label="Visit ICJIA on Facebook (opens in new window)"
          >
            Facebook
            <v-icon end icon="mdi-facebook" aria-hidden="true"></v-icon>
          </v-btn>

          <v-btn
            class="ma-2 info-card"
            style="text-transform: none; background: #7b1a4a; color: #fff"
            href="https://www.instagram.com/icjia_illinois/"
            target="_blank"
            aria-label="Visit ICJIA on Instagram (opens in new window)"
          >
            Instagram
            <v-icon end icon="mdi-instagram" aria-hidden="true"></v-icon>
          </v-btn>

          <v-btn
            class="ma-2 info-card"
            style="text-transform: none; background: #004182; color: #fff"
            href="https://www.linkedin.com/company/icjia/"
            target="_blank"
            aria-label="Visit ICJIA on LinkedIn (opens in new window)"
          >
            LinkedIn
            <v-icon end icon="mdi-linkedin" aria-hidden="true"></v-icon>
          </v-btn>

          <v-btn
            class="ma-2 info-card"
            style="background: #a51c1c; color: #fff; text-transform: none"
            href="https://www.youtube.com/c/illinoiscriminaljusticeinformationauthority"
            target="_blank"
            aria-label="Visit ICJIA on YouTube (opens in new window)"
          >
            YouTube
            <v-icon end icon="mdi-youtube" aria-hidden="true"></v-icon>
          </v-btn>
          <v-btn
            class="ma-2 info-card mb-4"
            style="background: #0d4474; color: #fff; text-transform: none"
            href="https://lp.constantcontactpages.com/su/XY9X6Rb"
            target="_blank"
            aria-label="Subscribe to the I2I Newsletter (opens in new window)"
          >
            Subscribe to the I2I Newsletter
            <v-icon end icon="mdi-email-newsletter" aria-hidden="true"></v-icon>
          </v-btn>
        </v-col>
        <v-col cols="12" md="4" class="mt-5">
          <v-btn
            to="/email"
            size="x-large"
            class="ma-2 info-card"
            style="text-transform: none; background: #7f1d00; color: #fff"
            aria-label="Send an email to ICJIA"
            >Send an email&nbsp;&nbsp;<v-icon
              right
              icon="mdi-email"
              aria-hidden="true"
            ></v-icon>
          </v-btn>
        </v-col> </v-row
    ></v-container>
  </div>
</template>

<script setup>
const desc = ref("Contact i2i");
const title = ref("Contact i2i");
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
</script>

<style lang="scss" scoped>
.h2-home {
  border: none;
  font-weight: 900;
  font-size: 2.625rem; /* 42px equivalent */
}

.heavy-900 {
  font-weight: 900;
}

.contact-sub {
  font-weight: 900;
  font-size: 1.75rem; /* 28px equivalent */
}
</style>
