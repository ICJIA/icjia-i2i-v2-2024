<template>
  <div
    style="min-height: 400px; background-color: #fff;"
    class="pt-0 pb-12"
    id="contact-us"
  >
    <div class="px-4">
      <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12 text-center">
          <h2 class="h2-home">Contact Us</h2>
        </div>
      </div>
    </div>

    <img
      src="https://i2i.icjia-api.cloud/uploads/large_i_Stock_1048839226_f673093c52.jpg"
      alt="Contact Us image"
      class="w-full mt-0"
      loading="lazy"
      decoding="async"
      style="height: 450px; object-fit: cover;"
    />

    <div class="container mx-auto px-4 mt-5 text-center">
      <div class="grid grid-cols-12 gap-4">
        <!-- Left col: tagline -->
        <div class="col-span-12 md:col-span-4">
          <div class="contact-sub">Suggestions?</div>
          <div class="contact-sub">Questions?</div>
          <div class="contact-sub">Contact Us.</div>
        </div>

        <!-- Middle col: email + social -->
        <div class="col-span-12 md:col-span-4 mt-3">
          <div class="mb-5" style="font-size: 18px;">
            <a href="mailto:i2i@illinois.gov">cja.i2i@illinois.gov</a>
          </div>

          <a
            class="info-card social-btn"
            href="https://www.facebook.com/ICJIA/"
            target="_blank"
            rel="noopener noreferrer"
            style="background: #1565c0; color: #fff;"
          >
            Facebook
            <UIcon name="i-mdi-facebook" class="w-4 h-4 ml-2" />
          </a>

          <a
            class="info-card social-btn"
            href="https://www.instagram.com/icjia_illinois/"
            target="_blank"
            rel="noopener noreferrer"
            style="background: #c13584; color: #fff;"
          >
            Instagram
            <UIcon name="i-mdi-instagram" class="w-4 h-4 ml-2" />
          </a>

          <a
            class="info-card social-btn"
            href="https://www.linkedin.com/company/icjia/"
            target="_blank"
            rel="noopener noreferrer"
            style="background: #0077b5; color: #fff;"
          >
            LinkedIn
            <UIcon name="i-mdi-linkedin" class="w-4 h-4 ml-2" />
          </a>

          <!-- <a
            class="info-card social-btn"
            href="https://twitter.com/ICJIA_Illinois"
            target="_blank"
            rel="noopener noreferrer"
            style="background: #1da1f2; color: white;"
          >
            Twitter
            <UIcon name="i-mdi-twitter" class="w-4 h-4 ml-2" />
          </a> -->

          <a
            class="info-card social-btn"
            href="https://www.youtube.com/c/illinoiscriminaljusticeinformationauthority"
            target="_blank"
            rel="noopener noreferrer"
            style="background: #ff0000; color: white;"
          >
            YouTube
            <UIcon name="i-mdi-youtube" class="w-4 h-4 ml-2" />
          </a>
        </div>

        <!-- Right col: send-email CTA -->
        <div class="col-span-12 md:col-span-4 mt-5">
          <NuxtLink
            to="/email"
            class="info-card send-email-btn"
          >
            Send an email&nbsp;&nbsp;
            <UIcon name="i-mdi-email" class="w-5 h-5 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.h2-home {
  border: none;
  font-weight: 900;
  font-size: 42px;
}

.heavy-900 {
  font-weight: 900;
}

.contact-sub {
  font-weight: 900;
  font-size: 28px;
}

.info-card {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 8px;
  padding: 0 16px;
  height: 36px;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.875rem;
  letter-spacing: 0.0892857143em;
  text-transform: none;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
  transition: filter 0.2s;
  min-height: 44px;
  min-width: 44px;
}

.info-card:hover { filter: brightness(1.1); }
.info-card:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

.send-email-btn {
  background: #ef6c00;
  color: #fff;
  height: 56px;
  padding: 0 24px;
  font-size: 1rem;
  font-weight: 700;
}
</style>
