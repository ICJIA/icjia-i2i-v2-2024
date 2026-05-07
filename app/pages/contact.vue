<template>
  <div
    style="min-height: 400px; background-color: #fff;"
    class="pt-0 pb-12"
    id="contact-us"
  >
    <img
      src="https://i2i.icjia-api.cloud/uploads/istockphoto_1442306672_2048x2048_b36a1a706f.jpg"
      alt="Contact Us image"
      class="w-full mt-0"
      loading="lazy"
      decoding="async"
      style="height: 800px; object-fit: cover;"
    />

    <div class="px-4">
      <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12 text-center">
          <h1 class="h2-home">Contact Us</h1>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 mt-0 text-center">
      <div class="grid grid-cols-12 gap-4">
        <!-- Left col: tagline -->
        <div class="col-span-12 md:col-span-4">
          <div class="contact-sub">Suggestions?</div>
          <div class="contact-sub">Questions?</div>
          <div class="contact-sub">Contact Us.</div>
        </div>

        <!-- Middle col: social + newsletter -->
        <div class="col-span-12 md:col-span-4 mt-3">
          <a
            class="info-card social-btn"
            href="https://www.facebook.com/ICJIA/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit ICJIA on Facebook (opens in new window)"
            style="background: #0d47a1; color: #fff;"
          >
            Facebook
            <UIcon name="i-mdi-facebook" class="w-4 h-4 ml-2" aria-hidden="true" />
          </a>

          <a
            class="info-card social-btn"
            href="https://www.instagram.com/icjia_illinois/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit ICJIA on Instagram (opens in new window)"
            style="background: #7b1a4a; color: #fff;"
          >
            Instagram
            <UIcon name="i-mdi-instagram" class="w-4 h-4 ml-2" aria-hidden="true" />
          </a>

          <a
            class="info-card social-btn"
            href="https://www.linkedin.com/company/icjia/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit ICJIA on LinkedIn (opens in new window)"
            style="background: #004182; color: #fff;"
          >
            LinkedIn
            <UIcon name="i-mdi-linkedin" class="w-4 h-4 ml-2" aria-hidden="true" />
          </a>

          <a
            class="info-card social-btn"
            href="https://www.youtube.com/c/illinoiscriminaljusticeinformationauthority"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit ICJIA on YouTube (opens in new window)"
            style="background: #a51c1c; color: #fff;"
          >
            YouTube
            <UIcon name="i-mdi-youtube" class="w-4 h-4 ml-2" aria-hidden="true" />
          </a>

          <a
            class="info-card social-btn mb-4"
            href="https://lp.constantcontactpages.com/su/XY9X6Rb"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Subscribe to the I2I Newsletter (opens in new window)"
            style="background: #0d4474; color: #fff;"
          >
            Subscribe to the I2I Newsletter
            <UIcon name="i-mdi-email-newsletter" class="w-4 h-4 ml-2" aria-hidden="true" />
          </a>
        </div>

        <!-- Right col: send-email CTA -->
        <div class="col-span-12 md:col-span-4 mt-5">
          <NuxtLink
            to="/email"
            class="info-card send-email-btn"
            aria-label="Send an email to ICJIA"
          >
            Send an email&nbsp;&nbsp;
            <UIcon name="i-mdi-email" class="w-5 h-5 ml-2" aria-hidden="true" />
          </NuxtLink>
        </div>
      </div>
    </div>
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

.info-card {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 8px;
  padding: 0 16px;
  height: 36px;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.875rem;
  letter-spacing: 0.0892857143em;
  text-transform: none;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
  transition: filter 0.2s;
  min-height: 44px;
  min-width: 44px;
}

.info-card:hover { filter: brightness(1.1); }
.info-card:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

.send-email-btn {
  background: #7f1d00;
  color: #fff;
  height: 56px;
  padding: 0 24px;
  font-size: 1rem;
  font-weight: 700;
}
</style>
