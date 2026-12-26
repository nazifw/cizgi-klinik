const btn = document.querySelector<HTMLButtonElement>('.hamburger')!;
const ust = document.querySelector<HTMLElement>('.ust')!;
const acilir = document.querySelector<HTMLButtonElement>('.acilir > button')!;
const arka = [document.querySelector('main'), document.querySelector('footer')] as HTMLElement[];
const mobil = matchMedia('(max-width: 1023px)');
const panel = (ac: boolean) => acilir.setAttribute('aria-expanded', String(ac));
function menu(ac: boolean) {
  btn.setAttribute('aria-expanded', String(ac)); btn.setAttribute('aria-label', (ac ? btn.dataset.kapat : btn.dataset.ac)!);
  ust.classList.toggle('acik', ac); document.documentElement.classList.toggle('kilit', ac); arka.forEach((e) => (e.inert = ac)); if (!ac) panel(false);
}
btn.addEventListener('click', () => menu(btn.getAttribute('aria-expanded') !== 'true'));
acilir.addEventListener('click', () => panel(acilir.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (acilir.getAttribute('aria-expanded') === 'true') { panel(false); acilir.focus(); } else if (btn.getAttribute('aria-expanded') === 'true') { menu(false); btn.focus(); }
});
document.addEventListener('click', (e) => { if (!mobil.matches && !(e.target as Element).closest('.acilir')) panel(false); });
document.querySelector('.acilir')!.addEventListener('focusout', (e) => { const y = (e as FocusEvent).relatedTarget as Element | null; if (!mobil.matches && y && !y.closest('.acilir')) panel(false); });
mobil.addEventListener('change', () => menu(false));
