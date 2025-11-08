/* eslint-disable @typescript-eslint/no-var-requires */
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const axios = require("axios");
const moment = require("moment");
const jsonfile = require("jsonfile");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
// const yaml = require("yaml");
// const contentDir = path.join(__dirname, "../content");
const SITE_URL = process.env.NUXT_PUBLIC_BASE_URL;
// const API = process.env.NUXT_PUBLIC_API_BASE_URL;

const manualPages = [
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Graduations",
      slug: "graduations",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "I2I Graduations",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta: "graduations cohorts inaugural ",
      path: "/graduations",
      url: `${SITE_URL}/graduations`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Program Overview and History",
      slug: "program-overview",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "Program Overview and History",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta: "overview history approach parlor ",
      path: "/program-overview",
      url: `${SITE_URL}/program-overview`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Search I2I",
      slug: "search",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "Search I2I",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta: "search seo google bing ",
      path: "/search",
      url: `${SITE_URL}/search`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Translate",
      slug: "translate",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "Translate I2I",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta: "translate google ",
      path: "/translate",
      url: `${SITE_URL}/translate`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Contact",
      slug: "contact",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "Contact I2I",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta:
        "contact email seo social facebook twitter instagram linkedin ",
      path: "/contact",
      url: `${SITE_URL}/contact`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Meet the Team",
      slug: "biographies",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "Meet the Team",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta: "meet coaches team bios team capacity building ",
      path: "/biographies",
      url: `${SITE_URL}/biographies`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Special Announcements",
      slug: "announcements",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "I2I News & Announcements",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta: "news posts blog ",
      path: "/announcements",
      url: `${SITE_URL}/announcements`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Resources",
      slug: "resources",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary: "I2I Resources",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta:
        "resources overview approach graduations spotlights cohorts training ",
      path: "/resources",
      url: `${SITE_URL}/resources`,
    },
  },
  {
    id: uuidv4(),
    attributes: {
      id: uuidv4(),
      postDate: moment().format(),
      title: "Cohorts",
      slug: "cohorts",
      dateOverride: "",
      hideFromSearch: false,
      hideFromSitemap: false,
      showTableOfContents: false,
      summary:
        "Participating organizations will receive training (i.e., webinars, workshops, in-person workshops, in-person consultation, etc.) on various topics to strengthen their topics to strengthen their organization's infrastructure.",
      body: "",
      createdAt: moment().format(),
      updatedAt: moment().format(),
      publishedAt: moment().format(),
      searchMeta: "cohorts graduations spotlights logo training ",
      path: "/cohorts",
      url: `${SITE_URL}/cohorts`,
    },
  },
];

const pages = [...manualPages];

const routes = pages.map((item) => {
  return `/${item.attributes.slug}`;
});

jsonfile.writeFileSync(
  `app/assets/json/routesManual.json`,
  routes,
  function (err) {
    if (err) {
      console.error(err);
    }
    // eslint-disable-next-line prettier/prettier
  }
);

console.log("Manual routes: ", routes);

jsonfile.writeFileSync(`app/assets/json/manual.json`, pages, function (err) {
  if (err) {
    console.error(err);
  }
});

console.log("manual.json created in /public/");
