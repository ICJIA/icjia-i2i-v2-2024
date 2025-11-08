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
    announcements {
    data {
      id
      attributes {
        title
        slug
        dateOverride
        category
        hideFromSearch
        hideFromSitemap
        showTableOfContents
        summary
        body
        
        createdAt
        updatedAt
        publishedAt
        searchMeta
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
        splash {
          data {
            id
            attributes {
              caption
              name
              formats
            }
          }
        }
        attachments {
          data {
            attributes {
              createdAt
              updatedAt
              name
              alternativeText
              url
              ext
              size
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
    const announcements = res.data.data.announcements.data;

    let rawText;
    const site = announcements.map((item) => {
      const obj = { ...item };
      obj.attributes.postDate = obj.attributes.dateOverride
        ? moment(obj.attributes.dateOverride).format()
        : moment(obj.attributes.publishedAt).format();

      obj.attributes.markdown = item.attributes.body;

      rawText = obj.attributes?.body
        ?.replace(/<[^>]*>?/gm, "")
        .replace(/[^a-z0-9]/gi, " ");
      rawText = rawText.replace(/\s\s+/g, " ");
      obj.attributes.rawText = rawText.toLowerCase();
      obj.attributes.rawText = rawText.toLowerCase();
      obj.attributes.draft = false;

      if (item.attributes.searchMeta) {
        obj.attributes.searchMeta =
          "news announcements " + item.attributes.searchMeta;
      } else {
        obj.attributes.searchMeta = "news announcements ";
      }

      // obj.attributes.description = item.attributes.summary;
      obj.attributes.navigation = true;

      obj.attributes.path = `/announcements/${item.attributes.slug}`;
      console.log(
        "Markdown content created: ",
        `/announcements/${obj.attributes.path}`
      );
      return obj;
    });

    jsonfile.writeFileSync(
      `app/assets/json/announcements.json`,
      site,
      function (err) {
        if (err) {
          console.error(err);
        }
      }
    );
    // console.log("announcements.json created in /app/assets/json/");
    const announcementRoutes = site.map((item) => {
      return `/announcements/${item.attributes.slug}`;
    });

    jsonfile.writeFileSync(
      `app/assets/json/routesAnnouncements.json`,
      announcementRoutes,
      function (err) {
        if (err) {
          console.error(err);
        }
      }
    );

    site.forEach((item) => {
      const basename = item.attributes.slug;
      const filePath = path.join(contentDir, `announcements/${basename}.md`);
      const directoryPath = path.join(contentDir, `announcements`);
      if (!fs.existsSync(directoryPath)) {
        fs.mkdirSync(directoryPath);
      }

      const content = formatMarkdown(item.attributes);
      // console.log(content);
      fs.writeFileSync(filePath, content);
    });
  });
