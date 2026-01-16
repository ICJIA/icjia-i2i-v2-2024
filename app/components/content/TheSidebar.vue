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
        <nav id="sidebar-navigation" aria-label="Main navigation" tabindex="-1">
          <ul class="sidebar-nav">
            <!-- Menu items -->
            <li
              v-for="(menu, index) in navMenu"
              :key="`sidebar-accordion-${index}`"
              class="sidebar-nav-item"
            >
              <!-- Menu with children (accordion) -->
              <div v-if="menu && menu.children">
                <button
                  class="sidebar-accordion-trigger"
                  :aria-expanded="openAccordions.includes(index)"
                  @click="toggleAccordion(index)"
                >
                  {{ menu.main }}
                  <span class="accordion-icon" aria-hidden="true">
                    {{ openAccordions.includes(index) ? "▼" : "▶" }}
                  </span>
                </button>

                <Transition name="expand">
                  <ul
                    v-if="openAccordions.includes(index)"
                    class="sidebar-submenu"
                  >
                    <li
                      v-for="(child, i) in menu.children"
                      :key="`main-${i}`"
                      class="sidebar-submenu-item"
                    >
                      <div v-if="child.section" class="sidebar-section-header">
                        {{ child.section }}
                      </div>
                      <hr
                        v-if="child.divider"
                        class="sidebar-divider"
                        role="separator"
                      />
                      <NuxtLink
                        v-if="child.title"
                        :to="child.link"
                        class="sidebar-link sidebar-sublink"
                        @click="closeDrawer"
                      >
                        &nbsp;&nbsp;{{ child.title }}
                      </NuxtLink>
                    </li>
                  </ul>
                </Transition>
              </div>

              <!-- Simple menu item -->
              <div v-else>
                <NuxtLink
                  v-if="!menu.external"
                  :to="menu.link"
                  class="sidebar-link"
                  @click="closeDrawer"
                >
                  {{ menu.main }}
                </NuxtLink>
                <a
                  v-else
                  :href="menu.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sidebar-link"
                >
                  {{ menu.main }}&nbsp;
                  <span
                    class="mdi mdi-open-in-new"
                    style="font-size: 12px"
                  ></span>
                </a>
              </div>
            </li>

            <!-- Divider -->
            <li role="separator">
              <hr class="sidebar-divider sidebar-divider-main" />
            </li>

            <!-- Contact -->
            <li class="sidebar-nav-item">
              <NuxtLink to="/contact" class="sidebar-link" @click="closeDrawer">
                <span class="mdi mdi-email" style="font-size: 12px"></span>
                &nbsp;&nbsp;&nbsp;Contact
              </NuxtLink>
            </li>

            <!-- Search -->
            <li class="sidebar-nav-item">
              <NuxtLink to="/search" class="sidebar-link" @click="closeDrawer">
                <span class="mdi mdi-magnify" style="font-size: 12px"></span>
                &nbsp;&nbsp;&nbsp;Search
              </NuxtLink>
            </li>

            <!-- Translate -->
            <li v-if="isTranslationEnabled" class="sidebar-nav-item">
              <button
                class="sidebar-link sidebar-button"
                @click="handleTranslateClick"
              >
                <span class="mdi mdi-web" style="font-size: 12px"></span>
                &nbsp;&nbsp;&nbsp;Translate
              </button>
            </li>
          </ul>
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
const drawer = ref(false);
const openAccordions = ref([]);
const altState = useNavToggle();

// Sync drawer state with global nav toggle
watch(drawer, (val) => {
  altState.value = drawer.value;
});

watchEffect(() => {
  drawer.value = altState.value;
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

/* Navigation list */
.sidebar-nav {
  list-style: none;
  padding: 8px 0;
  margin: 0;
}

.sidebar-nav-item {
  list-style: none;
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
  transition: background-color 0.2s;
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

/* Submenu */
.sidebar-submenu {
  list-style: none;
  padding: 0;
  margin: 0;
  background-color: rgba(0, 0, 0, 0.02);
}

.sidebar-submenu-item {
  list-style: none;
}

.sidebar-sublink {
  font-weight: 700;
  color: #555;
  font-size: 16px;
  padding-left: 32px;
}

.sidebar-section-header {
  padding: 8px 16px;
  margin-top: 0;
  font-weight: 900;
  color: #555;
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

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}

.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s;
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
