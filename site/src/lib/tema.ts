const kok = document.documentElement; const dugmeler = document.querySelectorAll<HTMLButtonElement>('.tema');
function uygula(t: string) {
  kok.dataset.tema = t; dugmeler.forEach((b) => b.setAttribute('aria-pressed', String(t === 'koyu')));
  document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = t === 'koyu' ? '#0A0F0D' : '#FFC61A';
}
const kayitli = () => { try { return localStorage.getItem('tema') === 'koyu' ? 'koyu' : 'acik'; } catch { return kok.dataset.tema!; } };
uygula(kayitli());
dugmeler.forEach((b) => b.addEventListener('click', () => { const t = kok.dataset.tema === 'koyu' ? 'acik' : 'koyu'; uygula(t); try { localStorage.setItem('tema', t); } catch { /* gizli modda secim yalnizca bu sayfada kalir */ } }));
// Baska sekmede degisirse ya da geri tusuyla eski sayfa acilirsa esitle
addEventListener('storage', (e) => { if (e.key === 'tema') uygula(kayitli()); }); addEventListener('pageshow', (e) => { if (e.persisted) uygula(kayitli()); });
