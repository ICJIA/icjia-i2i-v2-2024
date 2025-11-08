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
  spotlights {
    data {
      id
      attributes {
        title
        slug
        tagline
        cohortURL
        hideFromSearch
        hideFromSitemap
        showTableOfContents
        summary
        body
        createdAt
        updatedAt
        publishedAt
        searchMeta
        cohort {
          data {
            id
            attributes {
              title
              slug
              year
              cohortNumber
              summary
              createdAt
              updatedAt
              publishedAt
            }
          }
        }

        logo {
          data {
            id
            attributes {
              caption
              updatedAt
              url
              width
              height
              size
              formats
            }
          }
        }
        splash {
          data {
            id
            attributes {
              caption
              updatedAt
              url
              width
              height
              size
              formats
            }
          }
        }
        mediaTitle
        media {
          data {
            id
            attributes {
              caption
              updatedAt
              url
              width
              height
              size
              formats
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
    const items = res.data.data.spotlights.data;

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

      let rawText;

      rawText = obj.attributes?.body
        ?.replace(/<[^>]*>?/gm, "")
        .replace(/[^a-z0-9]/gi, " ");
      rawText = rawText.replace(/\s\s+/g, " ");
      obj.attributes.rawText = rawText.toLowerCase();
      obj.attributes.draft = false;

      obj.attributes.navigation = true;

      section = "spotlights";
      obj.attributes.path = `/${section}/${item.attributes.slug}`;
      obj.attributes.url = `${SITE_URL}${obj.attributes.path}`;

      console.log("Markdown content created: ", obj.attributes.path);
      return obj;
    });

    const routes = site.map((item) => {
      return `/${section}/${item.attributes.slug}`;
    });

    // console.log("Routes: ", routes);

    jsonfile.writeFileSync(
      `app/assets/json/routesSpotlights.json`,
      routes,
      function (err) {
        if (err) {
          console.error(err);
        }
        // eslint-disable-next-line prettier/prettier
      }
    );

    jsonfile.writeFileSync(
      `app/assets/json/spotlights.json`,
      site,
      function (err) {
        if (err) {
          console.error(err);
        }
        console.log("spotlights.json created in /app/assets/json/");
      }
    );

    site.forEach((item) => {
      section = "spotlights";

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
