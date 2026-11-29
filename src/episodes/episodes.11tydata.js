module.exports = {
  layout: 'episode.njk',
  eleventyComputed: {
    permalink: data => data.status === 'published' && new Date(data.publishDate) <= new Date()
      ? `/episodes/${data.page.fileSlug}/index.html` : false
  }
};
