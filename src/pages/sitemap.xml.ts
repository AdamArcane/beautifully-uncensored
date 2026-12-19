import type { APIRoute } from 'astro';
import { episodePath, getPublishedEpisodes } from '../lib/episodes';

export const GET: APIRoute = async ({ site }) => {
  const episodes = await getPublishedEpisodes();
  const paths = ['/', '/about/', '/guest-interest/', '/privacy/', '/terms/'];

  if (episodes.length) {
    paths.push('/episodes/', ...episodes.map(({ entry }) => episodePath(entry.id)));
  }

  const urls = paths.map(path => `  <url><loc>${new URL(path, site)}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="utf-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
