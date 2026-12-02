import { getCollection, type CollectionEntry } from 'astro:content';
import { htmlLang, type Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'> & { slug: string };

/** Posts de um idioma, mais recentes primeiro (rascunhos só aparecem em dev). */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('blog', ({ id, data }) => {
    return id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft);
  });
  return posts
    .map((p) => ({ ...p, slug: p.id.slice(lang.length + 1) }))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(htmlLang[lang], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatMonth(yyyyMm: string, lang: Lang) {
  const [y, m] = yyyyMm.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(htmlLang[lang], {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}
