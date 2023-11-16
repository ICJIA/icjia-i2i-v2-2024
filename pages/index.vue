<template>
  <div>
    <HomeSplash></HomeSplash>
    <HomeDirectory> </HomeDirectory>
    <HomeProgramOverview></HomeProgramOverview>
    <HomeProgramApproach></HomeProgramApproach>
    <HomeProgramOrganizations></HomeProgramOrganizations>
    <HomeResources></HomeResources>
    <HomeContact></HomeContact>
  </div>
</template>

<script setup>
// const { path } = useRoute();
// const router = useRouter();
const isMounted = ref(false);

const downloadReport = () => {
  // window.open(
  //   "https://i2i.icjia-api.cloud/uploads/2021-ICJIA-Annual-Report.pdf",
  //   "_blank"
  // );
  //alert("TODO: Download Report on click");
};

// const error = useError();
// const { data } = await useAsyncData(`content-home`, async () => {
//   const post = await queryContent().where({ _path: "/" }).findOne();
//   return post;
// });
// const redirect = () => {
//   router.push("/404");
// };

onMounted(() => {
  isMounted.value = true;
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
