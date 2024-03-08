export default defineAppConfig({
  title: "Illinois Domestic Violence Fatality Review",
  description: "Illinois Domestic Violence Fatality Review",
  api: "https://i2i.icjia-api.cloud",
  root: "i2i.illinois.gov",
  isTranslationEnabled: true,
  underConstruction: false,
  // strapiMaps: {
  //   cohorts: {
  //     "1st Cohort": {
  //       heading: "1st Cohort",
  //       slug: "1st-cohort",
  //     },
  //   },
  // },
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
      main: "Inaugural Cohort",
      link: "/cohorts",
      nudgeLeft: "78px",
      scrollToID: "cohorts",
    },
    {
      main: "Resources",
      link: "/resources",
      nudgeLeft: "78px",
      scrollToID: "resources",
    },
    {
      main: "Meet the Team",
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
    {
      main: "Newsletter",
      external: true,
      link: "https://lp.constantcontactpages.com/su/XY9X6Rb",
    },
  ],
  sidebarMenu: [
    {
      main: "Overview",
      link: "/program-overview",
      nudgeLeft: "78px",
      scrollToID: "program-overview",
    },

    // {
    //   main: "Inaugural  cohort",
    //   link: "/cohorts",
    //   nudgeLeft: "78px",
    //   scrollToID: "i2i-cohort",
    // },
    // {
    //   main: "Resources",
    //   link: "/resources",
    //   nudgeLeft: "78px",
    //   scrollToID: "resources",
    // },
    {
      main: "Resources",
      link: "/resources",
      children: [
        // {
        //   "section": "Illinois Statistical Analysis Center (SAC)"
        // },
        {
          title: "Announcements",
          link: "/announcements",
        },

        {
          title: "Training",
          link: "/training-and-technical-assistance",
        },
        {
          title: "Meet the Team",
          link: "/biographies",
        },
        {
          title: "Grant Opportunities",
          link: "/grant-opportunities",
        },

        // {
        //   divider: true,
        // },
        {
          title: "Inaugural  cohort",
          link: "/cohorts",
        },
        {
          title: "I2I Graduation",
          link: "/graduations/2023-i2i-graduation",
        },
      ],
    },
    {
      main: "Newsletter",
      external: true,
      link: "https://lp.constantcontactpages.com/su/XY9X6Rb",
    },
  ],
  navMenu: [
    {
      main: "Overview",
      link: "/program-overview",
      nudgeLeft: "78px",
      scrollToID: "program-overview",
    },

    // {
    //   main: "Inaugural  cohort",
    //   link: "/cohorts",
    //   nudgeLeft: "78px",
    //   scrollToID: "i2i-cohort",
    // },
    // {
    //   main: "Resources",
    //   link: "/resources",
    //   nudgeLeft: "78px",
    //   scrollToID: "resources",
    // },
    {
      main: "Resources",
      link: "/resources",
      children: [
        // {
        //   "section": "Illinois Statistical Analysis Center (SAC)"
        // },
        {
          title: "Special Announcements",
          link: "/announcements",
        },

        {
          title: "Training & Technical Assistance ",
          link: "/training-and-technical-assistance",
        },
        {
          title: "Meet the Team",
          link: "/biographies",
        },
        {
          title: "Grant Opportunities",
          link: "/grant-opportunities",
        },

        {
          divider: true,
        },
        {
          title: "2023 Inaugural  cohort",
          link: "/cohorts",
        },
        {
          title: "2023 I2I Graduation",
          link: "/graduations/2023-i2i-graduation",
        },
      ],
    },
    {
      main: "Newsletter",
      external: true,
      variant: "tonal",
      elevation: 1,
      link: "https://lp.constantcontactpages.com/su/XY9X6Rb",
      background: "#FEA30C",
      color: "#fff",
    },
  ],
});
