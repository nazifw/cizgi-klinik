import { oku, yaz, yeniKod, saatBagla } from './randevu';
const f = document.querySelector<HTMLFormElement>('#form')!; const hata = JSON.parse(f.dataset.hata!);
const ozet = f.querySelector<HTMLElement>('.form-ozet')!; const tamam = document.querySelector<HTMLElement>('.tamam')!;
const q = new URLSearchParams(location.search);
for (const k of ['cizgi', 'saat']) { const s = f.elements.namedItem(k) as HTMLSelectElement; const v = q.get(k); if (v && [...s.options].some((o) => o.value === v)) s.value = v; }
const sureler: Record<string, number> = JSON.parse(f.dataset.sure!); const cizgi = f.elements.namedItem('cizgi') as HTMLSelectElement;
const takvim = saatBagla(f.elements.namedItem('tarih') as HTMLInputElement, f.elements.namedItem('saat') as HTMLSelectElement, () => sureler[cizgi.value], sureler); takvim.ilkGun();
const kural: Record<string, (e: HTMLInputElement) => boolean> = {
  tarih: () => takvim.guncelle(),
  ad: (e) => /\S+\s+\S+/.test(e.value.trim()), telefon: (e) => /^\d{10,11}$/.test(e.value.replace(/[\s()+-]/g, '').replace(/^90/, '')),
  eposta: (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.value.trim()), onay: (e) => e.checked,
};
const el = (k: string) => f.elements.namedItem(k) as HTMLInputElement;
function bak(k: string) { const e = el(k), ok = kural[k](e); e.setAttribute('aria-invalid', String(!ok)); document.getElementById(`${k}-h`)!.textContent = ok ? '' : hata[k]; return ok; }
for (const k in kural) { el(k).addEventListener('change', () => { if (el(k).type === 'checkbox' || el(k).value) bak(k); }); el(k).addEventListener('input', () => { if (el(k).getAttribute('aria-invalid') === 'true') bak(k); }); }
cizgi.addEventListener('change', () => bak('tarih'));
f.addEventListener('submit', (e) => {
  e.preventDefault(); const kotu = Object.keys(kural).filter((k) => !bak(k));
  ozet.hidden = !kotu.length; ozet.textContent = kotu.length ? hata.ozet : '';
  if (kotu.length) return el(kotu[0]).focus();
  const deger = (k: string) => (f.elements.namedItem(k) as HTMLSelectElement).value; const kod = yeniKod();
  const oldu = yaz([...oku(), { kod, cizgi: deger('cizgi'), tarih: deger('tarih'), saat: deger('saat'), durum: 'bekliyor', durak: 0 }]);
  const gun = new Date(`${deger('tarih')}T12:00:00`).toLocaleDateString(f.dataset.dil === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', weekday: 'long' });
  tamam.querySelector('.tamam-ozet')!.textContent = `${cizgi.selectedOptions[0].text}, ${gun}, ${(f.elements.namedItem('saat') as HTMLSelectElement).selectedOptions[0].text}${oldu ? `. ${f.dataset.kod}: ${kod}` : ''}`;
  if (!oldu) tamam.querySelector('.tamam-metin')!.textContent = f.dataset.kayitYok!; tamam.querySelector<HTMLElement>('.takip')!.hidden = !oldu;
  f.hidden = true; tamam.hidden = false; tamam.focus();
});
tamam.querySelector('.yeni')!.addEventListener('click', () => { f.reset(); takvim.ilkGun(); for (const k in kural) { el(k).removeAttribute('aria-invalid'); } tamam.hidden = true; f.hidden = false; el('ad').focus(); });
