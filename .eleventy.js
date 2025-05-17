// .eleventy.js
import path from 'path';
import { fileURLToPath } from 'url';

// Convert URL to filepath for import.meta
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig 
 * @returns {import("@11ty/eleventy").UserConfig}
 */
export default function(eleventyConfig) {
  // Copy static files directly to output
  eleventyConfig.addPassthroughCopy("src/assets");
  
  // Watch for changes in these directories
  eleventyConfig.addWatchTarget("src/assets/");
  
  // Custom Liquid filters
  eleventyConfig.addFilter("formatPhone", function(phone) {
    // Extract the phone number if it's in the format "(123) 456-7890:tel:+11234567890"
    const phoneMatch = phone.match(/\(([\d\s-]+)\):tel:/);
    return phoneMatch ? phoneMatch[1] : phone;
  });
  
  eleventyConfig.addFilter("extractUrl", function(text) {
    // Extract URL from text that has format "Text:URL"
    const urlMatch = text.match(/.*:(https?:\/\/[^,\s]+)/);
    return urlMatch ? urlMatch[1] : text;
  });
  
  // Add absolute_url filter
  eleventyConfig.addFilter("absolute_url", function(url) {
    const siteUrl = 'https://eatonelm.com'; // Replace with your actual site URL
    if (url.startsWith('/')) {
      return siteUrl + url;
    }
    return url;
  });
  
  eleventyConfig.addFilter("extractLinkText", function(text) {
    // Extract text part from "Text:URL" format
    const textMatch = text.match(/(.*?):(https?:\/\/[^,\s]+)/);
    return textMatch ? textMatch[1] : text;
  });
  
  eleventyConfig.addFilter("extractRating", function(rating) {
    // Extract rating value from "4.5/5 (123 reviews)" format
    const ratingMatch = rating.match(/([\d.]+)\/5/);
    return ratingMatch ? parseFloat(ratingMatch[1]) : 0;
  });
  
  eleventyConfig.addFilter("extractReviewCount", function(rating) {
    // Extract review count from "4.5/5 (123 reviews)" format
    const reviewMatch = rating.match(/\((\d+)\s+reviews\)/);
    return reviewMatch ? parseInt(reviewMatch[1]) : 0;
  });
  
  // Return configuration object
  return {
    dir: {
      input: "src",
      output: "public",
      includes: "_includes",
      layouts: "_includes/layouts",
      data: "_data"
    },
    templateFormats: ["html", "md", "liquid", "njk"],
    markdownTemplateEngine: "liquid",
    htmlTemplateEngine: "liquid"
  };
}