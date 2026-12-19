import { getCollection } from 'astro:content';

export async function getPublishedEpisodes() {
  const now = Date.now();
  const entries = await getCollection('episodes', ({ data }) => data.status === 'published');

  return entries
    .map(entry => ({ entry, date: new Date(entry.data.publishDate ?? NaN) }))
    .filter(({ date }) => date.getTime() <= now)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

const dateDisplay = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

export function formatEpisodeDate(date: Date) {
  return dateDisplay.format(date);
}

export function episodePath(slug: string) {
  return `/episodes/${encodeURIComponent(slug)}/`;
}
