<template>
  <div>
    <div v-if="isMounted">
      <HomeSplash></HomeSplash>
      <HomeDirectory> </HomeDirectory>
      <HomeProgramOverview></HomeProgramOverview>
      <HomeProgramApproach></HomeProgramApproach>
      <HomeProgramOrganizations></HomeProgramOrganizations>
      <HomeResources></HomeResources>
      <HomeContact></HomeContact>
    </div>
    <div v-else>
      <ThePageLoader></ThePageLoader>
    </div>
  </div>
</template>

<script setup>
let isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
});

useHead({
  title: "Home",
});
</script>

<style>
.white-heading {
  color: #fff !important;
}
.dark-rule {
  border-bottom: 1px solid #000 !important;
}
</style>
