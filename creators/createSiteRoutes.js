const { v4: uuidv4 } = require("uuid");
const jsonfile = require("jsonfile");
const pageRoutes = require("../app/assets/json/routesPages.json");
const bioRoutes = require("../app/assets/json/routesBiographies.json");
const gradRoutes = require("../app/assets/json/routesGraduations.json");
const spotlightRoutes = require("../app/assets/json/routesSpotlights.json");
const announcementRoutes = require("../app/assets/json/routesAnnouncements.json");

const myManualRoutes = require("../app/assets/json/routesManual.json");
const dotenv = require("dotenv");

dotenv.config();

// const myManualRoutes = ["/search", "/translate", "/contact"];
// const myManualRoutes = JSON.parse(process.env.NUXT_MANUAL_ROUTES);
// const routesToRemove = ("/spotlights", "/cohorts");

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

console.log("App Routes: ", appRoutes);

jsonfile.writeFileSync(`public/appRoutes.json`, appRoutes, function (err) {
  if (err) {
    console.error(err);
  }
});

jsonfile.writeFileSync(
  `app/assets/json/appRoutes.json`,
  appRoutes,
  function (err) {
    if (err) {
      console.error(err);
    }
  }
);
