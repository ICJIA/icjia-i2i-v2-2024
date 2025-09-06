<template>
  <div class="d-flex">
    <v-navigation-drawer
      v-if="isMounted"
      v-model="drawer"
      temporary
      style="background: #fff"
    >
      <v-list
        id="main-navigation"
        v-model:opened="open"
        density="compact"
        role="navigation"
        aria-label="Main navigation"
        tabindex="-1"
      >
        <div
          v-for="(menu, index) in navMenu"
          :key="`sidebar-accordion-${index}`"
        >
          <div v-if="menu && menu.children">
            <v-list-group :value="menu.children.title">
              <template #activator="{ props }">
                <v-list-item
                  v-bind="props"
                  style="font-weight: 900 !important"
                  role="presentation"
                  >{{ menu.main }}</v-list-item
                >
              </template>

              <div v-for="(child, i) in menu.children" :key="`main-${i}`">
                <v-list-item
                  v-if="child.section"
                  style="margin-top: 0px; font-weight: 900; color: #555"
                  role="presentation"
                >
                  {{ child.section }}
                </v-list-item>
                <div
                  v-if="child.divider"
                  style="margin-top: 0px; font-weight: 900; color: #555"
                >
                  <v-divider></v-divider>
                </div>
                <v-list-item
                  v-if="child.title"
                  exact
                  style="margin-top: 0px; font-weight: 700; color: #555"
                  :to="child.link"
                >
                  <span style="font-size: 16px"
                    >&nbsp;&nbsp;{{ child.title }}</span
                  >
                </v-list-item>
              </div>
            </v-list-group>
          </div>
          <div v-else>
            <v-list-item
              style="font-weight: 900 !important"
              :to="menu.link"
              class="hover"
              v-if="!menu.external"
              >{{ menu.main }}</v-list-item
            >
            <v-list-item
              style="font-weight: 900 !important"
              :href="menu.link"
              target="_blank"
              class="hover"
              v-if="menu.external"
              >{{ menu.main }}&nbsp;<v-icon size="x-small"
                >mdi-open-in-new</v-icon
              ></v-list-item
            >
          </div>
        </div>
        <!-- <v-list-item exact to="/contact" style="font-weight: 900 !important">
          Contact</v-list-item
        > -->
        <v-divider
          class="my-3"
          role="separator"
          aria-orientation="horizontal"
        ></v-divider>

        <v-list-item exact to="/contact">
          <v-icon left icon="mdi-email" size="x-small"></v-icon
          >&nbsp;&nbsp;&nbsp;Contact</v-list-item
        >

        <v-list-item exact to="/search">
          <v-icon left icon="mdi-magnify" size="x-small"></v-icon
          >&nbsp;&nbsp;&nbsp;Search</v-list-item
        >
        <v-list-item
          v-if="isTranslationEnabled"
          class="sidebar-item"
          @click.prevent="translationToggle"
        >
          <v-icon left icon="mdi-web" size="x-small"></v-icon
          >&nbsp;&nbsp;&nbsp;Translate</v-list-item
        >
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script setup>
const { isTranslationEnabled } = useAppConfig();
const appConfig = useAppConfig();
const navMenu = JSON.parse(JSON.stringify(appConfig.sidebarMenu));
const isMounted = ref(false);
const drawer = ref(false);
const open = ref([]);
const altState = useNavToggle();
watch(drawer, (val) => {
  altState.value = drawer.value;
});
watchEffect(() => {
  drawer.value = altState.value;
});
const click = () => {
  console.log("click sidebar");
  altState.value = false;
};

onMounted(() => {
  isMounted.value = true;
});

const router = useRouter();
const routeTo = (url) => {
  altState.value = false;

  router.push({ path: url });
};

const translationToggle = () => {
  const translationState = useTranslateToggle();
  translationState.value = !translationState.value;
};
</script>

<style lang="scss" scoped>
.sidebar-item {
  font-weight: 700;
  font-family: "Roboto", sans-serif;
}
</style>
