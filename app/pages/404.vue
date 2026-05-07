<template>
  <div style="background: #eee; min-height: 100vh">
    <div class="container mx-auto px-4 py-16">
      <div class="text-center max-w-2xl mx-auto">
        <h1 style="font-size: 120px; line-height: 1; color: #aaa" class="mb-4">404</h1>
        <p class="text-2xl mb-8">Page not found</p>
        <button
          type="button"
          class="mimic-vuetify-btn mt-8"
          @click="goHome"
        >
          Go Home
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const query = useRoute().query;
const router = useRouter();
const referrer = ref(
  query.referrer ? decodeURIComponent(query.referrer) : null,
);
const goHome = () => router.push("/");

useHead({
  title: "404 Page Not Found",
  meta: [
    {
      name: "description",
      content: "404 - Page not found",
    },
  ],
});
</script>

<style scoped>
.mimic-vuetify-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.875rem;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  background: #1976d2;
  color: white;
  text-decoration: none;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
  transition: background 0.2s;
  border: none;
  cursor: pointer;
}
.mimic-vuetify-btn:hover { background: #1565c0; }
.mimic-vuetify-btn:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }
</style>
