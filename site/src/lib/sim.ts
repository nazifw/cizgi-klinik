// Online on muayene simulasyonu. Yanitlar yalnizca bu sayfanin belleginde durur.
const kok = document.querySelector<HTMLElement>('.sim')!; const t = JSON.parse(kok.dataset.metin!);
const $ = <T extends Element>(s: string, k: ParentNode = kok) => k.querySelector<T>(s)!;
const asamalar = [...kok.querySelectorAll<HTMLElement>('.asama')]; const adimlar = [...document.querySelectorAll('.ilerleme li')];
const BOY = [12, 7, 4, 2.5, 1.6]; // harf yuksekligi, mm
const LEVHA: { sayi: string; secenek: string[]; on: string[]; arka: string[] }[] = [
  { sayi: '12', secenek: ['12', '17', '42'], on: ['#C2331B', '#A92A15', '#D4472E'], arka: ['#CBD4CE', '#B4C2BA', '#DDE3DF'] },
  { sayi: '6', secenek: ['8', '6', '5'], on: ['#D9843B', '#C96F2B', '#E59E5C'], arka: ['#8FA24A', '#7B9140', '#A8B665'] },
  { sayi: '74', secenek: ['21', '71', '74'], on: ['#6F9E5B', '#5C8C4B', '#8AB274'], arka: ['#D08A5A', '#C07A4B', '#DFA57C'] },
];
let asama = 0, i = 0, yon = 0, pxmm = 324 / 85.6; let harf = [0, 0], renk = 0, cizgi = [true, true];
const doldur = (s: string, a: number, b: number) => s.replace('-1', String(a)).replace('-2', String(b));
const rastgele = (n: number) => Math.floor(Math.random() * n);

function git(n: number) {
  asama = n; i = 0; asamalar.forEach((a, k) => (a.hidden = k !== n));
  adimlar.forEach((a, k) => { a.classList.toggle('gecti', k < n); k === n ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); });
  if (n === 1) harfCiz(); if (n === 2) levhaCiz(); if (n === 3) cizgiCiz(); if (n === 4) ozetle();
  $<HTMLElement>('h2', asamalar[n]).focus({ preventScroll: true });
  const y = kok.getBoundingClientRect().top; if (y < 60 || y > (innerWidth < 1024 ? 120 : innerHeight * .6)) kok.scrollIntoView({ block: 'start' });
}
function sayac(yazi: string) { $('.sayac', asamalar[asama]).textContent = yazi; }
function harfCiz() {
  const sol = i >= BOY.length, e = $<SVGElement>('.harf'), k = devicePixelRatio || 1;
  let y = rastgele(4); if (y === yon) y = (y + 1) % 4; yon = y;
  // 5 birimlik harf, birim basina tam cihaz pikseli: kucuk boylarda bulaniklasmaz
  const boy = Math.max(1, Math.round((BOY[i % BOY.length] * pxmm * k) / 5)) * 5 / k;
  e.style.width = e.style.height = `${boy}px`; e.style.rotate = `${yon * 90}deg`;
  sayac(`${sol ? t.sol : t.sag}, ${(i % BOY.length) + 1} / ${BOY.length}`);
  const yn = $('.yonerge', asamalar[1]), m = sol ? t.kapatSag : t.kapatSol; if (yn.textContent !== m) yn.textContent = m;
}
function yanitla(y: number) { if (asama !== 1) return; if (y === yon) harf[i >= BOY.length ? 1 : 0]++; i++; i < BOY.length * 2 ? harfCiz() : git(2); }

