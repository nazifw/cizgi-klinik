# Çizgi Klinik tasarım sistemi

Fikir: hastane zeminindeki renkli yönlendirme çizgileri. Randevu saatleri ve ziyaret adımları çizgi üzerindeki duraklardır; çizginin uzunluğu süreyi gösterir. Kod karşılığı: `site/src/styles/tokens.css`.

## Renkler
- Sarı `#FFC61A` (ana), mürekkep `#17201C` (metin, buton), beyaz `#FFFFFF`, zemin `#EEF2EF`
- Hizmet renkleri: genel muayene sarı, check-up yeşil `#0B7348`, laboratuvar mavi `#1747C9`, kalp kırmızı `#C2331B`
- Nötrler: çizgi `#CBD4CE`, ikincil metin `#4A5851`, pasif `#DDE3DF` ve `#6B7771`

## Tipografi
- Başlık: Overpass 700/800. H1 100/100 (mobil 42/44), H2 56/60 (36/40), H3 24/30
- Gövde: Atkinson Hyperlegible Next. 18/28 (mobil 17/26), küçük 16/25

## Düzen
- Masaüstü 1440: kenar 120, 12 kolon × 78, boşluk 24. Mobil 390: tek kolon, kenar 24
- Boşluklar 8, 12, 24, 48, 96. Köşeler 6, 8, 12. Dokunma alanı en az 44 px

## Kurallar
- Çizgi her zaman ekran kenarından başlar ve durakta biter; süs olarak kullanılmaz.
- Masaüstünde yatay, mobilde dikey ilerler.
- Hizmet rengi yalnızca o hizmetin çizgisinde ve sayfasında kullanılır.
- `prefers-reduced-motion` açıkken çizim animasyonları çalışmaz.
