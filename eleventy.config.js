import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
	eleventyConfig.addPlugin(HtmlBasePlugin);
    eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("files");
    eleventyConfig.addPassthroughCopy("styles.css");
    eleventyConfig.setOutputDirectory("/Users/kate/kate-website-static");
};

export const config = {
	pathPrefix: "/~ksalesin/",
    markdownTemplateEngine: "njk"
}