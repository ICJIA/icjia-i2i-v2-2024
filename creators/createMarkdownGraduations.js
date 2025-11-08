/* eslint-disable @typescript-eslint/no-var-requires */
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const axios = require("axios");
const moment = require("moment");
const jsonfile = require("jsonfile");
const _ = require("lodash");
const { v4: uuidv4 } = require("uuid");
const yaml = require("yaml");
const contentDir = path.join(__dirname, "../content");
const SITE_URL = process.env.NUXT_PUBLIC_BASE_URL;
const API = process.env.NUXT_PUBLIC_API_BASE_URL;

const query = `query {
  graduations {
    data {
      id
      attributes {
        title
        slug
        dateOverride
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
        cardImage {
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
    const items = res.data.data.graduations.data;
    // console.log(
    //   "card image: ",
    //   res.data.data.graduations.data[0].attributes.cardImage.data.attributes
    //     .formats.small.url
    // );
    let section;
    const site = items.map((item) => {
      const obj = { ...item };
      let rawText;
      obj.attributes.postDate = obj.attributes.dateOverride
        ? moment(obj.attributes.dateOverride).format()
        : moment(obj.attributes.publishedAt).format();
      rawText = obj.attributes?.body
        ?.replace(/<[^>]*>?/gm, "")
        .replace(/[^a-z0-9]/gi, " ");
      rawText = rawText.replace(/\s\s+/g, " ");
      obj.attributes.rawText = rawText.toLowerCase();
      obj.attributes.draft = false;

      obj.attributes.navigation = true;

      section = "graduations";
      obj.attributes.path = `/${section}/${item.attributes.slug}`;
      obj.attributes.url = `${SITE_URL}${obj.attributes.path}`;
      obj.attributes.previewThumbnail = `${API}${obj.attributes.cardImage.data.attributes.formats.thumbnail.url}`;
      obj.attributes.previewImage = `${API}${obj.attributes.cardImage.data.attributes.formats.small.url}`;
      // console.log(obj.attributes.previewImage);
      console.log("Markdown content created: ", obj.attributes.path);
      return obj;
    });

    const routes = site.map((item) => {
      return `/${section}/${item.attributes.slug}`;
    });

    // console.log("Routes: ", routes);

    jsonfile.writeFileSync(
      `app/assets/json/routesGraduations.json`,
      routes,
      function (err) {
        if (err) {
          console.error(err);
        }
        // eslint-disable-next-line prettier/prettier
      }
    );

    jsonfile.writeFileSync(
      `app/assets/json/graduations.json`,
      site,
      function (err) {
        if (err) {
          console.error(err);
        }
        console.log("graduations.json created in /app/assets/json/");
      }
    );

    site.forEach((item) => {
      section = "graduations";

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
