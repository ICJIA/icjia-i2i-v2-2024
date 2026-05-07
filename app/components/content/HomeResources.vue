<template>
  <div id="resources">
    <div style="min-height: 200px; background-color: #f5e7de;" class="pb-12">
      <div class="px-4">
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-12 text-center">
            <h1 class="h2-home">Resources</h1>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4">
        <div class="grid grid-cols-12 gap-4">

          <!-- Card 1: Meet the Team -->
          <div class="col-span-12 md:col-span-6 flex">
            <NuxtLink to="/biographies" class="resource-card">
              <div class="flex flex-nowrap justify-between w-full">
                <div class="resource-card-text">
                  <h2 class="heavy-900 resource-title">Meet the Team</h2>
                  <div class="flex-grow"></div>
                  <div class="resource-card-actions">
                    <span class="ms-2 resource-action heavy-900" style="color: black;">Click here&nbsp;&raquo;</span>
                  </div>
                </div>
                <div class="resource-avatar">
                  <img
                    src="https://i2i.icjia-api.cloud/uploads/thumbnail_Meet_the_Team_c494e03eaf.jpg"
                    alt="Meet the Team"
                    class="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </NuxtLink>
          </div>

          <!-- Card 2: Grant Opportunities -->
          <div class="col-span-12 md:col-span-6 flex">
            <NuxtLink to="/grant-opportunities" class="resource-card">
              <div class="flex flex-nowrap justify-between w-full">
                <div class="resource-card-text">
                  <h2 class="heavy-900 resource-title">Grant Opportunities</h2>
                  <div class="flex-grow"></div>
                  <div class="resource-card-actions">
                    <span class="ms-2 resource-action heavy-900" style="color: black;">Apply here&nbsp;&raquo;</span>
                  </div>
                </div>
                <div class="resource-avatar">
                  <img
                    src="https://i2i.icjia-api.cloud/uploads/resources_Grants_b34029355c.png"
                    alt="Grant Opportunities"
                    class="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </NuxtLink>
          </div>

          <!-- Card 3: Training & Technical Assistance -->
          <div class="col-span-12 md:col-span-6 flex">
            <NuxtLink to="/training-and-technical-assistance" class="resource-card">
              <div class="flex flex-nowrap justify-between w-full">
                <div class="resource-card-text">
                  <h2 class="heavy-900 resource-title">Training &amp; Technical Assistance</h2>
                  <div class="flex-grow"></div>
                  <div class="resource-card-actions">
                    <span class="ms-2 resource-action heavy-900" style="color: black;">Register here&nbsp;&raquo;</span>
                  </div>
                </div>
                <div class="resource-avatar">
                  <img
                    src="https://i2i.icjia-api.cloud/uploads/thumbnail_Training_Opportunities_477b53d004.png"
                    alt="Training Opportunities"
                    class="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </NuxtLink>
          </div>

          <!-- Card 4: I2I Graduation -->
          <div class="col-span-12 md:col-span-6 flex">
            <NuxtLink to="/graduations/2023-i2i-graduation" class="resource-card">
              <div class="flex flex-nowrap justify-between w-full">
                <div class="resource-card-text">
                  <h2 class="heavy-900 resource-title">I2I Graduation</h2>
                  <div class="flex-grow"></div>
                  <div class="resource-card-actions">
                    <span class="ms-2 resource-action heavy-900" style="color: black;">Read more&nbsp;&raquo;</span>
                  </div>
                </div>
                <div class="resource-avatar">
                  <img
                    src="https://i2i.icjia-api.cloud/uploads/thumbnail_i2i_Graduation_25ff954e38.png"
                    alt="I2I Graduation"
                    class="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </NuxtLink>
          </div>

          <!-- Card 5: Special Announcements -->
          <div class="col-span-12 md:col-span-6 flex">
            <NuxtLink to="/announcements" class="resource-card">
              <div class="flex flex-nowrap justify-between w-full">
                <div class="resource-card-text">
                  <h2 class="heavy-900 resource-title">Special Announcements</h2>
                  <div class="flex-grow"></div>
                  <div class="resource-card-actions">
                    <span class="ms-2 resource-action heavy-900" style="color: black;">Read more&nbsp;&raquo;</span>
                  </div>
                </div>
                <div class="resource-avatar">
                  <img
                    src="https://i2i.icjia-api.cloud/uploads/Special_Announcements_9658d50701.png"
                    alt="Special Announcements"
                    class="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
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
  font-size: 42px;
}

.heavy-900 {
  font-weight: 900;
}

.resource-card {
  display: flex;
  width: 100%;
  background: #fff;
  color: #000;
  border-radius: 12px;
  padding: 12px;
  text-decoration: none;
  box-shadow: 0 6px 6px -3px rgba(0,0,0,0.2),
              0 10px 14px 1px rgba(0,0,0,0.14),
              0 4px 18px 3px rgba(0,0,0,0.12);
  transition: box-shadow 0.2s, transform 0.2s;
}

.resource-card:hover {
  box-shadow: 0 8px 10px -5px rgba(0,0,0,0.2),
              0 16px 24px 2px rgba(0,0,0,0.14),
              0 6px 30px 5px rgba(0,0,0,0.12);
  transform: translateY(-2px);
}

.resource-card:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}

.resource-card-text {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  padding: 1rem;
}

.resource-card-actions {
  margin-top: 0.5rem;
}

.resource-action {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
}

.resource-avatar {
  flex: 0 0 150px;
  width: 150px;
  height: 150px;
  margin: 0.75rem;
  border-radius: 12px;
  overflow: hidden;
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
