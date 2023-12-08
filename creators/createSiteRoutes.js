const { v4: uuidv4 } = require("uuid");
const jsonfile = require("jsonfile");
const pageRoutes = require("../public/routesPages.json");
const bioRoutes = require("../public/routesBiographies.json");
const gradRoutes = require("../public/routesGraduations.json");
const spotlightRoutes = require("../public/routesSpotlights.json");
const announcementRoutes = require("../public/routesAnnouncements.json");
const dotenv = require("dotenv");

dotenv.config();

// const myManualRoutes = ["/search", "/translate", "/contact"];
const myManualRoutes = JSON.parse(process.env.NUXT_MANUAL_ROUTES);

const appRoutes = Array.from(
  new Set([
    ...pageRoutes,
    ...bioRoutes,
    ...gradRoutes,
    ...spotlightRoutes,
    ...announcementRoutes,
    ...myManualRoutes,
  ])
);

jsonfile.writeFileSync(`public/appRoutes.json`, appRoutes, function (err) {
  if (err) {
    console.error(err);
  }
});

jsonfile.writeFileSync(`assets/json/appRoutes.json`, appRoutes, function (err) {
  if (err) {
    console.error(err);
  }
});

console.log("public/appRoutes.json created:\n", appRoutes);
