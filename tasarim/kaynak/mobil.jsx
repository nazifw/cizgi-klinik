// Mobil ekranlar: 390x844, kenar 24, tek kolon
function mBilesen() {
  buton("Btn_Mobil_Normal", "Randevu al", 342, "birincil", "normal", 56);
  bilesen("Ikon_Menu", 44, 44, function () { for (var i = 0; i < 3; i++) kutu("Menu_Cizgi_" + (i + 1), 8, 12 + i * 9, 28, 4, RENK.murekkep, { r: 2 }); });
  bilesen("Ikon_Kapat", 44, 44, function () { cubuk("Kapat_1", 12, 12, 32, 32, 4, RENK.murekkep); cubuk("Kapat_2", 32, 12, 12, 32, 4, RENK.murekkep); });
}
function mUst(ikon) { grup("Header", function () { kutu("Header_Zemin", 0, 0, 390, 64, RENK.beyaz); bil("Logo_Koyu", 24, 18, "SO_Logo"); if (ikon == "Ikon_Menu") bil(ikon, 330, 20, "SO_Ikon_Menu"); else bil(ikon, 334, 20, "SO_Ikon_Kapat"); }); }
function mAna() {
  kutu("Zemin", 0, 0, 390, 844, RENK.sari);
  metin("Baslik", "Çizgiyi takip edin,\nsıranızı bilin.", 22, 126, 42, F.h, RENK.murekkep, { l: 44, t: -20 });
  paragraf("Metin", "Hangi oda, kaç dakika, sırada ne var: ziyaretiniz siz gelmeden belli.", 24, 206, 17, F.b, RENK.murekkep, 342, 26);
  grup("Hizmet_Secimi", function () { var a = ["Check-up", "Genel muayene", "Laboratuvar"], w = [104, 146, 130], x = 24; for (var i = 0; i < 3; i++) { kutu("Sekme_" + (i + 1), x, 256, w[i], 44, i ? RENK.sari : RENK.murekkep, { r: 6, cizgi: RENK.murekkep, kalin: 2 }); metin("Sekme_Yazi_" + (i + 1), a[i], x + w[i] / 2, 284, 16, F.bs, i ? RENK.murekkep : RENK.beyaz, { a: "orta" }); x += w[i] + 8; } });
  grup("Saat_Cizgisi", function () {
    kutu("Saat_Cizgi", 47, 300, 12, 544, RENK.murekkep); var t = ["10.40", "11.30", "14.20", "16.00"], n = ["bitiş 11.50", "bitiş 12.40", "bitiş 15.30", "bitiş 17.10"];
    for (var i = 0; i < 4; i++) { var y = 350 + i * 76, k = i == 2; halka("Durak_" + (i + 1), 53, y, k ? 52 : 34, k ? RENK.murekkep : RENK.beyaz, k ? RENK.beyaz : RENK.murekkep, k ? 9 : 8); metin("Saat_" + (i + 1), t[i], 96, y + (k ? 14 : 10), k ? 40 : 28, k ? F.h : F.hb, RENK.murekkep); metin("Saat_Not_" + (i + 1), n[i], 366, y + 7, 16, k ? F.bb : F.b, RENK.murekkep, { a: "sag" }); }
  });
  grup("Ozet", function () { kutu("Ozet_Zemin", 0, 672, 390, 172, RENK.beyaz); metin("Ozet_Yazi", "Check-up, bugün 14.20", 24, 712, 21, F.bb, RENK.murekkep); metin("Ozet_Sure", "5 durak, yaklaşık 70 dakika (örnek takvim)", 24, 740, 16, F.b, RENK.metin2); bil("Btn_Mobil_Normal", 24, 764, "SO_Btn_Randevu"); });
  mUst("Ikon_Menu");
}
function mMenu() {
  kutu("Zemin", 0, 0, 390, 844, RENK.sari); kutu("Menu_Cizgi", 47, 64, 12, 780, RENK.murekkep);
  var a = ["Ana sayfa", "Çizgiler", "Nasıl işler", "İletişim"];
  for (var i = 0; i < 4; i++) { var y = 150 + i * 92; halka("Menu_Durak_" + (i + 1), 53, y, i ? 34 : 50, i ? RENK.beyaz : RENK.murekkep, i ? RENK.murekkep : RENK.beyaz, i ? 8 : 9); metin("Menu_" + (i + 1), a[i], 96, y + 13, 38, F.h, RENK.murekkep, { t: -15 }); }
  grup("Dil", function () { kutu("Dil_TR_Zemin", 96, 520, 120, 48, RENK.murekkep, { r: 6 }); metin("Dil_TR", "Türkçe", 156, 550, 17, F.bb, RENK.beyaz, { a: "orta" }); kutu("Dil_EN_Zemin", 228, 520, 120, 48, RENK.sari, { r: 6, cizgi: RENK.murekkep, kalin: 2 }); metin("Dil_EN", "English", 288, 550, 17, F.bs, RENK.murekkep, { a: "orta" }); });
  metin("Saatler", "Hafta içi 08.00-19.00\nCumartesi 09.00-14.00", 96, 624, 17, F.b, RENK.murekkep, { l: 28 });
  bil("Btn_Mobil_Normal", 24, 764, "SO_Btn_Randevu"); mUst("Ikon_Kapat");
}
function mDetay() {
  kutu("Zemin", 0, 0, 390, 844, RENK.beyaz);
  grup("Hero", function () { kutu("Hero_Zemin", 0, 64, 390, 208, RENK.yesil); metin("Baslik", "Check-up", 21, 150, 64, F.h, RENK.beyaz, { l: 64, t: -25 }); paragraf("Metin", "Ölçüm, kan alma ve hekim görüşmesi tek ziyarette. Yaklaşık 70 dakika.", 24, 196, 17, F.b, RENK.beyaz, 342, 26); });
  grup("Duraklar", function () { kutu("Durak_Cizgi", 47, 272, 12, 448, RENK.yesil); var k = ["Kodunuzu okutun, çizginiz açılsın.", "Boy, kilo, tansiyon ve nabız.", "Tek numune, tek oda.", "Süre sizin sorularınıza ayrılır.", "Sonraki adımlar telefonunuzda."]; for (var i = 0; i < 5; i++) { var y = 318 + i * 84; halka("Durak_" + (i + 1), 53, y, 34, RENK.beyaz, RENK.yesil, 8); metin("Durak_Ad_" + (i + 1), DURAK[i][0], 96, y + 7, 23, F.hb, RENK.murekkep); metin("Durak_Sure_" + (i + 1), DURAK[i][1], 366, y + 7, 17, F.bb, RENK.yesil, { a: "sag" }); metin("Durak_Metin_" + (i + 1), k[i], 96, y + 34, 16, F.b, RENK.metin2); } });
  grup("Alt_Cubuk", function () { kutu("Alt_Zemin", 0, 740, 390, 104, RENK.zemin); bil("Btn_Mobil_Normal", 24, 764, "SO_Btn_Randevu"); });
  mUst("Ikon_Menu");
}
