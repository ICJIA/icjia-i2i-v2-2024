/* eslint-disable @typescript-eslint/no-var-requires */
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const axios = require("axios");
const moment = require("moment");
const jsonfile = require("jsonfile");
const _ = require("lodash");
const yaml = require("yaml");
const contentDir = path.join(__dirname, "../content");
const SITE_URL = process.env.NUXT_PUBLIC_BASE_URL;
const API = process.env.NUXT_PUBLIC_API_BASE_URL;

const query = `query {
  biographies {
    data {
      id
      attributes {
        firstName
        lastName
        email
        body: bio
        position: title
        title: fullName
        summary: bio
        affiliation
        fullName
        slug
        sortField
        sortModifier
        suffix
        searchMeta
        updatedAt
        publishedAt
        headshot {
          data {
            id
            attributes {
              name
              caption
              formats
            }
          }
        }
      }
    }
  }
}`;

function formatMarkdown(content) {
  const { body } = content;
  delete content.body;
  return `---\n${yaml.stringify(content)}---\n\n${body}\n`;
}

axios
  .create({ baseURL: API })
  .post("/graphql", {
    query,
    validateStatus: (status) => status === 200,
    headers: {
      "Accept-Encoding": "application/json",
    },
  })
  .then((res) => {
    const items = res.data.data.biographies.data;

    let section;
    const site = items.map((item) => {
      const obj = { ...item };
      let rawText;

      rawText = obj.attributes?.body
        ?.replace(/<[^>]*>?/gm, "")
        .replace(/[^a-z0-9]/gi, " ");
      rawText = rawText.replace(/\s\s+/g, " ");
      obj.attributes.rawText = rawText.toLowerCase();
      obj.attributes.draft = false;

      obj.attributes.navigation = true;

      if (item.attributes.searchMeta) {
        obj.attributes.searchMeta =
          "meet coaches team bios " + item.attributes.searchMeta;
      } else {
        obj.attributes.searchMeta = "meet coaches team bios ";
      }

      section = "biographies";
      obj.attributes.path = `/${section}/${item.attributes.slug}`;
      obj.attributes.url = `${SITE_URL}${obj.attributes.path}`;

      if (
        obj?.attributes?.headshot?.data?.attributes?.formats?.thumbnail?.url
      ) {
        obj.attributes.headshotURL = `${API}${obj.attributes.headshot.data.attributes.formats.thumbnail.url}`;
      } else {
        obj.attributes.headshotURL = "https://i2i.illinois.gov/headshot.png";
      }
      // if (page.attributes.section !== "root") {
      //   section = page.attributes.section.toLowerCase();
      //   obj.attributes.path = `/${section}/${page.attributes.slug}`;
      //   obj.attributes.url = `${SITE_URL}${obj.attributes.path}`;
      // } else {
      //   obj.attributes.path = `/${page.attributes.slug}`;
      //   obj.attributes.url = `${SITE_URL}${obj.attributes.path}`;
      // }

      // if (page.attributes.slug === "index") {
      //   obj.attributes.path = `/`;
      //   obj.attributes.url = `${SITE_URL}`;
      // }

      console.log("Markdown content created: ", obj.attributes.path);
      return obj;
    });

    const routes = site.map((item) => {
      return `/${section}/${item.attributes.slug}`;
    });

    // console.log("Routes: ", routes);

    jsonfile.writeFileSync(
      `app/assets/json/routesBiographies.json`,
      routes,
      function (err) {
        if (err) {
          console.error(err);
        }
        // eslint-disable-next-line prettier/prettier
      }
    );

    jsonfile.writeFileSync(
      `app/assets/json/biographies.json`,
      site,
      function (err) {
        if (err) {
          console.error(err);
        }
        console.log("biographies.json created in /app/assets/json/");
      }
    );

    site.forEach((item) => {
      section = "biographies";

      const basename = item.attributes.slug;
      const filePath = path.join(contentDir, `${section}/${basename}.md`);
      const directoryPath = path.join(contentDir, `${section}`);
      if (!fs.existsSync(directoryPath)) {
        fs.mkdirSync(directoryPath);
      }

      const content = formatMarkdown(item.attributes);
      fs.writeFileSync(filePath, content);
    });
  });
