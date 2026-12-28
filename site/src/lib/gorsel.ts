// Secici: radyo dugmesi degisince kapsayicinin data-secili degeri ve ilgili aciklama degisir. Gorseli CSS cizer.
document.querySelectorAll<HTMLElement>('[data-secici]').forEach((k) => {
  const uygula = () => {
    const s = k.querySelector<HTMLInputElement>('input[type=radio]:checked')?.value; if (!s) return; k.dataset.secili = s;
    k.querySelectorAll<HTMLElement>('[data-p]').forEach((p) => (p.hidden = p.dataset.p !== s)); k.querySelectorAll<SVGElement>('.plan').forEach((p) => (p.dataset.secili = s));
    const r = k.querySelector<HTMLInputElement>('input[type=range]'); if (r) { k.style.setProperty('--guc', String(Number(r.value) / 100)); r.disabled = s === 'net'; }
  };
  k.addEventListener('input', uygula); uygula(); addEventListener('pageshow', uygula);
});
