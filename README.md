# Çizgi Klinik

Kurgusal bir akıllı göz kliniği için iki dilli (Türkçe / İngilizce), mobile first web sitesi. Fikir, hastane zeminlerindeki renkli yönlendirme çizgilerinden gelir: her ziyaret durakları ve süreleri belli bir çizgidir. Arayüz önce Photoshop'ta tasarlandı, sonra koda aktarıldı.

**Canlı site:** https://nazifw.github.io/cizgi-klinik/

> Öğrenci projesidir. Gerçek bir sağlık kuruluşu değildir; form hiçbir yere veri göndermez.

## Online ön muayene simülasyonu

`/online-muayene/` sayfasında sekiz durak vardır: ekran ayarı, harf yönü, kontrast, renkler, çizgiler (Amsler karesi), astigmat çarkı, göz yorgunluğu ve özet. Renk levhaları tarayıcıda çizilir. Simülasyon tanı koymaz; yanıtlar kaydedilmez ve gönderilmez. Kod: `site/src/lib/sim.ts`.

## Randevu takibi

İletişim formundan alınan randevu `/randevularim/` sayfasında durak durak izlenir; saati değiştirilebilir, iptal edilebilir, takvime (.ics) eklenebilir. Sunucu yoktur: yalnızca hizmet, tarih, saat, durum ve randevu kodu tarayıcıda (localStorage) durur. Ad, telefon ve e-posta saklanmaz. Klinikteki ilerleme bir canlandırmadır. Kod: `site/src/lib/randevu.ts`, `takip.ts`.

## Etkileşimli görseller ve tema

- Klinik kat planı: her hizmetin çizgisi odalardan geçer (`Plan.astro`)
- Göz kesiti ve hangi durakta neye bakıldığı (`Goz.astro`)
- Miyop, hipermetrop, katarakt ve glokom için temsili görme canlandırması (`Manzara.astro`)
- Açık ve koyu tema; seçim tarayıcıda hatırlanır (`tema.ts`)

## Teknolojiler

- [Astro](https://astro.build) (statik çıktı), TypeScript, saf CSS
- Tasarım değişkenleri: `site/src/styles/tokens.css` (açık tema stil rehberiyle aynı değerleri kullanır)
- GitHub Actions ve GitHub Pages
- Photoshop ExtendScript: `tasarim/kaynak/` (PSD'leri üreten kaynak dosyalar)

## Kurulum

Node.js 22 veya üstü gerekir.

```bash
git clone https://github.com/nazifw/cizgi-klinik.git
cd cizgi-klinik/site
npm install
npm run dev      # http://localhost:4321/cizgi-klinik/
npm run build    # çıktı: site/dist
```

## Yapı

| Yol | İçerik |
|---|---|
| `site/src/lib/icerik.ts` | Tüm metinler (TR/EN), hizmetler ve sayfa adresleri |
| `site/src/lib/online.ts`, `sim.ts` | Online ön muayene metinleri ve simülasyon kodu |
| `site/src/components/` | Header, Footer, Buton, Durak, Kapanis, Gorsel, Layout |
| `site/src/views/` | Sayfa şablonları; TR ve EN aynı şablonu kullanır |
| `tasarim/kaynak/` | Photoshop çizim motoru ve ekran kaynakları |

## Yapay zekâ kullanımı

Tasarım ve kod, Claude Code ve impeccable skill'i yardımıyla hazırlandı.

## Kaynaklar

- Koridor: [W.carter](https://commons.wikimedia.org/wiki/File:Corridor_on_the_second_level_-_N%C3%84L_hospital_1.jpg), CC0
- Foropter: [Tony Webster](<https://commons.wikimedia.org/wiki/File:Eye_Exam_-_Eye_Doctor_(52953506780).jpg>), CC BY 2.0 (kırpıldı)
- Göz tablosu ve gözlük: [Ken Teegardin](<https://commons.wikimedia.org/wiki/File:Vision_Of_Eyechart_With_Glasses_(5547069087).jpg>), CC BY-SA 2.0 (kırpıldı; kırpılmış hali de CC BY-SA 2.0)
- Fontlar: [Overpass](https://fonts.google.com/specimen/Overpass) ve [Atkinson Hyperlegible Next](https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next), SIL Open Font License
