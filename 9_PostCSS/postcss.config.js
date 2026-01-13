module.exports = {
  plugins: {
    autoprefixer: {},
    "postcss-preset-env": {
      stage: 1,
    },
    precss: {},
    "postcss-import": {},
    "postcss-assets": {
      loadPaths: ["src/images"],
    },
    cssnano: {
      preset: "default",
    },
  },
};
