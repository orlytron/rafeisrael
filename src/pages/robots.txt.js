import { LIVE } from '../launch.js';
export const GET = ({ site }) => new Response(LIVE ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site)}\n` : 'User-agent: *\nDisallow: /\n');
