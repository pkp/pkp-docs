import { parse } from 'node:path';
import { HtmlBasePlugin, IdAttributePlugin, RenderPlugin } from '@11ty/eleventy';
import eleventyNavigationPlugin from '@11ty/eleventy-navigation';
import markdownItAttrs from 'markdown-it-attrs';
import pluginTOC from "eleventy-plugin-toc";
import * as sass from "sass";
import YAML from "yaml";

/**
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig An instance of Eleventy's UserConfig class.
 * @returns {object} The configuration object.
 */
export default function eleventy($config) {
  // Add plugins.
  $config.addPlugin(HtmlBasePlugin);
  $config.addPlugin(IdAttributePlugin);
  $config.addPlugin(RenderPlugin);
  $config.addPlugin(eleventyNavigationPlugin);
  $config.addPlugin(pluginTOC);

  // Process embedded video shortcodes.
  $config.addShortcode('video', function (id, provider, title) {
    let output = ``;
    if (provider === 'youtube') {
      output = `<iframe width="560"
              height="315"
              src="https://www.youtube.com/embed/${id}"
              title="${title}"
              class="youtube"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
    }
    return output;
  });

  // Ignore SUMMARY.md files.
  $config.ignores.add("**/SUMMARY.md");

  // Copy static assets.
  $config.addPassthroughCopy({ "public/dev": "dev" });
  $config.addPassthroughCopy({ "public/admin": "admin" });
  $config.addPassthroughCopy({ "node_modules/@zachleat/heading-anchors/heading-anchors.js": "assets/js/heading-anchors.js" });
  $config.addPassthroughCopy({ "node_modules/@zachleat/table-of-contents/table-of-contents.js": "assets/js/table-of-contents.js" });
  $config.addPassthroughCopy("src/assets/fonts");
  $config.addPassthroughCopy("src/assets/img");
  $config.addPassthroughCopy("src/**/*.png", {
		mode: "html-relative"
  });
  $config.addPassthroughCopy("src/**/*.jpg", {
		mode: "html-relative"
  });
  $config.addPassthroughCopy("src/**/*.mp4", {
		mode: "html-relative"
  });
  $config.addPassthroughCopy("src/assets/js");
  $config.addPassthroughCopy("src/favicon.ico");

  // Enable markdown-it-attrs support.
  $config.amendLibrary("md", (mdLib) => mdLib.use(markdownItAttrs));

  // Enable YAML data file support.
  $config.addDataExtension("yml", (contents) => YAML.parse(contents));

  // Add SCSS compilation.
  $config.addTemplateFormats("scss");
  $config.addExtension("scss", {
    outputFileExtension: "css",
    getData: async function () {
      return {
        eleventyExcludeFromCollections: true
      };
    },
    compile: async function (inputContent, inputPath) {
      let { dir, name } = parse(inputPath);
      if (name.startsWith("_")) {
        return;
      }

      let result = sass.compileString(inputContent, { loadPaths: [dir || '.'] });
      return async (_data) => {
				return result.css;
			};
		},
  });

  return {
		dir: {
			input: 'src',
		},
		templateFormats: ['liquid', 'md'],
		htmlTemplateEngine: 'liquid',
		markdownTemplateEngine: 'liquid',
	};
};
