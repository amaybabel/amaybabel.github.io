import { getCollection } from 'astro:content';

export async function publishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((first, second) => second.data.date.getTime() - first.data.date.getTime());
}

export function postHref(id: string) {
  return `/writing/${id}/`;
}

export function formatPostDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
