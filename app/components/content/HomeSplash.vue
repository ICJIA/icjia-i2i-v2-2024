<template>
  <div>
    <v-img
      src="/splash-revised_compressed.svg"
      lazy-src="/splash-revised_compressed-min.png"
      cover
      alt="Institute 2 Innovate banner - building capacity for Illinois community organizations"
      class="mt-0 hidden-sm-and-down"
      style="max-height: 950px"
      v-if="isMounted"
    >
      <template #placeholder>
        <v-row class="fill-height ma-0" align="center" justify="center">
          <v-progress-circular
            indeterminate
            :size="70"
            :width="7"
            color="purple"
            aria-label="Loading banner image"
          ></v-progress-circular>
        </v-row>
      </template>
    </v-img>
    <v-img
      src="/splash-revised_compressed.png"
      lazy-src="/splash-revised_compressed-min.png"
      cover
      alt="Institute 2 Innovate banner - building capacity for Illinois community organizations"
      class="mt-0 hidden-md-and-up"
      style="max-height: 950px"
      v-if="isMounted"
    >
      <template #placeholder>
        <v-row class="fill-height ma-0" align="center" justify="center">
          <v-progress-circular
            indeterminate
            :size="70"
            :width="7"
            color="purple"
            aria-label="Loading banner image"
          ></v-progress-circular>
        </v-row>
      </template>
    </v-img>
    <!-- <v-img
      src="/thumbnail_splash_min_super.png"
      lazy-src="/thumbnail_splash_min_super.png"
      cover
      alt="Institute 2 Innovate banner - building capacity for Illinois community organizations"
      class="mt-0 hidden-sm-and-down"
      style="max-height: 950px"
      v-else
    >
      <template #placeholder>
        <v-row class="fill-height ma-0" align="center" justify="center">
          <v-progress-circular
            indeterminate
            :size="70"
            :width="7"
            color="purple"
            aria-label="Loading banner image"
          ></v-progress-circular>
        </v-row>
      </template>
    </v-img> -->
  </div>
</template>

<script setup lang="ts">
const isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
});
</script>

<style>
.splash-caption {
  font-size: 0.75rem; /* 12px equivalent */
  margin-top: -0.9375rem; /* -15px equivalent */
  margin-bottom: 1.5625rem; /* 25px equivalent */
  color: #333;
}
.banner {
  width: 100%;
  background: rgba(79, 80, 79, 0.5);
  padding: 1.875rem; /* 30px equivalent */
  margin-top: 6.25rem; /* 100px equivalent */
}

.bg {
  background-color: none;
}
.bg img {
  background: none;
}

@media only screen and (max-width: 37.5rem) {
  /* 600px equivalent */
  .banner {
    height: 100%;
    background: rgba(79, 80, 79, 0.5);
  }
}
</style>
