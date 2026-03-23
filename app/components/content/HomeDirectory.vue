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
              @click="routeTo('/program-overview')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/small_i_Stock_547428764_e70b5b71d1.jpg"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_i_Stock_547428764_e70b5b71d1.jpg"
                alt="People collaborating in a community meeting discussing program overview and organizational history"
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
                      aria-label="Loading Overview & History image"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title tag="h2" class="heavy-900"
                >Overview & History</v-card-title
              >
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->

              <v-card-text>
                <div>
                  Learn how i2i supports new and emerging localized
                  “grassroorts” community organizations.
                </div>
              </v-card-text>
              <v-spacer></v-spacer>
              <v-card-actions class="justify-center">
                <v-btn color="black" class="heavy-900"
                  >Start Learning&nbsp;&raquo;</v-btn
                >
              </v-card-actions>
            </v-card></v-col
          >
          <v-col cols="12" md="3" sm="6" class="d-flex">
            <v-card
              class="mx-auto rounded-xl elevation-10 d-flex flex-column pb-3 px-3 pt-4 info-card"
              style="width: 100%"
              @click="routeTo('/cohorts')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/small_i_Stock_1503273500_9ddbe44ca2.jpg"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_i_Stock_1503273500_9ddbe44ca2.jpg"
                alt="Diverse group of community organization members participating in the inaugural cohort training program"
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
                      aria-label="Loading Inaugural Cohort image"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title tag="h2" class="heavy-900"
                >i2i Inaugural Cohort</v-card-title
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
                <v-btn color="black" class="heavy-900"
                  >Check it out&nbsp;&raquo;</v-btn
                >
              </v-card-actions>
            </v-card></v-col
          >
          <v-col cols="12" md="3" class="d-flex" sm="6">
            <v-card
              class="mx-auto rounded-xl elevation-10 d-flex flex-column pb-3 px-3 pt-4 info-card"
              style="width: 100%"
              @click="routeTo('/resources')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/i_Stock_1447429801_38b65b9861.jpg"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_i_Stock_1447429801_38b65b9861.jpg"
                alt="Stack of educational resources and training materials for community organizations"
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
                      aria-label="Loading Resources image"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title tag="h2" class="heavy-900">Resources</v-card-title>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->

              <v-card-text>
                <div>
                  Retrieve resources that will make your organization thrive.
                </div>
              </v-card-text>
              <v-spacer></v-spacer>
              <v-card-actions class="justify-center">
                <v-btn color="black" class="heavy-900"
                  >Get ahead&nbsp;&raquo;</v-btn
                >
              </v-card-actions>
            </v-card></v-col
          >
          <v-col cols="12" md="3" class="d-flex" sm="6">
            <v-card
              class="mx-auto rounded-xl elevation-10 d-flex flex-column pb-3 px-3 pt-4 info-card"
              style="width: 100%"
              @click="routeTo('/contact')"
            >
              <v-img
                class="align-end text-white rounded-xl"
                height="300"
                src="https://i2i.icjia-api.cloud/uploads/medium_istockphoto_1442306672_2048x2048_b36a1a706f.jpg"
                lazy-src="https://i2i.icjia-api.cloud/uploads/thumbnail_istockphoto_1442306672_2048x2048_b36a1a706f.jpg"
                alt="Professional team members ready to assist with questions and provide support to community organizations"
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
                      aria-label="Loading Contact Us image"
                    ></v-progress-circular>
                  </v-row>
                </template>
              </v-img>
              <v-card-title tag="h2" class="heavy-900">Contact Us</v-card-title>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->

              <v-card-text>
                <div>
                  Reach out to us with any questions or subscribe to our
                  newsletter!
                </div>
              </v-card-text>

              <v-card-actions class="justify-center">
                <v-btn color="black" class="heavy-900"
                  >Let's hear it&nbsp;&raquo;</v-btn
                >
              </v-card-actions>
            </v-card></v-col
          >
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script setup>
const isMounted = ref(false);
const router = useRouter();

const routeTo = (path) => {
  router.push(path);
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
  font-size: 2.625rem; /* 42px equivalent */
}

.heavy-900 {
  font-weight: 900;
}
</style>
