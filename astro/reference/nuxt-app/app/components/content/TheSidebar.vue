<template>
  <div>
    <!-- Backdrop overlay -->
    <Transition name="fade">
      <div
        v-if="drawer && isMounted"
        class="sidebar-backdrop"
        @click="closeDrawer"
        aria-hidden="true"
      ></div>
    </Transition>

    <!-- Sidebar drawer -->
    <Transition name="slide">
      <aside
        v-if="drawer && isMounted"
        class="sidebar-drawer"
        role="dialog"
        aria-label="Main navigation"
        aria-modal="true"
      >
        <nav
          id="sidebar-navigation"
          aria-label="Main navigation"
          role="navigation"
          tabindex="0"
        >
          <div class="sidebar-nav" role="menu">
            <!-- Menu items -->
            <div
              v-for="(menu, index) in navMenu"
              :key="`sidebar-accordion-${index}`"
              class="sidebar-nav-item"
              role="none"
            >
              <!-- Menu with children (accordion) -->
              <div v-if="menu && menu.children">
                <button
                  class="sidebar-accordion-trigger"
                  :aria-expanded="openAccordions.includes(index)"
                  :aria-controls="`sidebar-submenu-${index}`"
                  :id="`sidebar-trigger-${index}`"
                  role="menuitem"
                  type="button"
                  @click="toggleAccordion(index)"
                  @keydown.enter="toggleAccordion(index)"
                  @keydown.space.prevent="toggleAccordion(index)"
                  @keydown.arrow-down.prevent="
                    handleKeyDown($event, index, false)
                  "
                  @keydown.arrow-up.prevent="
                    handleKeyDown($event, index, false)
                  "
                  @keydown.home.prevent="handleKeyDown($event, index, false)"
                  @keydown.end.prevent="handleKeyDown($event, index, false)"
                  @keydown.escape="closeDrawer"
                >
                  <span class="sidebar-link-text">{{ menu.main }}</span>
                  <span class="accordion-icon" aria-hidden="true">
                    {{ openAccordions.includes(index) ? "▼" : "▶" }}
                  </span>
                </button>

                <Transition name="expand">
                  <div
                    v-if="openAccordions.includes(index)"
                    :id="`sidebar-submenu-${index}`"
                    class="sidebar-submenu"
                    role="menu"
                    :aria-labelledby="`sidebar-trigger-${index}`"
                  >
                    <div
                      v-for="(child, i) in menu.children"
                      :key="`main-${i}`"
                      class="sidebar-submenu-item"
                      role="none"
                    >
                      <div
                        v-if="child.section"
                        class="sidebar-section-header"
                        role="heading"
                        aria-level="3"
                      >
                        {{ child.section }}
                      </div>
                      <hr
                        v-if="child.divider"
                        class="sidebar-divider"
                        role="separator"
                        aria-orientation="horizontal"
                      />
                      <NuxtLink
                        v-if="child.title"
                        :to="child.link"
                        class="sidebar-link sidebar-sublink"
                        role="menuitem"
                        :aria-current="
                          isCurrentPage(child.link) ? 'page' : undefined
                        "
                        @click="closeDrawer"
                        @keydown.arrow-down.prevent="
                          handleKeyDown($event, index, true)
                        "
                        @keydown.arrow-up.prevent="
                          handleKeyDown($event, index, true)
                        "
                        @keydown.home.prevent="
                          handleKeyDown($event, index, true)
                        "
                        @keydown.end.prevent="
                          handleKeyDown($event, index, true)
                        "
                        @keydown.escape.prevent="
                          handleKeyDown($event, index, true)
                        "
                      >
                        <span class="sidebar-link-text">{{ child.title }}</span>
                      </NuxtLink>
                    </div>
                  </div>
                </Transition>
              </div>

              <!-- Simple menu item -->
              <div v-else role="none">
                <NuxtLink
                  v-if="!menu.external"
                  :to="menu.link"
                  class="sidebar-link"
                  role="menuitem"
                  :aria-current="isCurrentPage(menu.link) ? 'page' : undefined"
                  @click="closeDrawer"
                  @keydown.arrow-down.prevent="handleKeyDown($event, -1, false)"
                  @keydown.arrow-up.prevent="handleKeyDown($event, -1, false)"
                  @keydown.home.prevent="handleKeyDown($event, -1, false)"
                  @keydown.end.prevent="handleKeyDown($event, -1, false)"
                  @keydown.escape="closeDrawer"
                >
                  <span class="sidebar-link-text">{{ menu.main }}</span>
                </NuxtLink>
                <a
                  v-else
                  :href="menu.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sidebar-link"
                  role="menuitem"
                  :aria-label="`${menu.main} (opens in new window)`"
                  @keydown.arrow-down.prevent="handleKeyDown($event, -1, false)"
                  @keydown.arrow-up.prevent="handleKeyDown($event, -1, false)"
                  @keydown.home.prevent="handleKeyDown($event, -1, false)"
                  @keydown.end.prevent="handleKeyDown($event, -1, false)"
                  @keydown.escape="closeDrawer"
                >
                  <span class="sidebar-link-text">{{ menu.main }}</span>
                  <span
                    class="mdi mdi-open-in-new"
                    style="font-size: 12px"
                    aria-hidden="true"
                  ></span>
                </a>
              </div>
            </div>

            <!-- Divider -->
            <div role="separator" class="sidebar-divider-wrapper">
              <hr
                class="sidebar-divider sidebar-divider-main"
                aria-orientation="horizontal"
              />
            </div>

            <!-- Contact -->
            <div class="sidebar-nav-item" role="none">
              <NuxtLink
                to="/contact"
                class="sidebar-link"
                role="menuitem"
                aria-label="Contact us"
                :aria-current="isCurrentPage('/contact') ? 'page' : undefined"
                @click="closeDrawer"
                @keydown.arrow-down.prevent="handleKeyDown($event, -1, false)"
                @keydown.arrow-up.prevent="handleKeyDown($event, -1, false)"
                @keydown.home.prevent="handleKeyDown($event, -1, false)"
                @keydown.end.prevent="handleKeyDown($event, -1, false)"
                @keydown.escape="closeDrawer"
              >
                <span
                  class="mdi mdi-email"
                  style="font-size: 12px"
                  aria-hidden="true"
                ></span>
                <span class="sidebar-link-text">&nbsp;&nbsp;&nbsp;Contact</span>
              </NuxtLink>
            </div>

            <!-- Search -->
            <div class="sidebar-nav-item" role="none">
              <NuxtLink
                to="/search"
                class="sidebar-link"
                role="menuitem"
                aria-label="Search the site"
                :aria-current="isCurrentPage('/search') ? 'page' : undefined"
                @click="closeDrawer"
                @keydown.arrow-down.prevent="handleKeyDown($event, -1, false)"
                @keydown.arrow-up.prevent="handleKeyDown($event, -1, false)"
                @keydown.home.prevent="handleKeyDown($event, -1, false)"
                @keydown.end.prevent="handleKeyDown($event, -1, false)"
                @keydown.escape="closeDrawer"
              >
                <span
                  class="mdi mdi-magnify"
                  style="font-size: 12px"
                  aria-hidden="true"
                ></span>
                <span class="sidebar-link-text">&nbsp;&nbsp;&nbsp;Search</span>
              </NuxtLink>
            </div>

            <!-- Translate -->
            <div
              v-if="isTranslationEnabled"
              class="sidebar-nav-item"
              role="none"
            >
              <button
                class="sidebar-link sidebar-button"
                role="menuitem"
                type="button"
                aria-label="Open translation options"
                @click="handleTranslateClick"
                @keydown.arrow-down.prevent="handleKeyDown($event, -1, false)"
                @keydown.arrow-up.prevent="handleKeyDown($event, -1, false)"
                @keydown.home.prevent="handleKeyDown($event, -1, false)"
                @keydown.end.prevent="handleKeyDown($event, -1, false)"
                @keydown.escape="closeDrawer"
              >
                <span
                  class="mdi mdi-web"
                  style="font-size: 12px"
                  aria-hidden="true"
                ></span>
                <span class="sidebar-link-text"
                  >&nbsp;&nbsp;&nbsp;Translate</span
                >
              </button>
            </div>
          </div>
        </nav>
      </aside>
    </Transition>
  </div>
