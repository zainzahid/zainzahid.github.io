import { load as parseYaml } from "js-yaml";
import site from "./src/_data/site.js";

export default function (eleventyConfig) {
  // YAML files in src/_data (e.g. skill_icons.yaml)
  eleventyConfig.addDataExtension("yaml,yml", (contents) => parseYaml(contents));

  // Section content lives in src/content/*.md and is loaded as data by
  // src/_data/sections.js, so those files are not rendered as pages.
  eleventyConfig.ignores.add("src/content/**");
  eleventyConfig.addWatchTarget("src/content/");

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("src/.nojekyll");

  // Site-root-relative URL, e.g. "assets/a b.png" -> "/assets/a%20b.png"
  eleventyConfig.addFilter("relURL", (path) => encodeURI("/" + String(path).replace(/^\/+/, "")));
  // Absolute URL using site.url
  eleventyConfig.addFilter("absURL", (path) => site.url + encodeURI("/" + String(path).replace(/^\/+/, "")));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
