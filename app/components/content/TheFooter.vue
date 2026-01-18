<template>
  <div>
    <!-- <the-context-footer></the-context-footer> -->
    <v-footer
      id="footer"
      dark
      class=""
      style="margin: 0; padding: 0"
      tabindex="-1"
    >
      <v-card
        flat
        tile
        width="100%"
        class="text-center markdown-body pb-4 rounded-0"
        style="background: #0e4474"
      >
        <v-container class="mt-0" fill-height>
          <v-row align="center" justify="center">
            <v-col
              cols="12"
              md="12"
              class="text-center mt-2"
              style="color: white"
            >
              <div>
                <a
                  href="https://icjia.illinois.gov"
                  target="_blank"
                  aria-label="Visit ICJIA website"
                  class="d-inline-block"
                  style="min-height: 44px; min-width: 120px"
                >
                  <img
                    src="/icjia-logo.png"
                    alt="Footer logo"
                    width="120"
                    style="border: 0px solid #ddd; display: inline"
                    class="hover"
                  />
                </a>
              </div>
              <div class="pb-6">
                <!-- <v-btn
                  variant="text"
                  style="color: #fff !important; font-size: 20px"
                  aria-label="Link to ICJIA on Twitter"
                  href="https://twitter.com/icjia_illinois?lang=en"
                  target="_blank"
                  ><v-icon>mdi-twitter</v-icon>
                </v-btn> -->

                <v-btn
                  variant="text"
                  style="
                    color: #fff !important;
                    font-size: 20px;
                    margin-right: -10px;
                    min-width: 44px !important;
                    min-height: 44px !important;
                    width: 44px !important;
                    height: 44px !important;
                  "
                  target="_blank"
                  aria-label="Link to ICJIA on Facebook"
                  href="https://www.facebook.com/ICJIA/"
                  ><v-icon>mdi-facebook</v-icon></v-btn
                >

                <v-btn
                  variant="text"
                  style="
                    color: #fff !important;
                    font-size: 20px;
                    min-width: 44px !important;
                    min-height: 44px !important;
                    width: 44px !important;
                    height: 44px !important;
                  "
                  target="_blank"
                  aria-label="Link to ICJIA on YouTube"
                  href="https://www.youtube.com/c/illinoiscriminaljusticeinformationauthority"
                  ><v-icon> mdi-youtube</v-icon></v-btn
                >

                <v-btn
                  variant="text"
                  style="
                    color: #fff !important;
                    font-size: 20px;
                    min-width: 44px !important;
                    min-height: 44px !important;
                    width: 44px !important;
                    height: 44px !important;
                  "
                  target="_blank"
                  href="https://www.instagram.com/icjia_illinois/"
                  aria-label="ICJIA on Instagram"
                  ><v-icon>mdi-instagram</v-icon></v-btn
                >

                <v-btn
                  variant="text"
                  style="
                    color: #fff !important;
                    font-size: 20px;
                    min-width: 44px !important;
                    min-height: 44px !important;
                    width: 44px !important;
                    height: 44px !important;
                  "
                  target="_blank"
                  href="https://www.linkedin.com/company/icjia/"
                  aria-label="ICJIA on LinkedIn "
                  ><v-icon>mdi-linkedin</v-icon></v-btn
                >
              </div>
              <div style="font-size: 12px; font-weight: 400">
                <strong
                  >&#169; {{ new Date().getFullYear() }}
                  <a
                    href="https://icjia.illinois.gov"
                    target="_blank"
                    style="color: #fff"
                    class="footer-link-item"
                    >Illinois Criminal Justice Information Authority</a
                  >
                </strong>

                &nbsp;|&nbsp;
                <strong>
                  <nuxt-link
                    to="/privacy"
                    style="color: #fff"
                    class="footer-link-item"
                    >Privacy
                  </nuxt-link>
                </strong>
                &nbsp;|&nbsp;
                <nuxt-link
                  to="/contact"
                  style="color: #fff; background: none"
                  class="footer-link-item"
                  >Contact</nuxt-link
                >
                &nbsp;|&nbsp;
                <nuxt-link
                  href="https://lp.constantcontactpages.com/su/XY9X6Rb"
                  target="_blank"
                  style="color: #fff; background: none"
                  class="footer-link-item"
                  >Newsletter</nuxt-link
                >&nbsp;

                <span>
                  &nbsp;|&nbsp;
                  <nuxt-link
                    style="color: #fff; background: none; cursor: pointer"
                    class="hover-anchor footer-link-item"
                    to="/translate"
                  >
                    Translate
                  </nuxt-link>
                </span>
                &nbsp;|&nbsp;
                <a
                  href="/docs/accessibility/index.html"
                  style="color: #fff; background: none; cursor: pointer"
                  class="hover-anchor footer-link-item"
                >
                  Accessibility
                </a>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </v-card>
    </v-footer>
  </div>
</template>

<script>
export default {
  setup() {
    const { isTranslationEnabled } = useAppConfig();
    const scrollTop = () => {
      window.scrollTo(0, 0);
    };

    const translate = () => {
      const toggleState = useTranslateToggle();
      toggleState.value = true;
    };
    const routeToExternal = (URL) => {
      window.open(URL, "_blank");
    };

    const routeToSite = () => {
      // open new site in new tab
      window.open("https://icjia.illinois.gov", "_blank");
    };
    return {
      routeToSite,
      routeToExternal,
      scrollTop,
      translate,
      isTranslationEnabled,
    };
  },
};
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
  transition: background-color 0.2s;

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
