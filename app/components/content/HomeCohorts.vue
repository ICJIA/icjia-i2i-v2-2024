<template>
  <div id="i2i-cohort">
    <div
      style="
        min-height: 800px;
        background-color: #fff;
        padding-bottom: 50px !important;
      "
    >
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-12 text-center">
            <h1 class="h2-home" id="cohorts">i2i Inaugural Cohort</h1>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4">
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-12 text-center">
            <div style="font-size: 24px; color: #333" class="px-5">
              The participating organizations will receive training (i.e.,
              webinars, workshops, in-person workshops, in-person consultation,
              etc.) on various topics to strengthen their topics to strengthen
              their organization's infrastructure.
            </div>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4">
        <div class="grid grid-cols-12 gap-4">

          <!-- Card 1: CHM Bible Theatre Productions -->
          <div class="col-span-12 md:col-span-4">
            <div class="cohort-card">
              <img
                src="/logos/image-chmbt.png"
                alt="CHM Bible Theatre Productions,Inc."
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">CHM Bible Theatre Productions,Inc.</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

          <!-- Card 2: Equiticity -->
          <div class="col-span-12 md:col-span-4">
            <div class="cohort-card">
              <img
                src="/logos/image-equiticity.jpg"
                alt="Equiticity"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">Equiticity</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

          <!-- Card 3: Metro East Organizing coalition (MEOC) -->
          <div class="col-span-12 md:col-span-4">
            <div class="cohort-card">
              <img
                src="/logos/image-meoc2.jpg"
                alt="Metro East Organizing coalition(MEOC)"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">Metro East Organizing coalition(MEOC)</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

          <!-- Card 4: National Youth Art Movement -->
          <div class="col-span-12 md:col-span-4">
            <div class="cohort-card">
              <img
                src="/logos/image-nation-youth-art-movement.jpg"
                alt="National Youth Art Movement"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">National Youth Art Movement</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

          <!-- Card 5: Public Narrative -->
          <div class="col-span-12 md:col-span-4">
            <div class="cohort-card">
              <img
                src="/logos/image-public-narrative.png"
                alt="Public Narrative"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">Public Narrative</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

          <!-- Card 6: RETINC (a11y region) -->
          <div class="col-span-12 md:col-span-4">
            <div
              class="cohort-card cohort-card-region"
              tabindex="0"
              role="region"
              aria-label="RETINC organization information"
            >
              <img
                src="/logos/image-ret-in-k.png"
                alt="RETINC"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">Reassemble Education &amp; Training Inc(RETINC)</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

          <!-- Card 7: True Believers -->
          <div class="col-span-12 md:col-span-4">
            <div class="cohort-card">
              <img
                src="/logos/image-TBCC2.jpg"
                alt="TBCC"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">True Believers</h2>
            </div>
          </div>

          <!-- Card 8: Urban Male Network (a11y region) -->
          <div class="col-span-12 md:col-span-4">
            <div
              class="cohort-card cohort-card-region"
              tabindex="0"
              role="region"
              aria-label="Urban Male Network organization information"
            >
              <img
                src="/logos/image-urban-male-network.png"
                alt="Urban Male Network"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">Urban Male Network</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

          <!-- Card 9: Vision of Restoration (a11y region) -->
          <div class="col-span-12 md:col-span-4">
            <div
              class="cohort-card cohort-card-region"
              tabindex="0"
              role="region"
              aria-label="Vision of Restoration organization information"
            >
              <img
                src="/logos/image-vision-of-restoration.png"
                alt="Vision of Restoration"
                class="cohort-card-img"
                loading="lazy"
                decoding="async"
              />
              <h2 class="resource-title cohort-card-title">Vision of Restoration</h2>
              <!-- <v-card-subtitle class="pt-4"> Number 10 </v-card-subtitle> -->
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.h2-home {
  border: none;
  font-weight: 900;
  font-size: 42px;
}

.resource-title {
  font-size: 18px;
  font-weight: 600;
}

.cohort-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  text-align: center;
  height: 300px;
  border: 16px solid #fff;
  border-radius: 12px;
  padding: 16px 12px 12px 12px;
}

.cohort-card-region {
  overflow: auto;
}

.cohort-card-img {
  width: 100%;
  height: 150px;
  object-fit: contain;
  display: block;
}

.cohort-card-title {
  margin-top: 1rem;
  color: #000;
}
</style>
