export default {
  "layout": "layouts/book",
  eleventyComputed: {
    "permalink": (data) => data.page.fileSlug === 'SUMMARY' ? false : `${data.page.inputPath.replace('./src/content/', '').replace('index.md', '').replace('.md', '')}/`
  },
};
