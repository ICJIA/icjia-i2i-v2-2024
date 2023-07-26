export default defineAppConfig({
  title: "Illinois Domestic Violence Fatality Review",
  description: "Illinois Domestic Violence Fatality Review",
  api: "https://i2i.icjia-api.cloud",
  root: "i2i.illinois.gov",
  isTranslationEnabled: true,
  footerMenu: [
    {
      main: "Home",
      link: "/",
    },
    {
      main: "About",
      link: "/about",
    },

    {
      main: "Contact",
      link: "/contact",
    },
    {
      main: "Privacy",
      link: "/privacy",
    },

    {
      main: "Search",
      link: "/search",
    },
  ],

  navMenu: [
    {
      main: "Home",
      link: "/",
      nudgeLeft: "78px",
    },
    {
      main: "About",
      link: "/about",
    },

    {
      main: "Contact",
      link: "/contact",
    },
  ],
});
