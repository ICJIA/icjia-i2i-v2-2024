import appRoutes from "@/assets/json/appRoutes.json";

export default defineNuxtRouteMiddleware((to, from) => {
  const router = useRouter();

  if (appRoutes.indexOf(to.path) > -1) {
    console.log("Route: good");
  } else {
    console.log("Route: bad");
    const URIEncodedPath = encodeURIComponent(from.path);
    return router.push({
      name: `404`,
      query: { referrer: URIEncodedPath },
    });
  }
});
