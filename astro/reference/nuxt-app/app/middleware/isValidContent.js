import appRoutes from "assets/json/appRoutes.json";

export default defineNuxtRouteMiddleware((to, from) => {
  const router = useRouter();

  if (appRoutes.indexOf(to.path) > -1) {
  } else {
    const URIEncodedPath = encodeURIComponent(from.path);
    return router.push({
      name: `404`,
      query: { referrer: URIEncodedPath },
    });
  }
});