function levhaCiz() {
  const l = LEVHA[i], c = $<HTMLCanvasElement>('.levha'), N = c.width, x = c.getContext('2d', { willReadFrequently: true })!;
  x.clearRect(0, 0, N, N); x.font = `800 ${l.sayi.length > 1 ? 470 : 600}px Overpass, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const o = x.measureText(l.sayi); x.fillText(l.sayi, N / 2, N / 2 + (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2);
  const maske = x.getImageData(0, 0, N, N).data; x.clearRect(0, 0, N, N);
  const h = 44, kova = new Map<string, number[][]>(); const ic = (a: number, b: number) => maske[(Math.round(b) * N + Math.round(a)) * 4 + 3] > 128;
  for (let n = 0; n < 16000; n++) {
    const r = n < 1500 ? 15 + Math.random() * 6 : n < 6000 ? 9 + Math.random() * 5 : 5 + Math.random() * 3, a = rastgele(N), b = rastgele(N);
    if (Math.hypot(a - N / 2, b - N / 2) > N / 2 - r - 4) continue;
    const p = Math.floor(a / h), q = Math.floor(b / h); let bos = true;
    for (let u = p - 1; bos && u <= p + 1; u++) for (let v = q - 1; bos && v <= q + 1; v++) for (const d of kova.get(`${u},${v}`) ?? []) if (Math.hypot(a - d[0], b - d[1]) < r + d[2] + 2) { bos = false; break; }
    if (!bos) continue;
    const k = `${p},${q}`; kova.has(k) ? kova.get(k)!.push([a, b, r]) : kova.set(k, [[a, b, r]]);
    const renkler = ic(a, b) ? l.on : l.arka; x.fillStyle = renkler[rastgele(3)]; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill();
  }
  sayac(`${t.levha} ${i + 1} / ${LEVHA.length}`);
  $('.sayilar').replaceChildren(...l.secenek.map((s) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sayi'; b.dataset.sayi = s; b.textContent = s; return b; }));
}
function cizgiCiz() { sayac(i ? t.sol : t.sag); $('.yonerge', asamalar[3]).textContent = i ? t.kapatSag : t.kapatSol; }

function ozetle() {
  const n = BOY.length, yaz = (k: number, s: string) => ($(`[data-dokum="${k}"]`).textContent = s);
  yaz(0, `${t.sag}: ${doldur(t.satir, harf[0], n)}.\n${t.sol}: ${doldur(t.satir, harf[1], n)}.`); yaz(1, `${doldur(t.levhaSon, renk, LEVHA.length)}.`);
  yaz(2, `${t.sag}: ${cizgi[0] ? t.duz : t.bozuk}.\n${t.sol}: ${cizgi[1] ? t.duz : t.bozuk}.`);
  const d = cizgi.includes(false) ? 2 : Math.min(...harf) < n - 1 || renk < LEVHA.length ? 1 : 0;
  $('.sonuc').textContent = t.sonuc[d]; $('.sonuc-metin').textContent = t.sonucMetin[d];
}
kok.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return; const v = b.dataset;
  if ('basla' in v) git(1); else if (v.yon) yanitla(Number(v.yon));
  else if (v.sayi) { if (v.sayi === LEVHA[i].sayi) renk++; i++; if (i < LEVHA.length) { levhaCiz(); $<HTMLElement>('h2', asamalar[2]).focus({ preventScroll: true }); } else git(3); }
  else if (v.cizgi) { cizgi[i] = v.cizgi === '1'; i++; i < 2 ? cizgiCiz() : git(4); }
  else if ('bastan' in v) { harf = [0, 0]; renk = 0; cizgi = [true, true]; git(0); }
});
const TUS: Record<string, number> = { ArrowRight: 0, ArrowDown: 1, ArrowLeft: 2, ArrowUp: 3 };
document.addEventListener('keydown', (e) => { if (asama === 1 && e.key in TUS && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); yanitla(TUS[e.key]); } });
const ayar = $<HTMLInputElement>('.kart-ayar'); const kart = $<HTMLElement>('.kart');
// Dar ekrana kartin uzun kenari sigmaz: orada kart dik cizilir ve kisa kenari (53,98 mm) olculur
const dar = matchMedia('(max-width: 767px)');
function boyutla() { pxmm = Number(ayar.value) / 85.6; kart.style.width = `${pxmm * (dar.matches ? 53.98 : 85.6)}px`; }
dar.addEventListener('change', boyutla); if (matchMedia('(pointer: coarse)').matches) ayar.value = '500';
ayar.addEventListener('input', boyutla);
$<HTMLElement>('.sim-ic').hidden = false; boyutla();
