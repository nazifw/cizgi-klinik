var DURAK = [
  ["Karşılama", "5 dk", "Giriş", "Telefonunuzdaki kodu okutun. Çizginiz açılır, ilk odanız ekranda görünür."],
  ["Ölçümler", "10 dk", "Oda 1", "Göz numaranız ve göz tansiyonunuz ölçülür. Değerler dosyanıza yazılır, tekrar sorulmaz."],
  ["Damla ve bekleme", "20 dk", "Oda 2", "Hekim gerekli görürse damla damlatılır. Göz bebeğiniz büyürken telefonunuz kalan süreyi gösterir."],
  ["Hekim muayenesi", "20 dk", "Oda 4", "Hekim göz dibinize bakar, gördüğünü sade bir dille anlatır ve sorularınızı yanıtlar."],
  ["Planınız", "5 dk", "Oda 4", "Reçeteniz ve kontrol tarihiniz birlikte yazılır, telefonunuza gönderilir."]
];
function muayeneSayfasi() {
  grup("Hero", function () {
    kutu("Hero_Zemin", 0, 88, 1440, 592, RENK.yesil);
    metin("Hero_Baslik", "Göz\nmuayenesi", K(1) - 5, 251, 112, F.h, RENK.beyaz, { l: 112, t: -20 });
    paragraf("Hero_Metin", "Ölçüm, damla ve hekim muayenesi tek ziyarette. Beş durak, yaklaşık 60 dakika.", K(8), 202, 22, F.b, RENK.beyaz, KG(5), 33);
    bil("Btn_Birincil_Normal", K(8), 268, "SO_Btn_Randevu");
    kutu("Hero_Cizgi", 0, 503, K(1) + 14 + 4 * 252, 14, RENK.beyaz);
    for (var i = 0; i < 5; i++) { var x = K(1) + i * 252; halka("Hero_Durak_" + (i + 1), x + 20, 510, 40, RENK.yesil, RENK.beyaz, 9); metin("Hero_Durak_Ad_" + (i + 1), DURAK[i][0], x, 574, 24, F.hb, RENK.beyaz); metin("Hero_Durak_Sure_" + (i + 1), DURAK[i][1], x, 606, 18, F.b, RENK.beyaz); }
  });
  grup("Durak_Durak", function () {
    kutu("Duraklar_Zemin", 0, 680, 1440, 900, RENK.beyaz);
    metin("Duraklar_Baslik", "Durak durak ziyaretiniz", K(1) - 2, 800, 56, F.h, RENK.murekkep, { l: 60, t: -20 });
    for (var i = 0; i < 5; i++) {
      var y = 860 + i * 128; kutu("Satir_Ayrac_" + (i + 1), K(1), y, KG(12), 2, i ? RENK.cizgi : RENK.murekkep);
      metin("Satir_Sure_" + (i + 1), DURAK[i][1], K(1), y + 60, 34, F.h, RENK.yesil); metin("Satir_Ad_" + (i + 1), DURAK[i][0], K(3), y + 58, 28, F.hb, RENK.murekkep);
      paragraf("Satir_Metin_" + (i + 1), DURAK[i][3], K(6) + 24, y + 48, 18, F.b, RENK.metin2, 480, 28); metin("Satir_Oda_" + (i + 1), DURAK[i][2], K(12) + 78, y + 50, 18, F.bb, RENK.murekkep, { a: "sag" });
    }
  });
  grup("Gelmeden_Once", function () {
    kutu("Hazirlik_Zemin", 0, 1580, 1440, 640, RENK.zemin); foto("Foto_Gozluk", KOK + "/gorsel/gozluk.jpg", 0, 1580, K(6), 640, .2, .5);
    metin("Hazirlik_Baslik", "Gelmeden önce", K(7), 1710, 56, F.h, RENK.murekkep, { l: 60, t: -20 });
    var h = [["Araba kullanmadan gelin", "Damla damlatılırsa görmeniz birkaç saat bulanıklaşabilir."], ["Gözlük ve lensinizi getirin", "Lensi ne zaman çıkaracağınız randevu onayınızda yazar."], ["Güneş gözlüğü alın", "Damladan sonra ışık sizi rahatsız edebilir."]];
    for (var i = 0; i < 3; i++) { var y = 1790 + i * 120; kutu("Onay_Kutu_" + (i + 1), K(7), y, 32, 32, RENK.yesil, { r: 6 }); cubuk("Onay_A_" + (i + 1), K(7) + 9, y + 17, K(7) + 14, y + 22, 4, RENK.beyaz); cubuk("Onay_B_" + (i + 1), K(7) + 14, y + 22, K(7) + 24, y + 11, 4, RENK.beyaz); metin("Hazirlik_Ad_" + (i + 1), h[i][0], K(7) + 56, y + 25, 24, F.hb, RENK.murekkep); metin("Hazirlik_Metin_" + (i + 1), h[i][1], K(7) + 56, y + 58, 18, F.b, RENK.metin2); }
  });
  kapanis(2220); altBilgi(2540); ustMenu(1);
}
function nasilSayfasi() {
  grup("Hero", function () {
    foto("Foto_Koridor", KOK + "/gorsel/koridor.jpg", 0, 88, 1440, 660, .5, .42);
    kutu("Tabela_Aski_1", K(2), 88, 6, 110, RENK.murekkep); kutu("Tabela_Aski_2", K(8), 88, 6, 110, RENK.murekkep);
    kutu("Tabela", K(1), 196, KG(8), 320, RENK.murekkep, { r: 8 }); kutu("Tabela_Cizgi", K(1), 476, KG(8), 14, RENK.sari);
    metin("Hero_Baslik", "Nasıl işler", K(1) + 36, 322, 104, F.h, RENK.beyaz, { l: 104, t: -25 });
    paragraf("Hero_Metin", "Randevudan sonuca kadar her adımda sıradaki durağı bilirsiniz.", K(1) + 42, 390, 22, F.b, RENK.beyaz, 640, 33);
  });
  var e = [["Gelmeden", "Çizginizi seçin", "Hizmeti ve saati seçin. Duraklarınız ve süreleri hemen görünür.", "Kısa formu doldurun", "Şikayet, ilaç ve geçmiş bilgisi klinikte tekrar sorulmaz."], ["Klinikte", "Kodunuzu okutun", "Karşılamada sıra numarası yoktur, çizginiz telefonunuzda açılır.", "Durakları izleyin", "Oda, bekleme süresi ve gecikme varsa yeni saat ekranda yazar."], ["Eve dönünce", "Sonucu okuyun", "Her değerin yanında hekiminizin kısa ve sade notu bulunur.", "Sonraki durağı görün", "Kontrol tarihi ve yapılacaklar tek listede kalır."]];
  grup("Adimlar", function () {
    kutu("Adimlar_Zemin", 0, 748, 1440, 912, RENK.beyaz); kutu("Adimlar_Cizgi", K(5) + 8, 748, 16, 912, RENK.sari);
    for (var i = 0; i < 3; i++) {
      var y = 880 + i * 280; metin("Adim_Baslik_" + (i + 1), e[i][0], K(1) - 2, y + 18, 56, F.h, RENK.murekkep, { l: 60, t: -20 }); halka("Adim_Durak_" + (i + 1), K(5) + 16, y, 56, RENK.beyaz, RENK.murekkep, 12);
      for (var j = 0; j < 2; j++) { var x = K(6) + j * 357; metin("Adim_Ad_" + (i + 1) + "_" + (j + 1), e[i][1 + j * 2], x, y + 9, 26, F.hb, RENK.murekkep); paragraf("Adim_Metin_" + (i + 1) + "_" + (j + 1), e[i][2 + j * 2], x, y + 46, 18, F.b, RENK.metin2, 310, 28); }
    }
  });
  grup("Verileriniz", function () {
    kutu("Veri_Zemin", 0, 1660, 1440, 680, RENK.mavi); metin("Veri_Baslik", "Verileriniz\nsizin çizginizde.", K(1) - 2, 1790, 56, F.h, RENK.beyaz, { l: 60, t: -20 });
    var q = ["Sonuçlarımı kim görür?", "Telefonum yoksa ne olur?", "Randevumu değiştirebilir miyim?", "Yakınım adıma takip edebilir mi?"], y = 1740;
    for (var i = 0; i < 4; i++) { kutu("Soru_Ayrac_" + (i + 1), K(7), y, KG(6), 2, RENK.beyaz); metin("Soru_" + (i + 1), q[i], K(7), y + 52, 24, F.hb, RENK.beyaz); cubuk("Soru_Yatay_" + (i + 1), K(12) + 56, y + 43, K(12) + 74, y + 43, 4, RENK.beyaz); if (i) cubuk("Soru_Dikey_" + (i + 1), K(12) + 65, y + 34, K(12) + 65, y + 52, 4, RENK.beyaz); if (!i) paragraf("Cevap_1", "Siz ve sizi gören hekim. Başka biriyle paylaşmak isterseniz izni siz verir, istediğinizde geri alırsınız.", K(7), y + 90, 18, F.b, RENK.beyaz, 520, 28); y += i ? 88 : 176; }
  });
  kapanis(2340); altBilgi(2660); ustMenu(3);
}
