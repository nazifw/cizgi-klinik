import { oku, yaz, yeniKod, bosSaatler, saatBagla, saatten, dakika, baslangic, gunSonra, EN_GEC, type Randevu } from './randevu';
type C = { id: string; renk: string; ad: string; sure: number; duraklar: { ad: string; dk: number; oda: string; kisa: string }[] };
const kok = document.querySelector<HTMLElement>('.takip-liste')!; const v = JSON.parse(kok.dataset.veri!); const t = v.t; const cizgiler: C[] = v.cizgiler;
const sureler = Object.fromEntries(cizgiler.map((c) => [c.id, c.sure])); const liste = kok.querySelector<HTMLElement>('.kartlar')!, bos = kok.querySelector<HTMLElement>('.bos')!, sablon = kok.querySelector('template')!, bildir = kok.querySelector('[role=status]')!;
const saatY = (s: string) => (v.dil === 'tr' ? s : s.replace('.', ':')); const yerel = v.dil === 'tr' ? 'tr-TR' : 'en-GB';
const gecti = (r: Randevu, c: C) => r.durum === 'bekliyor' && baslangic(r).getTime() + c.sure * 60000 < Date.now();
const aktif = (r: Randevu) => r.durum === 'bekliyor' || r.durum === 'klinikte';
let onay = '', duzenle = '';

