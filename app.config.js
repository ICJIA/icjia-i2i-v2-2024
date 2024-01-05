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
      nudgeLeft: "78px",
      scrollToID: "app-top",
    },
    {
      main: "Program Overview",
      link: "/program-overview",
      nudgeLeft: "78px",
      scrollToID: "program-overview",
    },
    // {
    //   main: "Program Approach",
    //   link: "/program-approach",
    //   nudgeLeft: "78px",
    //   scrollToID: "program-approach",
    // },
    {
      main: "Organizations",
      link: "/program-organizations",
      nudgeLeft: "78px",
      scrollToID: "program-organizations",
    },
    {
      main: "Resources",
      link: "/resources",
      nudgeLeft: "78px",
      scrollToID: "resources",
    },
    {
      main: "Meet the Coaches",
      link: "/biographies",
    },
    {
      main: "Special Announcements",
      link: "/announcements",
    },
    // {
    //   main: "Cohort Spotlights",
    //   link: "/spotlights",
    // },
    {
      main: "Contact",
      link: "/contact",
    },
  ],

  navMenu: [
    // {
    //   main: "Home",
    //   link: "/",
    //   nudgeLeft: "78px",
    //   scrollToID: "app-top",
    // },
    {
      main: "Overview",
      link: "/program-overview",
      nudgeLeft: "78px",
      scrollToID: "program-overview",
    },
    // {
    //   main: "Approach",
    //   link: "/program-approach",
    //   nudgeLeft: "78px",
    //   scrollToID: "program-approach",
    // },

    {
      main: "Organizations",
      link: "/program-organizations",
      nudgeLeft: "78px",
      scrollToID: "program-organizations",
    },
    {
      main: "Resources",
      link: "/resources",
      nudgeLeft: "78px",
      scrollToID: "resources",
    },
    // {
    //   main: "Meet the Team",
    //   link: "/biographies",
    //   nudgeLeft: "78px",
    // },
  ],
});
