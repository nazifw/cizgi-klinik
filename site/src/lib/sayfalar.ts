import { yollar, cizgiler } from './icerik';
export const sayfalar = [yollar.ana, ...cizgiler.map((c) => yollar.cizgi(c)), yollar.online, yollar.nasil, yollar.iletisim, yollar.randevularim];
