<template>
  <div id="program-overview">
    <div
      style="
        min-height: 400px;
        background-color: #ffc658;
        padding-bottom: 50px !important;
      "
      class="pt-0"
    >
      <v-container fluid>
        <v-row>
          <v-col cols="12" class="text-center"
            ><h1 class="h2-home">Program Overview</h1></v-col
          ></v-row
        ></v-container
      >

      <v-container>
        <v-row>
          <v-col cols="12" md="4">
            <!-- <v-img
              class="align-end text-white rounded-xl elevation-10"
              src="https://i2i.icjia-api.cloud/uploads/overview_Screenshot_2023_11_01_at_10_18_59_PM_c55e0fcda0.png"
              lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_overview_Screenshot_2023_11_01_at_10_18_59_PM_c55e0fcda0.png"
              cover
              :height="600"
              width="100%"
              alt="Program Overview image"
            > -->

            <v-img
              class="align-end text-white rounded-xl elevation-10"
              src="https://i2i.icjia-api.cloud/uploads/medium_i_Stock_480089578_c15ee58b1b.jpg"
              lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_i_Stock_480089578_c15ee58b1b.jpg"
              cover
              :height="600"
              width="100%"
              alt="Program Overview image"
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
              </template> </v-img
          ></v-col>
          <v-col cols="12" md="8">
            <div style="font-size: 24px; color: #000" class="px-5">
              Welcome to Institute 2 Innovate (i2i), the innovative
              capacity-building hub launched by the Illinois Criminal Justice
              Information Authority (ICJIA). At i2i, our mission is to empower
              statewide community-based organizations by providing tailored
              support to strengthen infrastructure, increase sustainability, and
              address critical capacity needs.

              <br /><br />In adopting an inclusive cohort approach, i2i welcomes
              cohort members, including local organizations awaiting funding
              from the state of Illinois and ICJIA grantees facing capacity
              constraints. Our commitment lies in fostering an inclusive
              environment, ensuring that organizations at various stages of
              development benefit from our expertise. Drawing from the wisdom of
              the National Council of Nonprofits, we define nonprofit capacity
              building as more than a one-time effort; it's a continuous
              improvement strategy. This strategic approach serves as the key to
              bringing a nonprofit to the next level of operational,
              programmatic, financial, and organizational maturity, enabling
              more effective and efficient advancement of their mission into the
              future.
            </div></v-col
          ></v-row
        ></v-container
      >

      <v-container class="mt-3">
        <v-row>
          <v-col cols="12" md="8">
            <div style="font-size: 24px; color: #000" class="px-5">
              While capacity building often takes a back seat in an
              organization's pursuit of immediate results, the National Council
              of Nonprofits warns against this oversight. They emphasize that
              capacity building is an investment in the effectiveness and future
              sustainability of a nonprofit, strengthening its ability to
              fulfill its mission over time and enhancing its positive impact on
              lives and communities.
              <br /><br />
              At i2i, we are dedicated to providing support to "grassroots"
              organizations and community groups by strengthening their capacity
              in the following dimensions:
              <br /><br />
              <strong>Capacity Building Services:</strong>
              <ul class="mt-3">
                <li>Vision and Impact</li>
                <li>Governance and leadership</li>
                <li>Program delivery</li>
                <li>Resource generation</li>
                <li>Internal operations and management</li>
                <li>Evaluation and learning</li>
                <li>Strategic relationships</li>
              </ul>
            </div>
          </v-col>
          <v-col cols="12" md="4"
            ><v-img
              class="align-end text-white rounded-xl elevation-10"
              src="https://i2i.icjia-api.cloud/uploads/medium_i_Stock_1403897238_e54a92a14b.jpg"
              lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_i_Stock_1403897238_e54a92a14b.jpg"
              cover
              :height="600"
              width="100%"
              alt="Program Overview image"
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
              </template> </v-img
          ></v-col> </v-row
      ></v-container>
      <v-container
        ><v-row
          ><v-col cols="12"
            ><div
              class="text-center"
              style="font-size: 38px; font-weight: 900; margin-top: 40px"
            >
              "Our commitment to public safety starts with an ongoing investment
              in you, ensuring lasting impact."
            </div></v-col
          ></v-row
        ></v-container
      >
    </div>
  </div>
</template>

<script setup>
const isMounted = ref(false);
const getScrollBehavior = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

const scrollTo = (id) => {
  if (!isMounted.value) {
    return;
  }
  const el = document.querySelector(`#${id}`);
  window.scrollTo({
    behavior: getScrollBehavior(),
    top:
      el.getBoundingClientRect().top -
      document.body.getBoundingClientRect().top -
      65,
  });
};

onMounted(() => {
  isMounted.value = true;
});
</script>

<style lang="scss" scoped>
.h2-home {
  border: none;
  font-weight: 900;
  font-size: 42px;
}

.heavy-900 {
  font-weight: 900;
}
</style>
