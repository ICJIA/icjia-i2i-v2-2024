<template>
  <div>
    <div>
      <v-img
        src="/splash.svg"
        lazy-src="/thumbnail_splash_min_super.png"
        cover
        alt="Splash image"
        style="max-height: 800px"
      >
        <template #placeholder>
          <v-row class="fill-height ma-0" align="center" justify="center">
            <v-progress-circular
              indeterminate
              color="blue darken-3"
              aria-label="Progress bar: Loading"
            ></v-progress-circular>
          </v-row> </template
      ></v-img>
    </div>
  </div>
</template>
