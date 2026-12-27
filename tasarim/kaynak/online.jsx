// Online on muayene ekrani: 2. durak (harf yonu) acik
function onlineBilesen() { buton("Btn_Simulasyon", "Simülasyonu başlat", 228, "ikincil", "normal"); buton("Btn_Secemiyorum", "Seçemiyorum", 486, "ikincil", "normal", 56); }
function onlineSayfasi() {
  grup("Hero", function () {
    kutu("Hero_Zemin", 0, 88, 1440, 437, RENK.sari); metin("Hero_Baslik", "Online\nön muayene", K(1) - 4, 222, 92, F.h, RENK.murekkep, { l: 94, t: -20 });
    paragraf("Hero_Metin", "Beş durak, yaklaşık 3 dakika. Bu bir simülasyondur, tanı koymaz ve göz muayenesinin yerini tutmaz.", K(8), 238, 20, F.b, RENK.murekkep, KG(5), 30);
    kutu("Ilerleme_Cizgi", 0, 415, 1281, 10, RENK.murekkep); var a = ["Hazırlık", "Harf yönü", "Renkler", "Çizgiler", "Özet"], c = [137, 440, 722, 1001, 1281], t = [149, 441, 722, 1001, 1281];
    for (var i = 0; i < 5; i++) { halka("Ilerleme_Durak_" + (i + 1), c[i], 420, i == 1 ? 50 : 34, i < 2 ? RENK.murekkep : RENK.beyaz, i == 1 ? RENK.beyaz : RENK.murekkep, i == 1 ? 9 : 8); metin("Ilerleme_Ad_" + (i + 1), a[i], t[i], 473, 18, i == 1 ? F.bb : F.b, RENK.murekkep, { a: "orta" }); }
  });
  grup("Simulasyon", function () {
    kutu("Simulasyon_Zemin", 0, 525, 1440, 745, RENK.beyaz); kutu("Sahne", K(1), 589, 612, 520, RENK.beyaz, { r: 12, cizgi: RENK.cizgi, kalin: 2 }); harfE("Sahne_Harf_E", 404, 827, 45, 0);
    grup("Soru", function () {
      var x = K(8); metin("Soru_Sayac", "Sağ göz, 1 / 5", x, 608, 18, F.hb, RENK.mavi); metin("Soru_Baslik", "E\u2019nin kolları hangi\nyöne bakıyor?", x - 1, 657, 40, F.h, RENK.murekkep, { l: 46, t: -20 }); metin("Soru_Yonerge", "Sol gözünüzü avucunuzla kapatın, bastırmayın.", x, 746, 18, F.bb, RENK.murekkep);
      var b = [["Yukari", "Yukarı", 0, 0, 3, 920, 942], ["Sol", "Sol", 1, 0, 2, 1182, 1204], ["Sag", "Sağ", 0, 1, 0, 931, 953], ["Asagi", "Aşağı", 1, 1, 1, 1172, 1194]];
      for (var i = 0; i < 4; i++) { var z = b[i], y = 778 + z[3] * 72, ox = z[5], oy = y + 30, v = [[1, 0], [0, 1], [-1, 0], [0, -1]][z[4]], ux = ox + v[0] * 10, uy = oy + v[1] * 10; kutu("Yon_" + z[0], x + z[2] * 249, y, 237, 60, RENK.beyaz, { r: 6, cizgi: RENK.murekkep, kalin: 2 }); cubuk("Ok_" + z[0], ox - v[0] * 10, oy - v[1] * 10, ux, uy, 4, RENK.murekkep); cubuk("Ok_Uc_1_" + z[0], ux, uy, ux - v[0] * 9 + v[1] * 9, uy - v[1] * 9 + v[0] * 9, 4, RENK.murekkep); cubuk("Ok_Uc_2_" + z[0], ux, uy, ux - v[0] * 9 - v[1] * 9, uy - v[1] * 9 - v[0] * 9, 4, RENK.murekkep); metin("Yon_Yazi_" + z[0], z[1], z[6], oy + 6, 18, F.bb, RENK.murekkep); }
      metin("Soru_Ipucu", "Butonları ya da klavyenin ok tuşlarını kullanın.", x, 940, 16, F.b, RENK.metin2); bil("Btn_Secemiyorum", x, 967, "SO_Btn_Secemiyorum");
    });
    kutu("Acil_Ayrac", K(1), 1149, KG(12), 2, RENK.cizgi); metin("Acil_Yazi", "Ani görme kaybı, şiddetli göz ağrısı, ışık çakmaları ya da göz yaralanmasında bu testi yapmayın; hemen acil servise gidin.", K(1), 1191, 18, F.bb, RENK.kirmizi);
  });
  kapanis(1270); altBilgi(1590); ustMenu(2);
}
