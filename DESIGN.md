# Çizgi Klinik tasarım sistemi

Fikir: hastane zeminindeki renkli yönlendirme çizgileri. Randevu saatleri ve ziyaret adımları çizgi üzerindeki duraklardır; çizginin uzunluğu süreyi gösterir. Kod karşılığı: `site/src/styles/tokens.css`.

## Renkler
- Sarı `#FFC61A` (ana), mürekkep `#17201C` (metin, buton), beyaz `#FFFFFF`, zemin `#EEF2EF`
- Hizmet renkleri: çocuk göz sarı, göz muayenesi yeşil `#0B7348`, kontakt lens mavi `#1747C9`, lazer ön muayene kırmızı `#C2331B`
- Nötrler: çizgi `#CBD4CE`, ikincil metin `#4A5851`, pasif `#DDE3DF` ve `#6B7771`

## Koyu tema
Işıkları sönmüş koridor: sarı zemin siyaha (`#0A0F0D`) döner, yönlendirme çizgisi sarı olur. Hizmet renkleri açılır: yeşil `#45C795`, mavi `#93AFFF`, kırmızı `#FF8C75`. Test ekranı iki temada da beyazdır. PSD'ler açık temayı gösterir; koyu tema yalnızca kodda vardır.

## Tipografi
- Başlık: Overpass 700/800. H1 100/100 (mobil 42/44), H2 56/60 (36/40), H3 24/30
- Gövde: Atkinson Hyperlegible Next. 18/28 (mobil 17/26), küçük 16/25

## Düzen
- Masaüstü 1440: kenar 120, 12 kolon × 78, boşluk 24. Mobil 390: tek kolon, kenar 24
- Boşluklar 8, 12, 24, 48, 96. Köşeler 6, 8, 12; etkileşimli görsel çerçeveleri 20. Dokunma alanı en az 44 px

## Kurallar
- Çizgi her zaman ekran kenarından başlar ve durakta biter; süs olarak kullanılmaz.
- Masaüstünde yatay, mobilde dikey ilerler.
- Hizmet rengi, çizgilerde yalnızca o hizmeti gösterir. Mavi ayrıca bilgi bölümlerinde, kırmızı hata ve acil uyarılarında kullanılır.
- Online ön muayenede her adım bir duraktır; sonuç metinleri tanı dili kullanmaz.
- `prefers-reduced-motion` açıkken çizim animasyonları çalışmaz.
