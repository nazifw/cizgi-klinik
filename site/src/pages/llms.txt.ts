import type { APIRoute } from 'astro'; import { m, yol, yollar, cizgiler, sure } from '../lib/icerik';
export const GET: APIRoute = ({ site }) => { const u = (p: string) => new URL(yol(p), site).href;
  const b = (d: 'tr' | 'en') => [`- [${m[d].ana}](${u(yollar.ana[d])}): ${m[d].hero}`, ...cizgiler.map((c) => `- [${c.ad[d]}](${u(yollar.cizgi(c)[d])}): ${sure(c)} ${m[d].dakika}. ${c.ozet[d]}`), `- [${m[d].nasil}](${u(yollar.nasil[d])}): ${m[d].nasilMetin}`, `- [${m[d].iletisim}](${u(yollar.iletisim[d])}): ${m[d].ilMetin}`].join('\n');
  return new Response(`# Çizgi Klinik\n\n> ${m.tr.not} ${m.en.not}\n\n## Türkçe\n\n${b('tr')}\n\n## English\n\n${b('en')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); };
