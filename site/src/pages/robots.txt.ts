import type { APIRoute } from 'astro'; import { yol } from '../lib/icerik';
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(yol('/sitemap.xml'), site).href}\n`);
