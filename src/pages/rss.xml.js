import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';

export async function GET(context) {
  const posts = (await getCollection('posts')).filter((p) => !p.data.draft);
  const notes = (await getCollection('notes')).filter((n) => !n.data.draft);
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site,
    items: [
      ...posts.map((post) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        categories: [post.data.category, ...post.data.tags],
        link: `/writing/${post.id}/`,
      })),
      ...notes.map((n) => ({
        title: n.data.title,
        pubDate: n.data.pubDate,
        link: `/notes/#${n.id}`,
      })),
    ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
}
