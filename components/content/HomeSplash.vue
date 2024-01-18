<template>
  <v-img
    src="https://i2i.icjia-api.cloud/uploads/splash_revised_abc44aab85.svg"
    lazy-src="/thumbnail_splash_min_super.png"
    cover
    alt="Splash image"
    class="mt-0 hidden-sm-and-down"
    style="max-height: 950px"
  >
    <template #placeholder>
      <v-row class="fill-height ma-0" align="center" justify="center">
        <v-progress-circular
          indeterminate
          :size="70"
          :width="7"
          color="purple"
          aria-label="Progress bar: Loading"
        ></v-progress-circular>
      </v-row>
    </template>
  </v-img>
  <v-img
    src="https://i2i.icjia-api.cloud/uploads/splash_revised_abc44aab85.svg"
    lazy-src="/thumbnail_splash_min_super.png"
    cover
    alt="Splash image"
    class="mt-0 hidden-md-and-up"
    style="max-height: 1050px"
  >
    <template #placeholder>
      <v-row class="fill-height ma-0" align="center" justify="center">
        <v-progress-circular
          indeterminate
          :size="70"
          :width="7"
          color="purple"
          aria-label="Progress bar: Loading"
        ></v-progress-circular>
      </v-row>
    </template>
  </v-img>
</template>

<script setup lang="ts">
const isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
});
</script>

<style>
.splash-caption {
  font-size: 12px;
  margin-top: -15px;
  margin-bottom: 25px;
  color: #333;
}
.banner {
  width: 100%;
  background: rgba(79, 80, 79, 0.5);
  padding: 30px;
  margin-top: 100px;
}

.bg {
  background-color: none;
}
.bg img {
  background: none;
}

@media only screen and (max-width: 600px) {
  .banner {
    height: 100%;
    background: rgba(79, 80, 79, 0.5);
  }
}
</style>
