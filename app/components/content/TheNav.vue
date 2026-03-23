<template>
  <div>
    <v-app-bar
      id="main-navigation"
      fixed
      app
      color="white"
      density="default"
      style="z-index: 50; width: 100%"
      size="90"
      elevation="3"
      class="pl-5 pr-5"
      tabindex="-1"
    >
      <v-btn
        v-if="!nav"
        variant="text"
        class="hover hamburger text-center hidden-md-and-up"
        style="height: 50px; min-width: 60px"
        aria-label="Open Menu"
        @click="toggleNav"
      >
        <div class="d-flex flex-column align-center">
          <v-icon icon="mdi-menu" size="large"></v-icon>
          <div style="font-size: 10px; font-weight: 900">MENU</div>
        </div>
      </v-btn>
      <v-btn
        v-else
        variant="text"
        class="hover hamburger text-center hidden-md-and-up"
        style="height: 50px; min-width: 60px"
        aria-label="Close Menu"
        @click="toggleNav"
      >
        <div class="d-flex flex-column align-center">
          <v-icon icon="mdi-window-close" size="large"></v-icon>
          <div style="font-size: 10px; font-weight: 900">CLOSE</div>
        </div>
      </v-btn>
      <v-spacer class="hidden-md-and-up"></v-spacer>
      <nuxt-link
        to="/"
        class="d-flex align-center text-decoration-none"
        style="color: inherit; height: 55px; min-width: 44px"
        aria-label="Institute 2 Innovate Home"
        :aria-current="isCurrentPage('/') ? 'page' : undefined"
      >
        <img
          alt="i2i Logo"
          class="hover ml-4 mr-4"
          src="/i2iSmallFB.png"
          width="55"
          height="55"
        />
        <div class="hover hidden-sm-and-down">
          <span
            style="
              font-weight: 900 !important;
              font-size: 22px;
              letter-spacing: 0.004em;
            "
            class="agency app-title"
            >INSTITUTE 2 INNOVATE
          </span>
        </div>
      </nuxt-link>

      <v-spacer></v-spacer>
      <span v-if="isMounted">
        <span
          v-for="(menu, index) in navMenu"
          :key="`main-${index}`"
          style="display: inline-block"
        >
          <span v-if="menu && menu?.children">
            <v-menu>
              <template #activator="{ props }">
                <v-btn
                  variant="text"
                  size="default"
                  class="hidden-sm-and-down navItem"
                  v-bind="props"
                >
                  {{ menu.main }}
                  <v-icon right small>mdi-menu-down</v-icon></v-btn
                >
              </template>
              <v-list nav density="compact" elevation="2" role="menu">
                <span
                  v-for="(child, index) in menu.children"
                  :key="`child-${index}`"
                >
                  <v-divider v-if="child.divider"></v-divider>
                  <v-list-item-title
                    v-if="child.section"
                    style="margin-top: 10px; font-weight: 900; color: #555"
                    class="pr-5"
                    >{{ child.section }}</v-list-item-title
                  >
                  <v-list-item
                    v-if="child?.link"
                    class="appNav hover"
                    :to="child?.external ? null : child?.link"
                    :href="child?.external ? child?.link : null"
                    :target="child?.external ? '_blank' : null"
                    role="menuitem"
                    :aria-current="
                      !child?.external && isCurrentPage(child?.link)
                        ? 'page'
                        : undefined
                    "
                  >
                    <v-list-item-title
                      style="font-size: 14px !important; font-weight: 400"
                      >{{ child.title }}
                      <span v-if="child?.external">External</span>
                      <v-icon v-if="child.icon" small right color="black">{{
                        child.icon
                      }}</v-icon></v-list-item-title
                    >
                  </v-list-item>
                </span>
              </v-list>
            </v-menu>
          </span>
          <span v-else class="d-flex">
            <v-btn
              v-if="menu?.background"
              :to="menu?.external ? null : menu?.link"
              :href="menu?.external ? menu.link : null"
              :target="menu?.external ? '_blank' : null"
              :aria-label="menu.main"
              :aria-current="
                !menu?.external && isCurrentPage(menu?.link)
                  ? 'page'
                  : undefined
              "
              :variant="menu?.variant || 'text'"
              :elevation="menu?.elevation || '0'"
              color="#5865f2"
              size="small"
              class="hidden-sm-and-down navItem rounded-lg"
              :style="`
                font-weight: 900 !important;
                font-size: 16px;
                background: ${menu?.background};
                color: #222 !important;
              `"
              >{{ menu.main }}&nbsp;
              <v-icon v-if="menu.icon" right small>{{ menu.icon }}</v-icon>
              <v-icon v-if="menu.external" right size="x-small" color="#222"
                >mdi-open-in-new</v-icon
              >
            </v-btn>
            <v-btn
              v-else
              :to="menu?.external ? null : menu?.link"
              :href="menu?.external ? menu.link : null"
              :target="menu?.external ? '_blank' : null"
              :aria-label="menu.main"
              :aria-current="
                !menu?.external && isCurrentPage(menu?.link)
                  ? 'page'
                  : undefined
              "
              :variant="menu?.variant || 'text'"
              :elevation="menu?.elevation || '0'"
              color="#5865f2"
              size="default"
              class="hidden-sm-and-down navItem rounded-lg"
              :style="`font-weight: 900 !important; font-size: 16px`"
              >{{ menu.main }}&nbsp;
              <v-icon v-if="menu.icon" right small color="black">{{
                menu.icon
              }}</v-icon>
              <v-icon v-if="menu.external" right size="x-small" color="black"
                >mdi-open-in-new</v-icon
              >
            </v-btn>
          </span>
        </span>
        <!-- <v-btn
          variant="text"
          size="default"
          class="hidden-md-and-down navItem"
          style="font-weight: 900 !important; font-size: 16px"
          href="/wireframe.pdf"
          target="_blank"
          >Debug
          <v-tooltip activator="parent" location="bottom">
            Debug: View i2i Wireframe
          </v-tooltip>
        </v-btn> -->
        <!-- <v-btn
          variant="text"
          size="default"
          class="hidden-md-and-down navItem"
          style="font-weight: 900 !important; font-size: 16px"
          @click="goToSearch"
        >
          <v-tooltip activator="parent" location="bottom"> Search </v-tooltip>
          <v-icon icon="mdi-magnify" size="large"></v-icon>
        </v-btn>

        <v-btn
          v-if="isTranslationEnabled"
          size="default"
          class="hidden-md-and-down navItem"
          style="font-weight: 900 !important; font-size: 16px"
          @click="goToTranslate"
        >
          <v-tooltip activator="parent" location="bottom"> Translate </v-tooltip
          ><v-icon icon="mdi-web" size="large"></v-icon
        ></v-btn> -->

        <!-- <v-btn icon class="hidden-lg-and-up hidden-sm-and-down">
          <v-icon>mdi-dots-vertical</v-icon>
        </v-btn> -->
        <span class="">
          <v-tooltip
            activator="parent"
            location="bottom"
            aria-label="More options"
          >
            More
          </v-tooltip>
          <v-menu>
            <template #activator="{ props }">
              <v-btn
                v-bind="props"
                aria-label="More options menu"
                class="navItem"
              >
                <v-icon>mdi-dots-vertical</v-icon>
              </v-btn>
            </template>

            <v-list role="menu">
              <v-list-item
                exact
                to="/contact"
                role="menuitem"
                :aria-current="isCurrentPage('/contact') ? 'page' : undefined"
              >
                <v-list-item-title style="font-size: 16px; font-weight: 700"
                  ><v-icon size="x-small" icon="mdi-email" left></v-icon
                  >&nbsp;&nbsp;Contact</v-list-item-title
                >
              </v-list-item>
              <v-list-item
                exact
                to="/search"
                role="menuitem"
                :aria-current="isCurrentPage('/search') ? 'page' : undefined"
              >
                <v-list-item-title style="font-size: 16px; font-weight: 700"
                  ><v-icon size="x-small" icon="mdi-magnify" left></v-icon
                  >&nbsp;&nbsp;Search</v-list-item-title
                >
              </v-list-item>
              <v-list-item
                v-if="isTranslationEnabled"
                exact
                style="cursor: pointer"
                to="/translate"
                role="menuitem"
                :aria-current="isCurrentPage('/translate') ? 'page' : undefined"
              >
                <v-list-item-title style="font-size: 16px; font-weight: 700"
                  ><v-icon size="x-small" icon="mdi-web" left></v-icon
                  >&nbsp;&nbsp;Translate</v-list-item-title
                >
              </v-list-item>
            </v-list>
          </v-menu>
        </span>
        <!-- <span
          class="hover hamburger text-center hidden-md-and-up"
          @click="goToSearch"
        >
          <v-icon icon="mdi-magnify" size="large"></v-icon>
          <div style="font-size: 10px; font-weight: 900">SEARCH</div>
        </span> -->
      </span>

      <span v-else class="text center ml-12"><TheLoader></TheLoader></span>
    </v-app-bar>
  </div>
</template>

<script setup>
const { isTranslationEnabled } = useAppConfig();
const isMounted = ref(false);
const nav = useNavToggle();
const route = useRoute();

const isCurrentPage = (link) => {
  if (!link) return false;
  return route.path === link || route.path === link + "/";
};
const toggleNav = () => {
  nav.value = !nav.value;
};

const appConfig = useAppConfig();
const navMenu = JSON.parse(JSON.stringify(appConfig.navMenu));

const isExternalUrl = (url) => {
  return true;
};

const getScrollBehavior = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

const routeToHome = () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: getScrollBehavior(),
  });

  router.push({ path: "/" });
};

onMounted(() => {
  isMounted.value = true;
});

const router = useRouter();

const goToSearch = () => {
  router.push({ path: "/search" });
};

const goToTranslate = () => {
  router.push({ path: "/translate" });
};

const openTranslationModal = () => {
  const toggleState = useTranslateToggle();
  toggleState.value = true;
};
</script>

<style lang="scss" scoped>
.navItem {
  color: #333 !important;
  font-weight: 900;
  min-height: 44px !important;
  min-width: 44px !important;
}

.hamburger {
  min-height: 44px !important;
  min-width: 44px !important;
}
</style>
