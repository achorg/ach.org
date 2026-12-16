const { EleventyHtmlBasePlugin } = require("@11ty/eleventy");
const pluginRss = require("@11ty/eleventy-plugin-rss");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "./static/": "/" });
  eleventyConfig.addPassthroughCopy({ "./src/images/": "/images/" });
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/libre-franklin/index.css":
      "/fonts/libre-franklin.css",
    "node_modules/@fontsource-variable/libre-franklin/files": "/fonts/files",
  });
  // Use an explicit excerpt marker. The default ("---") matches the first
  // horizontal rule or table separator row in a page and strips it out.
  eleventyConfig.setFrontMatterParsingOptions({
    excerpt: true,
    excerpt_separator: "<!-- excerpt -->",
  });

  eleventyConfig.addCollection("news", (collectionApi) =>
    collectionApi.getFilteredByGlob("pages/news/**/*.md"),
  );

  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  eleventyConfig.addPlugin(pluginRss);

  return {
    templateFormats: ["11ty.js", "md", "njk"],
    markdownTemplateEngine: false,

    dir: {
      input: "pages",
      includes: "../src",
      output: "_site",
    },

    pathPrefix: "/",
  };
};
