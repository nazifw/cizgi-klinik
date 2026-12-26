const f = document.querySelector<HTMLFormElement>('#form')!; const hata = JSON.parse(f.dataset.hata!);
const ozet = f.querySelector<HTMLElement>('.form-ozet')!; const tamam = document.querySelector<HTMLElement>('.tamam')!;
const q = new URLSearchParams(location.search);
for (const k of ['cizgi', 'saat']) { const s = f.elements.namedItem(k) as HTMLSelectElement; const v = q.get(k); if (v && [...s.options].some((o) => o.value === v)) s.value = v; }
const kural: Record<string, (e: HTMLInputElement) => boolean> = {
  ad: (e) => /\S+\s+\S+/.test(e.value.trim()), telefon: (e) => /^\d{10,11}$/.test(e.value.replace(/[\s()+-]/g, '').replace(/^90/, '')),
  eposta: (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.value.trim()), onay: (e) => e.checked,
};
const el = (k: string) => f.elements.namedItem(k) as HTMLInputElement;
function bak(k: string) { const e = el(k), ok = kural[k](e); e.setAttribute('aria-invalid', String(!ok)); document.getElementById(`${k}-h`)!.textContent = ok ? '' : hata[k]; return ok; }
for (const k in kural) { el(k).addEventListener('change', () => { if (el(k).type === 'checkbox' || el(k).value) bak(k); }); el(k).addEventListener('input', () => { if (el(k).getAttribute('aria-invalid') === 'true') bak(k); }); }
f.addEventListener('submit', (e) => {
  e.preventDefault(); const kotu = Object.keys(kural).filter((k) => !bak(k));
  ozet.hidden = !kotu.length; ozet.textContent = kotu.length ? hata.ozet : '';
  if (kotu.length) return el(kotu[0]).focus();
  const yazi = (k: string) => (f.elements.namedItem(k) as HTMLSelectElement).selectedOptions[0].text;
  tamam.querySelector('.tamam-ozet')!.textContent = `${yazi('cizgi')}, ${yazi('saat')}`; f.hidden = true; tamam.hidden = false; tamam.focus();
});
tamam.querySelector('.yeni')!.addEventListener('click', () => { f.reset(); for (const k in kural) { el(k).removeAttribute('aria-invalid'); } tamam.hidden = true; f.hidden = false; el('ad').focus(); });
