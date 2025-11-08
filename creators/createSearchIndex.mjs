import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { v4: uuidv4 } = require("uuid");
const jsonfile = require("jsonfile");
const pages = require("../app/assets/json/pages.json");
const biographies = require("../app/assets/json/biographies.json");
const graduations = require("../app/assets/json/graduations.json");
const manualPages = require("../app/assets/json/manual.json");
// const spotlights = require("../app/assets/json/spotlights.json");
const announcements = require("../app/assets/json/announcements.json");
const dotenv = require("dotenv");
// const posts = require("../public/posts.json");

const site = [
  ...pages,
  ...biographies,
  ...graduations,
  ...announcements,
  ...manualPages,
];

const searchIndex = site.map((item) => {
  // console.log(item.attributes);
  if (!item.attributes.hideFromSearch) {
    const obj = { ...item.attributes };
    obj.id = item.id;
    obj.uuid = uuidv4();
    return obj;
  } else {
    return {};
  }
});

const siteMeta = site.map((item) => {
  // console.log(item.attributes);
  const obj = { ...item.attributes };
  obj.id = item.id;
  obj.idUnique = uuidv4();
  return obj;
});

// jsonfile.writeFileSync(
//   `./assets/json/searchIndex.json`,
//   searchIndex,
//   function (err) {
//     if (err) {
//       console.error(err);
//     }
//   }
// );

jsonfile.writeFileSync(`./src/searchIndex.json`, searchIndex, function (err) {
  if (err) {
    console.error(err);
  }
});

jsonfile.writeFileSync(`public/siteMeta.json`, siteMeta, function (err) {
  if (err) {
    console.error(err);
  }
});

console.log("searchIndex.json created in /src/json/");
console.log("siteMeta.json created in ../public/siteMeta.json");