</template>

<script setup>
const { isTranslationEnabled } = useAppConfig();
const appConfig = useAppConfig();
const navMenu = JSON.parse(JSON.stringify(appConfig.sidebarMenu));
const isMounted = ref(false);
const route = useRoute();

const isCurrentPage = (link) => {
  if (!link) return false;
  return route.path === link || route.path === link + "/";
};
const drawer = ref(false);
const openAccordions = ref([]);
const altState = useNavToggle();

// Sync drawer state with global nav toggle
watch(drawer, (val) => {
  altState.value = drawer.value;
});

watchEffect(() => {
  drawer.value = altState.value;
  // Focus management for accessibility
  if (drawer.value && isMounted.value) {
    nextTick(() => {
      const nav = document.getElementById("sidebar-navigation");
      if (nav) {
        // Focus the first menu item when sidebar opens
        const firstMenuItem = nav.querySelector(
          ".sidebar-link, .sidebar-accordion-trigger, .sidebar-button",
        );
        if (firstMenuItem) {
          firstMenuItem.focus();
        } else {
          nav.focus();
        }
      }
    });
  }
});

onMounted(() => {
  isMounted.value = true;
});

const closeDrawer = () => {
  altState.value = false;
  drawer.value = false;
};

const toggleAccordion = (index) => {
  const idx = openAccordions.value.indexOf(index);
  if (idx > -1) {
    openAccordions.value.splice(idx, 1);
  } else {
    openAccordions.value.push(index);
  }
  // Focus management for accessibility - focus first item when opening
  nextTick(() => {
    const submenu = document.getElementById(`sidebar-submenu-${index}`);
    if (submenu && openAccordions.value.includes(index)) {
      const firstLink = submenu.querySelector(".sidebar-link");
      if (firstLink) {
        firstLink.focus();
      }
    }
  });
};

