const path = require("path");

module.exports = {
  env: {
    // WP_API_URL: "http://localhost/nordagri/graphql",
    WP_API_URL: "https://api.nordagri.com/graphql/",
    NEXTJS_URL: "https://dev.nordagri.com/",
    // NEXTJS_URL: "http://localhost:3000/",
  },
  // distDir: "_next",
  trailingSlash: false,
  webpackDevMiddleware: (config) => {
    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 300,
    };
    return config;
  },
  // assetPrefix: process.env.NODE_ENV === 'production' ? '/src/' : '',
  // assetPrefix: '/src'
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
  },
  i18n: {
    localeDetection: false,
    locales: ["en", "lv", "ru"],
    defaultLocale: "en",
  },
  images: {
    domains: ["localhost", "api.nordagri.com"],
  },
};
