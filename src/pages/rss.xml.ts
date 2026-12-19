import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { postHref, publishedPosts } from '../posts';

export const GET: APIRoute = async ({ site }) => rss({
  title: 'Amay Babel',
  description: 'Writing by Amay Babel.',
  site: site!,
  items: (await publishedPosts()).map(({ id, data }) => ({
    title: data.title,
    description: data.description,
    pubDate: data.date,
    link: postHref(id),
  })),
});