// Keyboard navigation handler for menu items
const handleKeyDown = (event, index, isSubmenu = false) => {
  let menuItems;

  if (isSubmenu && index >= 0) {
    // Get items within the specific submenu
    const submenu = document.getElementById(`sidebar-submenu-${index}`);
    menuItems = submenu
      ? Array.from(submenu.querySelectorAll(".sidebar-link"))
      : [];
  } else {
    // Get all top-level menu items (links and buttons)
    const nav = document.getElementById("sidebar-navigation");
    if (nav) {
      const allItems = Array.from(
        nav.querySelectorAll(
          ".sidebar-link, .sidebar-accordion-trigger, .sidebar-button",
        ),
      );
      // Filter out submenu items
      menuItems = allItems.filter((item) => {
        return !item.closest(".sidebar-submenu");
      });
    } else {
      menuItems = [];
    }
  }

  const currentIndex = menuItems.indexOf(event.target);

  switch (event.key) {
    case "ArrowDown":
      event.preventDefault();
      if (currentIndex < menuItems.length - 1) {
        menuItems[currentIndex + 1].focus();
      }
      break;
    case "ArrowUp":
      event.preventDefault();
      if (currentIndex > 0) {
        menuItems[currentIndex - 1].focus();
      }
      break;
    case "Home":
      event.preventDefault();
      if (menuItems.length > 0) {
        menuItems[0].focus();
      }
      break;
    case "End":
      event.preventDefault();
      if (menuItems.length > 0) {
        menuItems[menuItems.length - 1].focus();
      }
      break;
    case "Escape":
      if (isSubmenu && index >= 0) {
        const trigger = document.getElementById(`sidebar-trigger-${index}`);
        if (trigger) {
          trigger.focus();
          if (openAccordions.value.includes(index)) {
            toggleAccordion(index);
          }
        }
      } else {
        closeDrawer();
      }
      break;
  }
};

const handleTranslateClick = () => {
  const translationState = useTranslateToggle();
  translationState.value = !translationState.value;
  closeDrawer();
};
</script>

<style lang="scss" scoped>
/* Backdrop overlay */
.sidebar-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* Sidebar drawer */
.sidebar-drawer {
  position: fixed;
  top: 0;
  left: 0;
  width: 256px;
  height: 100%;
  background: #fff;
  box-shadow:
    0 8px 10px -5px rgba(0, 0, 0, 0.2),
    0 16px 24px 2px rgba(0, 0, 0, 0.14),
    0 6px 30px 5px rgba(0, 0, 0, 0.12);
  overflow-y: auto;
  z-index: 1000;
}

/* Navigation menu - using divs instead of ul/li for accessibility */
.sidebar-nav {
  display: flex;
  flex-direction: column;
  padding: 8px 0;
  margin: 0;
}

.sidebar-nav-item {
  display: block;
  width: 100%;
}

/* Links and buttons */
.sidebar-link,
.sidebar-accordion-trigger {
  display: block;
  width: 100%;
  padding: 8px 16px;
  text-align: left;
  text-decoration: none;
  color: rgba(0, 0, 0, 0.87);
  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 900;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: 0;
}

.sidebar-link:hover,
.sidebar-accordion-trigger:hover,
.sidebar-button:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

.sidebar-link:focus,
.sidebar-accordion-trigger:focus,
.sidebar-button:focus {
  outline: 2px solid #1976d2;
  outline-offset: -2px;
}

.sidebar-button {
  font-weight: 700;
}

/* Accordion */
.sidebar-accordion-trigger {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.accordion-icon {
  font-size: 12px;
  margin-left: 8px;
}

/* Submenu - using divs instead of ul/li */
.sidebar-submenu {
  display: flex;
  flex-direction: column;
  padding: 0;
  margin: 0;
  background-color: rgba(0, 0, 0, 0.02);
}

.sidebar-submenu-item {
  display: block;
  width: 100%;
}

.sidebar-link-text {
  display: inline-block;
}

.sidebar-divider-wrapper {
  display: block;
  width: 100%;
}

.sidebar-sublink {
  font-weight: 700;
  color: #000;
  font-size: 16px;
  padding-left: 32px;
}

.sidebar-section-header {
  padding: 8px 16px;
  margin-top: 0;
  font-weight: 900;
  color: #000;
  font-size: 14px;
}

/* Divider */
.sidebar-divider {
  border: none;
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  margin: 0;
}

.sidebar-divider-main {
  margin: 12px 0;
}

/* Transitions - respect prefers-reduced-motion */
@media (prefers-reduced-motion: no-preference) {
  .sidebar-link,
  .sidebar-accordion-trigger {
    transition: background-color 0.2s;
  }

  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s;
  }

  .slide-enter-active,
  .slide-leave-active {
    transition: transform 0.3s;
  }

  .expand-enter-active,
  .expand-leave-active {
    transition: all 0.3s;
    overflow: hidden;
  }
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}

.expand-enter-active,
.expand-leave-active {
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to,
.expand-leave-from {
  max-height: 500px;
  opacity: 1;
}
</style>
