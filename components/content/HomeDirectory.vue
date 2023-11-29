<template>
  <div>
    <div
      style="min-height: 400px; background-color: #f5e7de"
      class="pt-0 pb-12"
    >
      <v-container fluid>
        <v-row>
          <v-col cols="12" class="text-center"
            ><h2 class="h2-home">Directory</h2></v-col
          ></v-row
        ></v-container
      >

      <v-container fluid
        ><v-row>
          <v-col cols="12" md="3" sm="6" class="d-flex">
            <v-card
              class="mx-auto rounded-xl elevation-10 d-flex flex-column pb-3 px-3 pt-4 info-card"
              style="width: 100%"
              @click.prevent.stop="scrollTo('program-overview')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/small_directory_screenshot_overview_11_28_at_11_min_f8715ccfc7.png"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_directory_screenshot_overview_11_28_at_11_min_f8715ccfc7.png"
                cover
                ><template #placeholder>
                  <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                  >
                    <v-progress-circular
                      indeterminate
                      :size="70"
                      :width="7"
                      color="purple"
                      aria-label="Contact Us: Loading"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title class="heavy-900">Overview & History</v-card-title>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->

              <v-card-text>
                <div>
                  Learn how i2i supports new and emerging localized
                  “grassroorts” community organizations.
                </div>
              </v-card-text>
              <v-spacer></v-spacer>
              <v-card-actions class="justify-center">
                <v-btn
                  color="orange"
                  class="heavy-900"
                  @click.prevent.stop="scrollTo('program-overview')"
                  >Start Learning&nbsp;&raquo;</v-btn
                >
              </v-card-actions>
            </v-card></v-col
          >
          <v-col cols="12" md="3" sm="6" class="d-flex">
            <v-card
              class="mx-auto rounded-xl elevation-10 d-flex flex-column pb-3 px-3 pt-4 info-card"
              style="width: 100%"
              @click.prevent.stop="scrollTo('program-organizations')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/small_directory_screenshot_orgs_11_28_at_11_min_4f97c47c46.png"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_directory_screenshot_orgs_11_28_at_11_min_4f97c47c46.png"
                cover
                ><template #placeholder>
                  <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                  >
                    <v-progress-circular
                      indeterminate
                      :size="70"
                      :width="7"
                      color="purple"
                      aria-label="Contact Us: Loading"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title class="heavy-900"
                >Program Organizations</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->

              <v-card-text>
                <div>
                  Read about the participating organizations that will recieve
                  training.
                </div>
              </v-card-text>
              <v-spacer></v-spacer>
              <v-card-actions class="justify-center">
                <v-btn
                  color="orange"
                  class="heavy-900"
                  @click.prevent.stop="scrollTo('program-organizations')"
                  >Check it out&nbsp;&raquo;</v-btn
                >
              </v-card-actions>
            </v-card></v-col
          >
          <v-col cols="12" md="3" class="d-flex" sm="6">
            <v-card
              class="mx-auto rounded-xl elevation-10 d-flex flex-column pb-3 px-3 pt-4 info-card"
              style="width: 100%"
              @click.prevent.stop="scrollTo('resources')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/small_directory_screenshot_resources_11_28_at_11_min_1a6bd242a0.png"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_directory_screenshot_resources_11_28_at_11_min_1a6bd242a0.png"
                cover
                ><template #placeholder>
                  <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                  >
                    <v-progress-circular
                      indeterminate
                      :size="70"
                      :width="7"
                      color="purple"
                      aria-label="Contact Us: Loading"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title class="heavy-900">Resources</v-card-title>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->

              <v-card-text>
                <div>
                  Retrieve resources that will make your organization thrive.
                </div>
              </v-card-text>
              <v-spacer></v-spacer>
              <v-card-actions class="justify-center">
                <v-btn
                  color="orange"
                  class="heavy-900"
                  @click.prevent.stop="scrollTo('resources')"
                  >Get ahead&nbsp;&raquo;</v-btn
                >
              </v-card-actions>
            </v-card></v-col
          >
          <v-col cols="12" md="3" class="d-flex" sm="6">
            <v-card
              class="mx-auto rounded-xl elevation-10 d-flex flex-column pb-3 px-3 pt-4 info-card"
              style="width: 100%"
              @click.prevent.stop="scrollTo('contact-us')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/small_directory_screenshot_contact_11_28_at_11_min_c00c15a248.png"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_directory_screenshot_contact_11_28_at_11_min_c00c15a248.png"
                cover
                ><template #placeholder>
                  <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                  >
                    <v-progress-circular
                      indeterminate
                      :size="70"
                      :width="7"
                      color="purple"
                      aria-label="Contact Us: Loading"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title class="heavy-900">Contact Us</v-card-title>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->

              <v-card-text>
                <div>Reach out to us with any questions and/or inquiries!</div>
              </v-card-text>

              <v-card-actions class="justify-center">
                <div>
                  <v-btn
                    color="orange"
                    class="heavy-900"
                    @click.prevent.stop="scrollTo('contact-us')"
                    >Let's hear it&nbsp;&raquo;</v-btn
                  >
                </div>
              </v-card-actions>
            </v-card></v-col
          >
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script setup>
let isMounted = ref(false);
const scrollTo = async (id) => {
  if (!isMounted.value) {
    console.log("Not ready to scroll yet");
    return;
  }
  await nextTick();

  // console.log("scrolling to", id);
  const el = document.querySelector(`#${id}`);
  console.log("scrolling el: ", el);
  window.scrollTo({
    behavior: "smooth",
    top:
      el.getBoundingClientRect().top -
      document.body.getBoundingClientRect().top -
      65,
  });
};

onMounted(async () => {
  setTimeout(async () => {
    await nextTick();
    isMounted.value = true;
  }, 500);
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
