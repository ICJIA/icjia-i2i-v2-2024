<template>
  <div v-if="showCookiePolicy">
    <v-bottom-sheet v-model="cookie" persistent hide-overlay width="100%">
      <v-card
        class="px-12 pt-5 pb-10 text-left"
        style="font-weight: 900"
        color="blue-grey darken-3"
        role="alertdialog"
        aria-labelledby="cookie-heading"
        aria-describedby="cookie-description"
      >
        <h2 id="cookie-heading" style="color: #fff">
          We Use Cookies and Related Technology
        </h2>
        <p
          id="cookie-description"
          style="font-size: 16px; color: #fff; font-weight: 300"
          class="mt-4"
        >
          The Illinois Criminal Justice Information Authority uses cookies and
          related technology to personalize content and perform site analytics.
          For more information, see our&nbsp;
          <nuxt-link to="/privacy" style="color: #fff">privacy policy</nuxt-link
          >.
        </p>
        <v-card-actions>
          <v-btn
            dark
            large
            color="grey darken-1"
            class="mt-6"
            style="margin-left: -20px"
            @click="hideForGood"
            aria-label="Accept cookies and dismiss this notice"
            >GOT IT</v-btn
          >
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-bottom-sheet>
  </div>
</template>

<script setup>
const cookie = ref(true);

const showCookiePolicy = computed(() => {
  return !localStorage.getItem("showCookiePolicy");
});

const hideForGood = () => {
  localStorage.setItem("showCookiePolicy", "accepted");
  cookie.value = false;
};
</script>
