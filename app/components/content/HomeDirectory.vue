<template>
  <div>
    <div
      style="min-height: 400px; background-color: #f5e7de"
      class="pt-0 pb-12"
    >
      <div class="px-4">
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-12 text-center">
            <h2 class="h2-home">Directory</h2>
          </div>
        </div>
      </div>

      <div class="px-4">
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-12 sm:col-span-6 md:col-span-3 flex">
            <NuxtLink to="/program-overview" class="directory-card">
              <img
                class="directory-card-img"
                src="https://i2i.icjia-api.cloud/uploads/small_i_Stock_547428764_e70b5b71d1.jpg"
                alt="People collaborating in a community meeting discussing program overview and organizational history"
                loading="lazy"
                decoding="async"
              />
              <h2 class="heavy-900 directory-card-title">Overview &amp; History</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
              <div class="directory-card-text">
                <div>
                  Learn how i2i supports new and emerging localized
                  "grassroorts" community organizations.
                </div>
              </div>
              <div class="flex-grow"></div>
              <div class="directory-card-actions">
                <span class="directory-card-cta heavy-900">Start Learning&nbsp;&raquo;</span>
              </div>
            </NuxtLink>
          </div>

          <div class="col-span-12 sm:col-span-6 md:col-span-3 flex">
            <NuxtLink to="/cohorts" class="directory-card">
              <img
                class="directory-card-img"
                src="https://i2i.icjia-api.cloud/uploads/small_i_Stock_1503273500_9ddbe44ca2.jpg"
                alt="Diverse group of community organization members participating in the inaugural cohort training program"
                loading="lazy"
                decoding="async"
              />
              <h2 class="heavy-900 directory-card-title">i2i Inaugural Cohort</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
              <div class="directory-card-text">
                <div>
                  Read about the participating organizations that will recieve
                  training.
                </div>
              </div>
              <div class="flex-grow"></div>
              <div class="directory-card-actions">
                <span class="directory-card-cta heavy-900">Check it out&nbsp;&raquo;</span>
              </div>
            </NuxtLink>
          </div>

          <div class="col-span-12 sm:col-span-6 md:col-span-3 flex">
            <NuxtLink to="/resources" class="directory-card">
              <img
                class="directory-card-img"
                src="https://i2i.icjia-api.cloud/uploads/i_Stock_1447429801_38b65b9861.jpg"
                alt="Stack of educational resources and training materials for community organizations"
                loading="lazy"
                decoding="async"
              />
              <h2 class="heavy-900 directory-card-title">Resources</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
              <div class="directory-card-text">
                <div>
                  Retrieve resources that will make your organization thrive.
                </div>
              </div>
              <div class="flex-grow"></div>
              <div class="directory-card-actions">
                <span class="directory-card-cta heavy-900">Get ahead&nbsp;&raquo;</span>
              </div>
            </NuxtLink>
          </div>

          <div class="col-span-12 sm:col-span-6 md:col-span-3 flex">
            <NuxtLink to="/contact" class="directory-card">
              <img
                class="directory-card-img"
                src="https://i2i.icjia-api.cloud/uploads/medium_istockphoto_1442306672_2048x2048_b36a1a706f.jpg"
                alt="Professional team members ready to assist with questions and provide support to community organizations"
                loading="lazy"
                decoding="async"
              />
              <h2 class="heavy-900 directory-card-title">Contact Us</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
              <div class="directory-card-text">
                <div>
                  Reach out to us with any questions or subscribe to our
                  newsletter!
                </div>
              </div>
              <div class="directory-card-actions">
                <span class="directory-card-cta heavy-900">Let's hear it&nbsp;&raquo;</span>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.h2-home {
  border: none;
  font-weight: 900;
  font-size: 2.625rem; /* 42px equivalent */
}

.heavy-900 {
  font-weight: 900;
}

.directory-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  background: #fff;
  color: #000;
  border-radius: 12px;
  padding: 16px 12px 12px 12px;
  text-decoration: none;
  box-shadow: 0 6px 6px -3px rgba(0, 0, 0, 0.2),
    0 10px 14px 1px rgba(0, 0, 0, 0.14), 0 4px 18px 3px rgba(0, 0, 0, 0.12);
  transition: box-shadow 0.2s, transform 0.2s;
}

.directory-card:hover {
  box-shadow: 0 8px 10px -5px rgba(0, 0, 0, 0.2),
    0 16px 24px 2px rgba(0, 0, 0, 0.14), 0 6px 30px 5px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.directory-card:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}

.directory-card-img {
  border-radius: 12px;
  height: 300px;
  width: 100%;
  object-fit: cover;
  display: block;
}

.directory-card-title {
  font-size: 1.25rem;
  margin-top: 1rem;
  padding: 0 1rem;
}

.directory-card-text {
  padding: 0 1rem;
  margin-top: 0.5rem;
  flex-grow: 1;
}

.directory-card-actions {
  display: flex;
  justify-content: center;
  padding: 1rem;
  margin-top: auto;
}

.directory-card-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 4px;
  font-size: 0.875rem;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  background: #000;
  color: #fff;
  box-shadow: 0 3px 1px -2px rgba(0, 0, 0, 0.2),
    0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12);
}
</style>
