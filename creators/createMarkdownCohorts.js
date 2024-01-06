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
  cohorts {
    data {
      id
      attributes {
        title
        slug
        year
        summary
        cohortNumber
        spotlights {
          data {
            id
            attributes {
              title
              slug
              createdAt
              publishedAt
              updatedAt
              logo {
                data {
                  id
                  attributes {
                    name
                    alternativeText
                    caption
                    width
                    height
                    formats
                    ext
                    hash
                    size
                    url
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}

`;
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
    const items = res.data.data.cohorts.data;
    console.log(JSON.stringify(items, null, 2));

    let section;
    const site = items.map((item) => {
      const obj = { ...item };
      if (obj?.attributes?.logo?.data?.attributes?.formats) {
        obj.attributes.logoThumbnail = `${API}${obj.attributes.logo.data.attributes.formats.thumbnail.url}`;
      } else {
        obj.attributes.logoThumbnail = null;
      }
      if (obj?.attributes?.logo?.data?.attributes?.url) {
        obj.attributes.logoFull = `${API}${obj.attributes.logo.data.attributes.url}`;
      } else {
        obj.attributes.logoFull = null;
      }
      //   let rawText;
      //   rawText = obj.attributes?.body
      //     ?.replace(/<[^>]*>?/gm, "")
      //     .replace(/[^a-z0-9]/gi, " ");
      //   rawText = rawText.replace(/\s\s+/g, " ");
      //   obj.attributes.rawText = rawText.toLowerCase();
      obj.attributes.draft = false;
      obj.attributes.navigation = true;
      section = "cohorts";
      obj.attributes.path = `/${section}/${item.attributes.slug}`;
      obj.attributes.url = `${SITE_URL}${obj.attributes.path}`;
      console.log("Markdown content created: ", obj.attributes.path);
      return obj;
    });
    const routes = site.map((item) => {
      return `/${section}/${item.attributes.slug}`;
    });
    console.log("Routes: ", routes);
    jsonfile.writeFileSync(
      `./public/routesCohorts.json`,
      routes,
      function (err) {
        if (err) {
          console.error(err);
        }
        // eslint-disable-next-line prettier/prettier
      }
    );
    jsonfile.writeFileSync(`./public/cohorts.json`, site, function (err) {
      if (err) {
        console.error(err);
      }
      console.log("cohorts.json created in /public/");
    });
    site.forEach((item) => {
      section = "cohorts";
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
