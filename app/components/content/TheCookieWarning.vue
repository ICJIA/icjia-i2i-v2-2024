<template>
  <div v-if="showCookiePolicy && cookie">
    <div
      class="fixed bottom-0 left-0 right-0 w-full z-50 px-12 pt-5 pb-10 text-left"
      style="background: #263238; font-weight: 900; color: white;"
      role="alertdialog"
      aria-labelledby="cookie-heading"
      aria-describedby="cookie-description"
    >
      <h2 id="cookie-heading" style="color: #fff;">
        We Use Cookies and Related Technology
      </h2>
      <p
        id="cookie-description"
        style="font-size: 16px; color: #fff; font-weight: 300;"
        class="mt-4"
      >
        The Illinois Criminal Justice Information Authority uses cookies and
        related technology to personalize content and perform site analytics.
        For more information, see our&nbsp;
        <NuxtLink to="/privacy" style="color: #fff;">privacy policy</NuxtLink>.
      </p>
      <div class="flex items-center mt-6">
        <button
          type="button"
          class="cookie-got-it-btn"
          style="margin-left: -20px;"
          @click="hideForGood"
          aria-label="Accept cookies and dismiss this notice"
        >GOT IT</button>
      </div>
    </div>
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

<style scoped>
.cookie-got-it-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  padding: 0 24px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  background: #5d6970;
  color: white;
  border: none;
  cursor: pointer;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
  transition: background 0.2s;
  min-height: 44px;
  min-width: 44px;
}
.cookie-got-it-btn:hover { background: #4a5359; }
.cookie-got-it-btn:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
</style>
