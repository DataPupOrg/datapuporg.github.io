import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const posts = await getCollection('blog');
  const pages = [
    { path: '/' },
    { path: '/blog/' },
    ...posts.map(({ slug, data }) => ({
      path: `/blog/${slug}/`,
      lastmod: (data.updatedDate ?? data.pubDate).toISOString().slice(0, 10),
    })),
  ];
  const urls = pages.map(
    ({ path, lastmod }) =>
      `<url><loc>${new URL(path, site)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
}
