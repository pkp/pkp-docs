export default {
  "layout": "layouts/book",
  eleventyComputed: {
    "permalink": (data) => data.page.fileSlug === 'SUMMARY' ? false : `${data.page.filePathStem.replace('/content/', '').replace('index', '')}/`
  },
};
