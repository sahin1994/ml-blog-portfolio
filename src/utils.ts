import { getCollection } from 'astro:content';
import { MEDIUM } from './data/medium';
import readingTime from 'reading-time';

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function readMinutes(body: string | undefined): number {
  if (!body) return 1;
  return Math.max(1, Math.round(readingTime(body).minutes));
}

export function sortByDate<T extends { data: { pubDate: Date } }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

// Drafts are visible in `astro dev` (so the studio preview can render them) and
// hidden in production builds.
export const showDrafts = import.meta.env.DEV;

export function published<T extends { data: { draft?: boolean } }>(items: T[]): T[] {
  return showDrafts ? items : items.filter((i) => !i.data.draft);
}

export interface Writing {
  title: string; href: string; date: Date; topics: string[]; description?: string; minutes?: number;
}

// Posts on this site and articles on Medium, in one list, newest first.
export async function allWriting(): Promise<Writing[]> {
  const posts = published(await getCollection('posts')).map((p) => ({
    title: p.data.title, href: `/writing/${p.id}`, date: p.data.pubDate,
    description: p.data.description, topics: p.data.tags, minutes: readMinutes(p.body),
  }));
  const medium = MEDIUM.map((m) => ({ ...m, date: new Date(m.date) }));
  return [...posts, ...medium].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
