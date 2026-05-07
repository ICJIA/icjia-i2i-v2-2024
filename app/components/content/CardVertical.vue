<template>
  <div class="spotlight-card-wrapper">
    <NuxtLink
      :to="`/spotlights/${data.slug}`"
      class="spotlight-card"
    >
      <div
        v-if="data.logoThumbnail"
        class="spotlight-card-logo px-10 py-10"
        style="background: #fff"
      >
        <img
          loading="lazy"
          decoding="async"
          :src="data.logoThumbnail"
          :alt="data.title || data.summary || 'Organization logo'"
          height="100"
          class="spotlight-logo-img"
        />
      </div>
      <div
        class="spotlight-card-body px-8 py-8"
        style="background: #b34500; color: #fff; font-weight: 700"
      >
        {{ data.summary }}
      </div>
    </NuxtLink>
  </div>
</template>

<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: null,
  },
});
</script>

<style lang="scss" scoped>
.spotlight-card-wrapper {
  display: flex;
  height: 100%;
  padding-bottom: 3.75rem;
}

.spotlight-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100px;
  border-radius: 12px;
  overflow: hidden;
  text-decoration: none;
  text-align: center;
  box-shadow: 0 6px 6px -3px rgba(0, 0, 0, 0.2),
    0 10px 14px 1px rgba(0, 0, 0, 0.14),
    0 4px 18px 3px rgba(0, 0, 0, 0.12);
  transition: box-shadow 0.2s, transform 0.2s;
}

.spotlight-card:hover {
  box-shadow: 0 8px 10px -5px rgba(0, 0, 0, 0.2),
    0 16px 24px 2px rgba(0, 0, 0, 0.14),
    0 6px 30px 5px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.spotlight-card:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}

.spotlight-card-logo {
  display: flex;
  justify-content: center;
  align-items: center;
}

.spotlight-logo-img {
  max-width: 100%;
  object-fit: contain;
}

.spotlight-card-body {
  flex-grow: 1;
}
</style>