function gunKalan(r: Randevu) {
  const n = Math.round((new Date(`${r.tarih}T12:00:00`).getTime() - new Date(`${gunSonra(0)}T12:00:00`).getTime()) / 864e5);
  return n === 0 ? t.bugun : n === 1 ? t.yarin : n > 1 ? `${n} ${t.gunKaldi}` : '';
}
function kart(r: Randevu, c: C) {
  const e = (sablon.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLElement; const $ = <T extends HTMLElement>(s: string) => e.querySelector<T>(s)!;
  const gec = gecti(r, c), kalan = r.durum === 'bekliyor' && !gec ? gunKalan(r) : ''; e.dataset.kod = r.kod; e.dataset.durum = gec ? 'gecti' : r.durum; e.style.setProperty('--renk', `var(--${c.renk})`);
  $('.rkart-kod').textContent = r.kod; $('h2').textContent = c.ad; $('.rozet').textContent = t.durum[gec ? 'gecti' : r.durum];
  $('.rkart-zaman').textContent = `${baslangic(r).toLocaleDateString(yerel, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' })}, ${saatY(r.saat)}-${saatY(saatten(dakika(r.saat) + c.sure))}${kalan ? ` (${kalan})` : ''}`;
  let dk = dakika(r.saat); const klinikte = r.durum === 'klinikte';
  $('.rduraklar').replaceChildren(...c.duraklar.map((d, i) => {
    const li = document.createElement('li'), h = document.createElement('span'), z = document.createElement('span'), a = document.createElement('strong'), o = document.createElement('span');
    h.className = 'halka'; h.setAttribute('aria-hidden', 'true'); z.className = 'rz'; z.textContent = saatY(saatten(dk)); a.textContent = d.ad; o.className = 'ro'; o.textContent = `${d.oda}, ${d.dk} ${v.dk}`; dk += d.dk;
    if (r.durum === 'bitti' || (klinikte && i < r.durak)) li.className = 'gecti'; if (klinikte && i === r.durak) li.setAttribute('aria-current', 'step'); li.append(h, z, a, o); return li;
  }));
  if (klinikte) { const d = c.duraklar[r.durak], s = $('.rkart-simdi'); s.hidden = false; s.textContent = `${t.simdi}: ${d.ad}, ${d.oda}. ${d.kisa} ${t.kalan} ${c.duraklar.slice(r.durak).reduce((x, y) => x + y.dk, 0)} ${v.dk}.`; $('.rkart-not').hidden = false; }
  const harita = e.querySelector<SVGElement>('.plan')!; harita.dataset.secili = c.id;
  if (klinikte) harita.querySelectorAll(`[data-yol="${c.id}"] circle`).forEach((n) => { const l = (n as SVGElement).dataset.d!.split(' ').map(Number); n.classList.toggle('simdi', l.includes(r.durak)); n.classList.toggle('gecti', Math.max(...l) < r.durak); });
  const is = (k: string, gor: boolean, yazi?: string) => { const b = $(`[data-is="${k}"]`); b.hidden = !gor; if (yazi) b.textContent = yazi; };
  const plan = r.durum === 'bekliyor', d = duzenle === r.kod;
  is('geldim', plan && !gec); is('sonraki', klinikte, r.durak === c.duraklar.length - 1 ? t.bitir : t.sonraki); is('degistir', plan && !d); is('takvim', plan && !gec); is('iptal', plan && !gec, onay === r.kod ? t.eminim : t.iptal); is('sil', !aktif(r) || gec);
  $('.ana-islem').hidden = d; const f = $<HTMLFormElement>('.rdegis'); f.hidden = !d;
  if (d) {
    const tr = f.elements.namedItem('tarih') as HTMLInputElement, sa = f.elements.namedItem('saat') as HTMLSelectElement; sa.value = r.saat; const b = saatBagla(tr, sa, () => c.sure, sureler, r.kod);
    if (gec) b.ilkGun(); else { tr.value = r.tarih; b.guncelle(); }
    const uyar = () => { const ok = b.guncelle(); f.querySelector('.hata')!.textContent = ok ? '' : kok.dataset.hata!; return ok; }; tr.addEventListener('change', uyar);
    f.addEventListener('submit', (o) => { o.preventDefault(); if (!uyar()) return; duzenle = ''; degistir(r.kod, { tarih: tr.value, saat: sa.value }); bildir.textContent = t.degisti; });
  }
  return e;
}
function ciz(odak = '') {
  const l = oku().filter((r) => cizgiler.some((c) => c.id === r.cizgi)); const c = (r: Randevu) => cizgiler.find((x) => x.id === r.cizgi)!; const canli = (r: Randevu) => aktif(r) && !gecti(r, c(r));
  l.sort((a, b) => Number(canli(b)) - Number(canli(a)) || (baslangic(a).getTime() - baslangic(b).getTime()) * (canli(a) ? 1 : -1));
  liste.replaceChildren(...l.map((r) => kart(r, c(r)))); bos.hidden = l.length > 0;
  if (odak) (liste.querySelector<HTMLElement>(odak) ?? liste.querySelector<HTMLElement>('.rkart') ?? bos.querySelector<HTMLElement>('a'))?.focus({ preventScroll: true });
}
function degistir(kod: string, y: Partial<Randevu>, odak = `[data-kod="${kod}"]`) { yaz(oku().map((r) => (r.kod === kod ? { ...r, ...y } : r))); ciz(odak); }
function takvimeEkle(r: Randevu, c: C) {
  const z = (d: Date) => `${r.tarih.replaceAll('-', '')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`, b = baslangic(r), k = (s: string) => s.replace(/[\\,;]/g, '\\$&');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cizgi Klinik//TR', 'BEGIN:VEVENT', `UID:${r.kod}@cizgi-klinik`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${z(b)}`, `DTEND:${z(new Date(b.getTime() + c.sure * 60000))}`, `SUMMARY:${k(`Çizgi Klinik, ${c.ad} (${r.kod})`)}`, `LOCATION:${k(v.konum)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `${r.kod}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
kok.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return;
  if ('ornek' in b.dataset) { const c = cizgiler.find((x) => x.id === 'muayene')!; for (let n = 0; n <= EN_GEC; n++) { const s = bosSaatler(gunSonra(n), c.sure, v.saatler, sureler)[0]; if (s) { yaz([...oku(), { kod: yeniKod(), cizgi: c.id, tarih: gunSonra(n), saat: s, durum: 'bekliyor', durak: 0 }]); break; } } return ciz('.rkart'); }
  const kod = b.closest<HTMLElement>('.rkart')?.dataset.kod, r = oku().find((x) => x.kod === kod); if (!r || !b.dataset.is) return; const c = cizgiler.find((x) => x.id === r.cizgi)!; const is = b.dataset.is, bu = `[data-kod="${kod}"]`;
  if (is !== 'iptal') onay = ''; bildir.textContent = '';
  if (is === 'geldim') degistir(r.kod, { durum: 'klinikte', durak: 0 }, `${bu} [data-is="sonraki"]`);
  else if (is === 'sonraki') r.durak < c.duraklar.length - 1 ? degistir(r.kod, { durak: r.durak + 1 }, `${bu} [data-is="sonraki"]`) : degistir(r.kod, { durum: 'bitti' });
  else if (is === 'degistir') { duzenle = r.kod; ciz(`${bu} [name=tarih]`); } else if (is === 'vazgec') { duzenle = ''; ciz(`${bu} [data-is="degistir"]`); }
  else if (is === 'iptal') { if (onay !== r.kod) { onay = r.kod; ciz(`${bu} [data-is="iptal"]`); } else { onay = ''; degistir(r.kod, { durum: 'iptal' }); bildir.textContent = t.iptalOldu; } }
  else if (is === 'sil') { yaz(oku().filter((x) => x.kod !== r.kod)); ciz('.rkart'); } else if (is === 'takvim') takvimeEkle(r, c);
  if (is === 'geldim' || is === 'sonraki') bildir.textContent = liste.querySelector(`${bu} .rkart-simdi`)?.textContent || t.durum.bitti;
});
ciz(); addEventListener('storage', () => ciz()); addEventListener('pageshow', (e) => { if (e.persisted) ciz(); });
