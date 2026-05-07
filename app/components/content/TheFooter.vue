<template>
  <footer
    id="footer"
    tabindex="-1"
    class="text-center pb-4"
    style="background: #0e4474; margin: 0; padding: 0; color: white;"
  >
    <div class="markdown-body" style="background: #0e4474;">
      <div class="container mx-auto px-4 mt-2">
        <div class="text-center mt-2" style="color: white;">
          <div>
            <a
              href="https://icjia.illinois.gov"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit ICJIA website (opens in a new window)"
              class="inline-block"
              style="min-height: 44px; min-width: 120px;"
            >
              <img
                src="/icjia-logo.png"
                alt="Illinois Criminal Justice Information Authority logo"
                width="120"
                height="84"
                style="border: 0px solid #ddd; display: inline;"
                class="hover"
              />
            </a>
          </div>
          <div style="font-size: 12px; font-weight: 400;">
            <strong>
              &#169; {{ new Date().getFullYear() }}
              <a
                href="https://icjia.illinois.gov"
                target="_blank"
                rel="noopener noreferrer"
                style="color: #fff;"
                class="footer-link-item"
                aria-label="Illinois Criminal Justice Information Authority (opens in a new window)"
              >Illinois Criminal Justice Information Authority</a>
            </strong>

            &nbsp;|&nbsp;
            <strong>
              <NuxtLink to="/privacy" style="color: #fff;" class="footer-link-item">Privacy</NuxtLink>
            </strong>
            &nbsp;|&nbsp;
            <NuxtLink to="/contact" style="color: #fff; background: none;" class="footer-link-item">Contact</NuxtLink>
            &nbsp;|&nbsp;
            <a
              href="https://lp.constantcontactpages.com/su/XY9X6Rb"
              target="_blank"
              rel="noopener noreferrer"
              style="color: #fff; background: none;"
              class="footer-link-item"
              aria-label="Newsletter (opens in a new window)"
            >Newsletter</a>&nbsp;

            <span>
              &nbsp;|&nbsp;
              <NuxtLink
                to="/translate"
                style="color: #fff; background: none; cursor: pointer;"
                class="hover-anchor footer-link-item"
              >Translate</NuxtLink>
            </span>
            &nbsp;|&nbsp;
            <a
              href="/docs/accessibility/index.html"
              style="color: #fff; background: none; cursor: pointer;"
              class="hover-anchor footer-link-item"
            >Accessibility</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { isTranslationEnabled } = useAppConfig();
</script>

<style lang="scss" scoped>
.footer-link-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding: 4px 10px;
  text-decoration: none;
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    text-decoration: underline;
  }
}

.goToTop {
  margin: 0;
  font-size: 10px;
  color: #fff;
  text-decoration: none;
  background: none;
  cursor: pointer;
}

.goToTop:hover {
  text-decoration: underline;
  color: #aaa;
}
</style>
