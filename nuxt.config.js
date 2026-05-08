// nuxt.config.ts
//
// https://v3.nuxtjs.org/api/configuration/nuxt.config\

import appRoutes from "./app/assets/json/appRoutes.json";

export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },

  // Explicitly set srcDir for Nuxt 4
  srcDir: "app/",

  app: {
    // baseURL: "/i2i/",
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Institute to Innovate",
      titleTemplate: "I2I | %s ",
      meta: [
        {
          hid: "description",
          name: "description",
          content:
            "Institute to Innovate (i2i): Investing in Public Safety by Investing in You.",
        },
        {
          hid: "og-title",
          property: "og:title",
          content: "Institute to Innovate",
        },

        {
          hid: "og-image",
          property: "og:image",
          content: "https://i2i.illinois.gov/i2iSmallFB.png",
        },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "preconnect", href: "https://i2i.icjia-api.cloud" },
        { rel: "dns-prefetch", href: "https://i2i.icjia-api.cloud" },
        { rel: "preconnect", href: "https://plausible.icjia.cloud" },
        { rel: "dns-prefetch", href: "https://plausible.icjia.cloud" },
      ],
      script: [
        // {
        //   src: "https://code.jquery.com/jquery-3.6.1.slim.min.js",
        //   type: "text/javascript",
        // },
        // {
        //   src: "https://assets.adobedtm.com/c318d2739692/96e37aff7009/launch-4ef36d3c8aed.min.js",
        //   type: "text/javascript",
        //   async: true,
        // },
        {
          src: "https://plausible.icjia.cloud/js/script.js",
          "data-domain": "i2i.illinois.gov",
          defer: true,
        },
        // {
        //   src: "https://www.googletagmanager.com/gtag/js?id=G-DVJ6R097SW",
        //   async: true,
        // },
        // {
        //   src: "ga.js",
        // },
      ],
    },
  },

  //   plugins: [{ src: "~/plugins/aos", mode: "client" }],
  css: [
    "~/assets/css/main.css",
    "~/assets/css/variables.scss",
    "~/assets/css/app.css",
    "~/assets/css/github-markdown.css",
  ],

  vite: {
    // See: https://github.com/nuxt/nuxt/issues/24196
    optimizeDeps: {
      include: ["axios", "dompurify", "fuse.js"],
    },
  },

  runtimeConfig: {
    // The private keys which are only available within server-side
    // apiSecret: "123",
    // Keys within public, will be also exposed to the client-side
    private: {
      thumborKey:
        process.env.NUXT_THUMBOR_KEY || "ERROR: thumbor key not specified",
    },
    public: {
      apiBase:
        process.env.NUXT_PUBLIC_API_BASE_URL ||
        "ERROR: no api base url specified",
      siteBase:
        process.env.NUXT_PUBLIC_BASE_URL || "ERROR: no site base url specified",
    },
  },

  modules: [
    "@nuxt/ui",
    "@nuxt/icon",
    // "nuxt-gtag",
    "@nuxtjs/google-fonts",

    // "@nuxt/image-edge",
    "@vueuse/nuxt",
    "@nuxt/content",

  ],

  gtag: {
    id: "G-DVJ6R097SW",
  },

  content: {
    documentDriven: false,
    markdown: {
      mdc: true,
      anchorLinks: {
        depth: 0,
        exclude: [1, 2, 3, 4, 5, 6],
      },
    },
  },

  googleFonts: {
    inject: true,
    download: true,
    display: "swap",
    prefetch: true,
    preload: true,
    useStylesheet: false,
    families: {
      Roboto: {
        wght: [100, 400, 700, 900],
        ital: [100],
      },
      Lato: {
        wght: [100, 300, 400, 700, 900],
        ital: [100],
      },
      Raleway: {
        wght: [100, 400, 900],
        ital: [100],
      },
      "Caveat+Brush": {
        wght: [400],
      },
    },
  },

  nitro: {
    prerender: {
      routes: appRoutes,
    },
    hooks: {
      "prerender:generate"(route) {
        // Async-load the main Nuxt entry CSS bundle to eliminate render-blocking penalty
        // Uses Filament Group's "loadCSS" technique: preload+swap+noscript fallback
        if (
          route.contents &&
          typeof route.contents === "string" &&
          route.fileName &&
          route.fileName.endsWith(".html")
        ) {
          route.contents = route.contents.replace(
            /<link rel="stylesheet" href="(\/_nuxt\/entry[^"]*\.css)"[^>]*>/g,
            (match, href) => {
              const preload = `<link rel="preload" as="style" href="${href}" onload="this.onload=null;this.rel='stylesheet'">`;
              const noscript = `<noscript><link rel="stylesheet" href="${href}"></noscript>`;
              return preload + noscript;
            }
          );
        }
      },
    },
  },

  experimental: {
    inlineSSRStyles: true,
    payloadExtraction: true,
    defaults: {
      nuxtLink: {
        trailingSlash: "append",
      },
    },
  },

  devtools: {
    enabled: false,
  },

  colorMode: {
    preference: "light",
    fallback: "light",
    classSuffix: "",
  },

  site: {
    url: "https://i2i.illinois.gov",
    trailingSlash: true,
  },

  compatibilityDate: "2025-10-15",
});
