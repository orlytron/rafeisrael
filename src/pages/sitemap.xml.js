import { issues, issueUrl } from '../data-reading.js';
export const GET = ({ site }) => {
  const paths = ['/', ...issues.flatMap((i) => [issueUrl(i.n), ...i.articles.map((a) => `/reading/${a.slug}/`)])];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'content-type': 'application/xml' } });
};
