<template>
  <div id="program-history">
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
            ><h2 class="h2-home">Program History</h2></v-col
          ></v-row
        ></v-container
      >

      <v-container
        ><v-row
          ><v-col cols="12" md="8">
            <div style="font-size: 24px; color: #000" class="px-5">
              In the diverse landscape of the State of Illinois, thousands of
              organizations diligently engage with communities, striving to make
              a difference. However, the struggle with capacity remains a common
              challenge, exacerbated by historical disinvestment that has left
              many "grassroots" organizations vulnerable and at risk of
              dissolution.<br /><br />

              These organizations face fundamental challenges and organizational
              needs that demand urgent attention. i2i emerged as a response to
              this pressing issue, aiming to be a transformative force. Its
              inception acknowledges the precarious position of grassroots
              organizations and their essential role in community well-being
              amid historical disinvestments.
              <br /><br />

              Historical disinvestment has cast a shadow over the resilience of
              grassroots organizations, and i2i stands committed to addressing
              these challenges. Firm in the belief that with the right resources
              and assistance, these “grassroots” organizations can not only
              weather the storm but thrive.
              <br /><br />
            </div>
          </v-col>
          <v-col cols="12" md="4">
            <v-img
              class="align-end text-white rounded-xl elevation-10"
              src="https://i2i.icjia-api.cloud/uploads/medium_max_bender_p_MWK_9_Fx_Vri_E_unsplash_1c068f4c5a.jpeg"
              lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_max_bender_p_MWK_9_Fx_Vri_E_unsplash_1c068f4c5a.jpeg"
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
              </template>
            </v-img>
          </v-col>
          <v-col cols="12">
            <div
              style="font-size: 24px; color: #000; margin-top: -5px"
              class="px-5"
            >
              i2i focuses on grassroots organizations dedicated to changing the
              circumstances of violence in their communities. By providing
              essential support, i2i becomes a resource to ensure that their
              capacity is not merely sustained but elevated, guiding them on a
              path to sustainability. <br /><br />
              Together, we shape a future where capacity is not a barrier but a
              steppingstone to sustained impact.
            </div></v-col
          >
        </v-row></v-container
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
