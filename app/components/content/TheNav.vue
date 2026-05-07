<template>
  <div>
    <header
      id="main-navigation"
      class="fixed top-0 left-0 right-0 z-50 w-full bg-white px-5 flex items-center"
      style="height: 90px; box-shadow: 0 3px 4px rgba(0,0,0,0.1);"
      tabindex="-1"
    >
      <!-- Mobile hamburger (open) -->
      <button
        v-if="!nav"
        type="button"
        class="hover hamburger flex flex-col items-center justify-center text-center lg:hidden"
        style="height: 50px; min-width: 60px;"
        aria-label="Open Menu"
        @click="toggleNav"
      >
        <UIcon name="i-mdi-menu" class="w-6 h-6" />
        <div style="font-size: 10px; font-weight: 900;">MENU</div>
      </button>
      <!-- Mobile hamburger (close) -->
      <button
        v-else
        type="button"
        class="hover hamburger flex flex-col items-center justify-center text-center lg:hidden"
        style="height: 50px; min-width: 60px;"
        aria-label="Close Menu"
        @click="toggleNav"
      >
        <UIcon name="i-mdi-window-close" class="w-6 h-6" />
        <div style="font-size: 10px; font-weight: 900;">CLOSE</div>
      </button>

      <!-- Spacer (mobile only — pushes logo right of hamburger) -->
      <div class="flex-1 lg:hidden"></div>

      <!-- Logo + title -->
      <NuxtLink
        to="/"
        class="flex items-center no-underline"
        style="color: inherit; height: 55px; min-width: 44px;"
        :aria-current="isCurrentPage('/') ? 'page' : undefined"
      >
        <img
          alt="i2i Logo"
          class="hover mx-4"
          src="/i2iSmallFB.png"
          width="55"
          height="55"
        />
        <div class="hover hidden lg:block">
          <span
            class="agency app-title"
            style="font-weight: 900 !important; font-size: 22px; letter-spacing: 0.004em;"
          >INSTITUTE 2 INNOVATE</span>
        </div>
      </NuxtLink>

      <!-- Spacer (desktop pushes nav items to right) -->
      <div class="flex-1"></div>

      <ClientOnly>
        <!-- Desktop nav items -->
        <span
          v-for="(menu, index) in navMenu"
          :key="`main-${index}`"
          style="display: inline-block;"
        >
          <!-- Has children: dropdown -->
          <UDropdownMenu
            v-if="menu && menu?.children"
            :items="buildMenuItems(menu.children)"
            :ui="{ content: 'min-w-48' }"
          >
            <button
              type="button"
              class="hidden lg:inline-flex items-center gap-1 navItem px-3 py-2"
            >
              {{ menu.main }}
              <UIcon name="i-mdi-menu-down" class="w-4 h-4" />
            </button>
          </UDropdownMenu>

          <!-- Single link, external -->
          <a
            v-else-if="menu?.external"
            :href="menu.link"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="menu.main"
            class="hidden lg:inline-flex items-center gap-1 navItem rounded-lg px-3 py-2"
            :style="menu?.background ? `background: ${menu.background}; color: #222 !important; font-weight: 900 !important; font-size: 16px;` : 'font-weight: 900 !important; font-size: 16px;'"
          >
            {{ menu.main }}
            <UIcon v-if="menu.icon" :name="'i-' + (menu.icon?.startsWith?.('mdi-') ? menu.icon : 'mdi-' + menu.icon)" class="w-4 h-4" />
            <UIcon name="i-mdi-open-in-new" class="w-3 h-3" />
          </a>

          <!-- Single link, internal -->
          <NuxtLink
            v-else
            :to="menu.link"
            :aria-label="menu.main"
            :aria-current="isCurrentPage(menu?.link) ? 'page' : undefined"
            class="hidden lg:inline-flex items-center gap-1 navItem rounded-lg px-3 py-2"
            :style="menu?.background ? `background: ${menu.background}; color: #222 !important; font-weight: 900 !important; font-size: 16px;` : 'font-weight: 900 !important; font-size: 16px;'"
          >
            {{ menu.main }}
            <UIcon v-if="menu.icon" :name="'i-' + (menu.icon?.startsWith?.('mdi-') ? menu.icon : 'mdi-' + menu.icon)" class="w-4 h-4" />
          </NuxtLink>
        </span>

        <!-- "More options" kebab dropdown -->
        <UTooltip text="More">
          <UDropdownMenu :items="moreMenuItems" :ui="{ content: 'min-w-40' }">
            <button
              type="button"
              aria-label="More options menu"
              class="navItem inline-flex items-center justify-center w-11 h-11"
            >
              <UIcon name="i-mdi-dots-vertical" class="w-5 h-5" />
            </button>
          </UDropdownMenu>
        </UTooltip>
      </ClientOnly>
    </header>
  </div>
</template>

<script setup>
const { isTranslationEnabled } = useAppConfig();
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

const buildMenuItems = (children) => {
  // Convert the original child shape (section, divider, link, title, external, icon)
  // to the Nuxt UI 4 UDropdownMenu items 2D array shape.
  // Each section becomes a label + items group. Dividers split groups.
  const groups = [[]];
  for (const child of children) {
    if (child.divider) {
      groups.push([]);
      continue;
    }
    if (child.section) {
      groups[groups.length - 1].push({
        type: "label",
        label: child.section,
      });
      continue;
    }
    if (child.link) {
      const item = {
        label: child.title,
        to: child.link,
      };
      if (child.external) {
        item.target = "_blank";
        item.icon = "i-mdi-open-in-new";
      } else if (child.icon) {
        item.icon = child.icon.startsWith("mdi-")
          ? `i-${child.icon}`
          : `i-mdi-${child.icon}`;
      }
      groups[groups.length - 1].push(item);
    }
  }
  // Filter out empty groups (e.g., if file ended with a divider)
  return groups.filter((g) => g.length > 0);
};

const moreMenuItems = computed(() => {
  const items = [
    { label: "Contact", icon: "i-mdi-email", to: "/contact" },
    { label: "Search", icon: "i-mdi-magnify", to: "/search" },
  ];
  if (isTranslationEnabled) {
    items.push({ label: "Translate", icon: "i-mdi-web", to: "/translate" });
  }
  return items;
});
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
