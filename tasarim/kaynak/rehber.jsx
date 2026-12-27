function rBaslik(no, ad, y) { metin("Bolum_" + no, ad, K(1), y, 34, F.h, RENK.murekkep, { l: 40, t: -10 }); kutu("Bolum_Cizgi_" + no, 0, y - 18, 72, 12, RENK.sari); halka("Bolum_Durak_" + no, 78, y - 12, 30, RENK.beyaz, RENK.murekkep, 7); }
function not(ad, t, x, y, o) { return metin(ad, t, x, y, 16, F.b, RENK.metin2, o || { l: 25 }); }
function rehberRenkYazi() {
  grup("Ust", function () { kutu("Ust_Zemin", 0, 0, 1440, 200, RENK.zemin); kutu("Ust_Cizgi", 0, 188, 1440, 12, RENK.sari); bil("Logo_Koyu", K(1), 40, "SO_Logo"); metin("Ust_Baslik", "Stil rehberi", K(1) - 2, 154, 64, F.h, RENK.murekkep, { t: -20 }); });
  grup("Renkler", function () {
    rBaslik(1, "Renkler", 290);
    var r = [["Sarı (ana)", "sari"], ["Mürekkep (ana)", "murekkep"], ["Mavi (ikincil)", "mavi"], ["Kırmızı (ikincil)", "kirmizi"], ["Yeşil (ikincil)", "yesil"], ["Beyaz (nötr)", "beyaz"], ["Zemin (nötr)", "zemin"], ["Çizgi gri (nötr)", "cizgi"], ["İkinci metin (nötr)", "metin2"], ["Pasif (nötr)", "pasif"]];
    for (var i = 0; i < 10; i++) { var x = K(1) + (i % 5) * 244, y = 330 + Math.floor(i / 5) * 190; kutu("Renk_" + r[i][1], x, y, 220, 100, RENK[r[i][1]], { r: 8, cizgi: RENK.cizgi, kalin: 1 }); metin("Renk_Ad_" + r[i][1], r[i][0], x, y + 128, 17, F.bb, RENK.murekkep); not("Renk_Hex_" + r[i][1], "#" + RENK[r[i][1]], x, y + 152); }
  });
  grup("Tipografi", function () {
    rBaslik(2, "Tipografi", 770);
    var t = [["H1", "Çizgiyi takip edin", 100, F.h, "Overpass ExtraBold\n100 / 100 px, mobil 42 / 44", 890], ["H2", "Bir göz muayenesi", 56, F.h, "Overpass ExtraBold\n56 / 60 px, mobil 36 / 40", 1000], ["H3", "Hekim muayenesi", 24, F.hb, "Overpass Bold\n24 / 30 px", 1086], ["Gövde", "Göz muayeneniz siz gelmeden bellidir.", 18, F.b, "Atkinson Hyperlegible Next\n18 / 28 px, mobil 17 / 26", 1166], ["Küçük", "Bugün, örnek takvim", 16, F.b, "Atkinson Hyperlegible Next\n16 / 25 px", 1246]];
    for (var i = 0; i < 5; i++) { var z = t[i]; metin("Yazi_Ad_" + (i + 1), z[0], K(1), z[5], 17, F.bb, RENK.murekkep); metin("Yazi_Ornek_" + (i + 1), z[1], K(2), z[5], z[2], z[3], RENK.murekkep, { l: z[2], t: z[2] > 50 ? -20 : 0 }); not("Yazi_Olcu_" + (i + 1), z[4], K(10), z[5] - 12); }
  });
}
function rehberBilesen() {
  grup("Butonlar", function () {
    rBaslik(3, "Butonlar", 1370); var d = ["Normal", "Hover", "Pasif"];
    for (var j = 0; j < 2; j++) { metin("Buton_Tur_" + j, j ? "İkincil" : "Birincil", K(1), 1442 + j * 110, 17, F.bb, RENK.murekkep); for (var i = 0; i < 3; i++) { var a = "Btn_" + (j ? "Ikincil_" : "Birincil_") + d[i], x = K(3) + i * 204; bil(a, x, 1410 + j * 110, "SO_" + a); not("Buton_Durum_" + j + i, d[i], x, 1488 + j * 110); } var fx = K(9); kutu("Buton_Odak_" + j, fx - 6, 1404 + j * 110, 168, 64, RENK.beyaz, { r: 10, cizgi: RENK.mavi, kalin: 3 }); bil("Btn_" + (j ? "Ikincil" : "Birincil") + "_Normal", fx, 1410 + j * 110, "SO_Btn_Odak_" + j); not("Buton_Odak_Ad_" + j, "Klavye odağı", fx, 1488 + j * 110); }
  });
  grup("Form", function () {
    rBaslik(4, "Form elemanları", 1700);
    var f = [["Ad soyad", "Adınız", RENK.metin2, 2, "Normal"], ["Telefon", "0500 000 00 00", RENK.mavi, 3, "Odak"], ["E-posta", "ornek@", RENK.kirmizi, 3, "@ işaretinden sonrasını ekleyin."]];
    for (var i = 0; i < 3; i++) { var x = K(1 + i * 4); metin("Alan_Ad_" + (i + 1), f[i][0], x, 1752, 17, F.bb, RENK.murekkep); kutu("Alan_" + (i + 1), x, 1766, KG(4), 56, RENK.beyaz, { r: 6, cizgi: f[i][2], kalin: f[i][3] }); metin("Alan_Yazi_" + (i + 1), f[i][1], x + 18, 1800, 18, F.b, i ? RENK.murekkep : RENK.metin2); metin("Alan_Not_" + (i + 1), f[i][4], x, 1848, 16, i == 2 ? F.bb : F.b, i == 2 ? RENK.kirmizi : RENK.metin2); }
    metin("Secim_Ad", "Çizgi", K(1), 1902, 17, F.bb, RENK.murekkep); kutu("Secim", K(1), 1916, KG(4), 56, RENK.beyaz, { r: 6, cizgi: RENK.metin2, kalin: 2 }); metin("Secim_Yazi", "Göz muayenesi", K(1) + 18, 1950, 18, F.b, RENK.murekkep); cubuk("Secim_Ok_1", K(4) + 40, 1940, K(4) + 48, 1948, 4, RENK.murekkep); cubuk("Secim_Ok_2", K(4) + 48, 1948, K(4) + 56, 1940, 4, RENK.murekkep);
    kutu("Onay_Acik", K(5), 1928, 32, 32, RENK.murekkep, { r: 6 }); cubuk("Onay_1", K(5) + 9, 1945, K(5) + 14, 1950, 4, RENK.beyaz); cubuk("Onay_2", K(5) + 14, 1950, K(5) + 24, 1939, 4, RENK.beyaz); metin("Onay_Yazi", "Seçili onay kutusu", K(5) + 46, 1950, 17, F.b, RENK.murekkep);
    halka("Radyo_Secili", K(9) + 16, 1944, 32, RENK.beyaz, RENK.murekkep, 9); metin("Radyo_Yazi", "Seçili durak", K(9) + 46, 1950, 17, F.b, RENK.murekkep); halka("Radyo_Bos", K(11) + 16, 1944, 32, RENK.beyaz, RENK.murekkep, 3); metin("Radyo_Yazi_2", "Boş durak", K(11) + 46, 1950, 17, F.b, RENK.murekkep);
  });
  grup("Ikonlar", function () {
    rBaslik(5, "İkonlar, boşluk ve köşe", 2080); var m = RENK.murekkep, y = 2120;
    function I(n, ad, fn) { var x = K(1) + n * 128; grup("Ikon_" + ad, function () { fn(x, y); }); }
    I(0, "Takvim", function (x, y) { kutu("a", x, y + 6, 40, 36, m, { r: 5, dolgusuz: true, cizgi: m, kalin: 4 }); cubuk("b", x + 2, y + 18, x + 38, y + 18, 4, m); cubuk("c", x + 12, y + 2, x + 12, y + 9, 4, m); cubuk("d", x + 28, y + 2, x + 28, y + 9, 4, m); });
    I(1, "Saat", function (x, y) { kutu("a", x, y + 2, 40, 40, m, { r: 20, dolgusuz: true, cizgi: m, kalin: 4 }); cubuk("b", x + 20, y + 22, x + 20, y + 12, 4, m); cubuk("c", x + 20, y + 22, x + 28, y + 26, 4, m); });
    I(2, "Telefon", function (x, y) { kutu("a", x + 8, y, 26, 44, m, { r: 6, dolgusuz: true, cizgi: m, kalin: 4 }); cubuk("b", x + 19, y + 35, x + 23, y + 35, 4, m); });
    I(3, "Ok", function (x, y) { cubuk("a", x + 2, y + 22, x + 36, y + 22, 4, m); cubuk("b", x + 36, y + 22, x + 24, y + 10, 4, m); cubuk("c", x + 36, y + 22, x + 24, y + 34, 4, m); });
    I(4, "Arti", function (x, y) { cubuk("a", x + 4, y + 22, x + 36, y + 22, 4, m); cubuk("b", x + 20, y + 6, x + 20, y + 38, 4, m); });
    bil("Ikon_Menu", K(1) + 5 * 128, y + 9, "SO_Ikon_Menu"); bil("Ikon_Kapat", K(1) + 6 * 128, y + 10, "SO_Ikon_Kapat");
    not("Ikon_Not", "4 px çizgi, yuvarlak uç, 44 px dokunma alanı", K(1), 2206);
    var b = [8, 12, 24, 48, 96], bx = K(1); for (var i = 0; i < 5; i++) { kutu("Bosluk_" + b[i], bx, 2250, b[i], 40, RENK.sari); not("Bosluk_Yazi_" + b[i], b[i] + "", bx, 2316); bx += b[i] + 48; }
    var r = [6, 8, 12]; for (var i = 0; i < 3; i++) { var x = K(8) + i * 160; kutu("Kose_" + r[i], x, 2240, 110, 60, RENK.zemin, { r: r[i], cizgi: m, kalin: 2 }); not("Kose_Yazi_" + r[i], "Köşe " + r[i], x, 2326); }
  });
}
