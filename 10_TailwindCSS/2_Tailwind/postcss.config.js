module.exports = {
  plugins: {
    "postcss-import": {},
    tailwindcss: {},
    autoprefixer: {},
    "postcss-preset-env": {
      stage: 1,
    },
    "postcss-nested": {},
    "postcss-simple-vars": {},
    "postcss-assets": {
      loadPaths: ["src/images/"],
    },
    cssnano: {
      preset: "default",
    },
  },
};
