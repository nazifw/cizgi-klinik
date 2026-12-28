// Randevu takibi. Sunucu yoktur: kayit yalnizca bu tarayicida (localStorage) durur. Ad, telefon ve e-posta saklanmaz.
export type Durum = 'bekliyor' | 'klinikte' | 'bitti' | 'iptal';
export type Randevu = { kod: string; cizgi: string; tarih: string; saat: string; durum: Durum; durak: number };
const ANAHTAR = 'randevular', DURUMLAR = ['bekliyor', 'klinikte', 'bitti', 'iptal'];
const gecerli = (r: any): r is Randevu => !!r && typeof r.kod === 'string' && typeof r.cizgi === 'string' && /^\d{4}-\d\d-\d\d$/.test(r.tarih) && /^\d\d\.\d\d$/.test(r.saat) && DURUMLAR.includes(r.durum) && Number.isInteger(r.durak);
export function oku(): Randevu[] { try { const l = JSON.parse(localStorage.getItem(ANAHTAR) ?? '[]'); return Array.isArray(l) ? l.filter(gecerli) : []; } catch { return []; } }
export function yaz(l: Randevu[]) { try { localStorage.setItem(ANAHTAR, JSON.stringify(l)); return true; } catch { return false; } }

const iki = (n: number) => String(n).padStart(2, '0');
export const gunYaz = (d: Date) => `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
export const dakika = (s: string) => { const [a, b] = s.split('.').map(Number); return a * 60 + b; };
export const saatten = (dk: number) => `${iki(Math.floor(dk / 60))}.${iki(dk % 60)}`;
export const baslangic = (r: Pick<Randevu, 'tarih' | 'saat'>) => new Date(`${r.tarih}T${r.saat.replace('.', ':')}:00`);
export const gunSonra = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return gunYaz(d); };
export const EN_GEC = 60;

/** Bir gunde alinabilecek saatler: pazar kapali, cumartesi 14.00'te biter, gecmis ve kendi randevularinizla cakisan saatler kapali. */
export function bosSaatler(tarih: string, sure: number, saatler: string[], sureler: Record<string, number>, haric = '') {
  const gun = new Date(`${tarih}T12:00:00`); if (isNaN(gun.getTime()) || tarih < gunSonra(0) || tarih > gunSonra(EN_GEC) || gun.getDay() === 0) return [];
  const dolu = oku().filter((r) => r.tarih === tarih && r.kod !== haric && (r.durum === 'bekliyor' || r.durum === 'klinikte')).map((r) => [dakika(r.saat), dakika(r.saat) + (sureler[r.cizgi] ?? 0)]);
  return saatler.filter((s) => { const a = dakika(s), b = a + sure; return b <= (gun.getDay() === 6 ? 14 : 19) * 60 && baslangic({ tarih, saat: s }) > new Date() && !dolu.some(([x, y]) => a < y && b > x); });
}
export function yeniKod() { const H = 'ABCDEFHJKMNPRSTUVYZ23456789', d = crypto.getRandomValues(new Uint8Array(4)); return 'CK-' + [...d].map((n) => H[n % H.length]).join(''); }

/** Tarih ve saat alanlarini birbirine baglar; kapali saatler secilemez. */
export function saatBagla(tarih: HTMLInputElement, saat: HTMLSelectElement, sure: () => number, sureler: Record<string, number>, haric = '') {
  tarih.min = gunSonra(0); tarih.max = gunSonra(EN_GEC); const hepsi = [...saat.options].map((o) => o.value);
  const guncelle = () => { const bos = bosSaatler(tarih.value, sure(), hepsi, sureler, haric); for (const o of saat.options) o.disabled = !bos.includes(o.value); if (!bos.includes(saat.value)) saat.value = bos[0] ?? ''; return bos.length > 0; };
  const ilkGun = () => { const istek = saat.value; for (const kosul of [(b: string[]) => b.includes(istek), (b: string[]) => b.length > 0]) for (let n = 0; n <= EN_GEC; n++) if (kosul(bosSaatler(gunSonra(n), sure(), hepsi, sureler, haric))) { tarih.value = gunSonra(n); return guncelle(); } return guncelle(); };
  tarih.addEventListener('change', guncelle); return { guncelle, ilkGun };
}
