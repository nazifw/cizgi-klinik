# Product

<!-- impeccable:product-schema 1 -->

> Kararlar kullanici tarafindan devredildi (27.12.2026). "Varsayim" isaretli maddeler odev metninden turetildi, gorusmeyle dogrulanmadi.

## Platform

web

## Stack
Delegated: Astro (statik cikti), saf CSS degiskenleri, az miktarda vanilla JS. Neden: TR/EN sayfalar tek bilesenden uretilir, hizli yuklenir, GitHub Pages / Vercel / Netlify'da yayinlanir.

## Users
- Varsayim: Randevu ve sonuc takibini telefondan yapan 25-55 yas sehirli yetiskinler; cogu zaman iste ya da yolda, tek elle.
- Varsayim: Ebeveyninin randevusunu yoneten yetiskin cocuklar.

## Product Purpose
Kurgusal bir akilli goz kliniginin (27.12.2026 kullanici karari) tanitim ve randevu yonlendirme sitesi. Basari: ziyaretci ilk ekranda ziyaretin nasil ilerledigini anlar ve randevu istegi birakir.

## Positioning
Varsayim: Her ziyaret, gelmeden once durak durak ve sureleriyle bellidir; hasta sirada nerede oldugunu telefonundan gorur.

## Operating Context
Universite final odevi. Ayni tasarim iki derste kullanilir: Grafik Animasyon 1 (PSD) ve Web Tasarimin Temelleri (canli site). Teslim: 29.12.2026 ve 30.12.2026.

## Capabilities and Constraints
- Masaustu 1440 px, 12 kolon; mobil 390x844 px.
- Ana sayfa, 4 hizmet sayfasi, nasil isler, online on muayene, randevularim, iletisim, 404; tamami TR ve EN.
- Online on muayene simulasyonu: 8 durak, tani koymaz, yanit saklamaz. Belirti bildirilirse hekime yonlendirir.
- Form gercek gonderim yapmaz; bunu kullaniciya acikca soyler.
- Randevu takibi sunucusuzdur: kayit localStorage'da durur, ad/telefon/e-posta saklanmaz.
- Iletisim: kurgusal adres (Muratpasa, Antalya), proje sahibinin telefonu ve e-postasi (29.12.2026 kullanici karari).
- PSD dosya ve katman adlarinda Turkce karakter kullanilmaz.

## Evidence on Hand
Gercek hasta, doktor, istatistik, akreditasyon veya yorum YOKTUR; uydurulmaz. Ornek sureler ve ekranlar "ornek" olarak etiketlenir. Sitede kurgusal ogrenci projesi oldugu belirtilir.

## Product Principles
1. Belirsizligi azalt: sirada ne var, ne kadar surer.
2. Tibbi iddia yerine sureci goster.
3. Once telefon.

## Accessibility & Inclusion
WCAG 2.2 AA kontrast, tam klavye kullanimi, en az 44 px dokunma alani, prefers-reduced-motion destegi. Anlam yalnizca renkle verilmez.
