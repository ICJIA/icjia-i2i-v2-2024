<template>
  <div id="resources">
    <div style="min-height: 200px; background-color: #f5e7de" class="pb-12">
      <v-container fluid>
        <v-row>
          <v-col cols="12" class="text-center"
            ><h2 class="h2-home">Resources</h2></v-col
          ></v-row
        ></v-container
      >
      <v-container
        ><v-row>
          <v-col cols="12" md="6" class="d-flex">
            <v-card
              color="#fff"
              width="100%"
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3"
              @click="routeTo('/biographies')"
            >
              <div class="d-flex flex-no-wrap justify-space-between">
                <div>
                  <v-card-title class="heavy-900 resource-title"
                    >Meet the Coaches</v-card-title
                  >
                  <v-spacer></v-spacer>
                  <v-card-actions>
                    <v-btn
                      class="ms-2 resource-action"
                      variant="text"
                      style="color: orange; font-weight: 900"
                      to="/biographies"
                      >Click here&nbsp;&raquo;</v-btn
                    >
                  </v-card-actions>
                </div>

                <v-avatar
                  class="ma-3 rounded-xl"
                  size="150"
                  rounded="0"
                  style=""
                >
                  <v-img
                    src="https://i2i.icjia-api.cloud/uploads/thumbnail_Meet_the_Team_c494e03eaf.jpg"
                    cover
                  >
                    <template #placeholder>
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
                          aria-label="Progress bar: Loading"
                        ></v-progress-circular>
                      </v-row> </template
                  ></v-img>
                </v-avatar>
              </div>
            </v-card>
          </v-col>
          <!-- 
          <v-col cols="12" md="6" class="d-flex">
            <v-card
              color="#fff"
              width="100%"
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3"
              @click.stop.prevent="routeTo('/spotlights')"
            >
              <div class="d-flex flex-no-wrap justify-space-between">
                <div>
                  <v-card-title class="heavy-900 resource-title"
                    >Cohort spotlights</v-card-title
                  >
                  <v-spacer></v-spacer>
                  <v-card-actions>
                    <v-btn
                      class="ms-2 resource-action"
                      variant="text"
                      style="color: orange; font-weight: 900"
                      to="/spotlights"
                      >Read more&nbsp;&raquo;</v-btn
                    >
                  </v-card-actions>
                </div>

                <v-avatar class="ma-3 rounded-xl" size="150" rounded="0">
                  <v-img
                    src="https://i2i.icjia-api.cloud/uploads/thumbnail_resources_Spotlight_fd8c3e0f33.png"
                    cover
                  >
                    <template #placeholder>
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
                          aria-label="Progress bar: Loading"
                        ></v-progress-circular>
                      </v-row> </template
                  ></v-img>
                </v-avatar>
              </div>
            </v-card>
          </v-col> -->

          <v-col cols="12" md="6" class="d-flex">
            <v-card
              color="#fff"
              width="100%"
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3"
              @click.stop.prevent="routeTo('/grant-opportunities')"
            >
              <div class="d-flex flex-no-wrap justify-space-between">
                <div>
                  <v-card-title class="heavy-900 resource-title"
                    >Grant Opportunities</v-card-title
                  >
                  <v-spacer></v-spacer>
                  <v-card-actions>
                    <v-btn
                      class="ms-2 resource-action"
                      variant="text"
                      style="color: orange; font-weight: 900"
                      to="/grant-opportunities"
                      >Apply here&nbsp;&raquo;</v-btn
                    >
                  </v-card-actions>
                </div>

                <v-avatar class="ma-3 rounded-xl" size="150" rounded="0">
                  <v-img
                    src="https://i2i.icjia-api.cloud/uploads/resources_Grants_b34029355c.png"
                    cover
                  >
                    <template #placeholder>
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
                          aria-label="Progress bar: Loading"
                        ></v-progress-circular>
                      </v-row> </template
                  ></v-img>
                </v-avatar>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" md="6" class="d-flex">
            <v-card
              color="#fff"
              width="100%"
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3"
              @click.stop.prevent="
                routeTo('/training-and-technical-assistance')
              "
            >
              <div class="d-flex flex-no-wrap justify-space-between">
                <div>
                  <v-card-title class="heavy-900 resource-title"
                    >Training & Technical Assistance</v-card-title
                  >
                  <v-spacer></v-spacer>
                  <v-card-actions>
                    <v-btn
                      class="ms-2 resource-action"
                      variant="text"
                      style="color: orange; font-weight: 900"
                      to="/training-and-technical-assistance"
                      >Register here&nbsp;&raquo;</v-btn
                    >
                  </v-card-actions>
                </div>

                <v-avatar class="ma-3 rounded-xl" size="150" rounded="0">
                  <v-img
                    src="https://i2i.icjia-api.cloud/uploads/thumbnail_Training_Opportunities_477b53d004.png"
                    cover
                  >
                    <template #placeholder>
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
                          aria-label="Progress bar: Loading"
                        ></v-progress-circular>
                      </v-row> </template
                  ></v-img>
                </v-avatar>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" md="6" class="d-flex">
            <v-card
              color="#fff"
              width="100%"
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3"
              @click.stop.prevent="routeTo('/graduations/2023-i2i-graduation')"
            >
              <div class="d-flex flex-no-wrap justify-space-between">
                <div>
                  <v-card-title class="heavy-900 resource-title"
                    >I2I Graduation</v-card-title
                  >
                  <v-spacer></v-spacer>
                  <v-card-actions>
                    <v-btn
                      class="ms-2 resource-action"
                      variant="text"
                      style="color: orange; font-weight: 900"
                      to="/graduations/2023-i2i-graduation"
                      >Read more&nbsp;&raquo;</v-btn
                    >
                  </v-card-actions>
                </div>

                <v-avatar class="ma-3 rounded-xl" size="150" rounded="0">
                  <v-img
                    src="https://i2i.icjia-api.cloud/uploads/thumbnail_i2i_Graduation_25ff954e38.png"
                    cover
                  >
                    <template #placeholder>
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
                          aria-label="Progress bar: Loading"
                        ></v-progress-circular>
                      </v-row> </template
                  ></v-img>
                </v-avatar>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" md="6" class="d-flex">
            <v-card
              color="#fff"
              width="100%"
              class="d-flex flex-column info-card elevation-10 rounded-xl px-3 py-3"
              @click.stop.prevent="routeTo('/announcements')"
            >
              <div class="d-flex flex-no-wrap justify-space-between">
                <div>
                  <v-card-title class="heavy-900 resource-title"
                    >Special Announcements</v-card-title
                  >
                  <v-spacer></v-spacer>
                  <v-card-actions>
                    <v-btn
                      class="ms-2 resource-action"
                      variant="text"
                      style="color: orange; font-weight: 900"
                      to="/announcements"
                      >Read more&nbsp;&raquo;</v-btn
                    >
                  </v-card-actions>
                </div>

                <v-avatar class="ma-3 rounded-xl" size="150">
                  <v-img
                    src="https://i2i.icjia-api.cloud/uploads/Special_Announcements_9658d50701.png"
                    cover
                  >
                    <template #placeholder>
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
                          aria-label="Progress bar: Loading"
                        ></v-progress-circular>
                      </v-row> </template
                  ></v-img>
                </v-avatar>
              </div>
            </v-card>
          </v-col> </v-row
      ></v-container>
    </div>
  </div>
</template>

<script setup>
const router = useRouter();
const routeTo = (path) => {
  router.push(path);
};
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

@media (max-width: 1282px) {
  .resource-title {
    font-size: 18px;
  }

  .resource-action {
    font-size: 14px;
  }
}
</style>
