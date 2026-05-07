<template>
  <div>
    <picture>
      <source
        media="(min-width: 1024px)"
        srcset="/splash-revised_compressed.svg"
      />
      <img
        src="/splash-revised_compressed.png"
        alt="Institute 2 Innovate banner - building capacity for Illinois community organizations"
        class="splash-img w-full"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        width="1200"
        height="675"
      />
    </picture>
  </div>
</template>

<script setup lang="ts"></script>

<style>
.splash-img {
  display: block;
  max-height: 950px;
  min-height: 400px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

@media only screen and (max-width: 1023px) {
  .splash-img {
    min-height: 300px;
  }
}
</style>
