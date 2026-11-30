module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/subscribe.php": "subscribe.php" });
  eleventyConfig.addCollection("publishedEpisodes", collection => collection.getFilteredByGlob("src/episodes/*.md")
    .filter(item => item.data.status === "published" && new Date(item.data.publishDate) <= new Date())
    .sort((a,b) => new Date(b.data.publishDate) - new Date(a.data.publishDate)));
  eleventyConfig.addFilter("dateDisplay", date => new Intl.DateTimeFormat("en-US", {year:"numeric", month:"long", day:"numeric", timeZone:"UTC"}).format(new Date(date)));
  eleventyConfig.addFilter("isoDate", date => new Date(date).toISOString().slice(0,10));
  eleventyConfig.addFilter("absolute", (path, site) => new URL(path, site.url).href);
  return {dir:{input:"src", includes:"_includes", data:"_data", output:"_site"}, markdownTemplateEngine:"njk"};
};
