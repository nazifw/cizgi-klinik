// Masaustu ekranlar: 1440 px, 12 kolon (kenar 120, kolon 78, bosluk 24)
function K(n) { return 120 + (n - 1) * 102; }          // n. kolonun sol kenari
function KG(n) { return n * 102 - 24; }                 // n kolon genisligi
function bil(ad, x, y, isim) { return yerlestir(isim || ad, KOK + "/bilesen/" + ad + ".psd", x, y); }

var CIZGILER = [
  { ad: "Genel muayene", renk: "sari", dk: 25, m: "Şikayetinizi dinleyen, gerekirse sizi doğru çizgiye aktaran ilk görüşme." },
  { ad: "Check-up", renk: "yesil", dk: 70, m: "Ölçüm, kan alma ve hekim görüşmesi tek ziyarette, sırayla." },
  { ad: "Laboratuvar", renk: "mavi", dk: 15, m: "Hekim isteminizle gelin, numunenizi verin, sonucu telefonunuzda açın." },
  { ad: "Kalp", renk: "kirmizi", dk: 45, m: "Tansiyon, EKG ve kardiyoloji görüşmesi aynı koridorda." }
];

function ustMenu(aktif) {
  return grup("Header", function () {
    kutu("Header_Zemin", 0, 0, 1440, 88, RENK.beyaz);
    bil("Logo_Koyu", K(1), 30, "SO_Logo");
    var m = ["Ana sayfa", "Çizgiler", "Nasıl işler", "İletişim"], x = 560;
    for (var i = 0; i < 4; i++) {
      var l = metin("Menu_" + (i + 1), m[i], x, 50, 17, i == aktif ? F.bb : F.b, RENK.murekkep), w = genislik(l);
      if (i == aktif) kutu("Menu_Aktif_Cizgi", x, 82, w, 6, RENK.sari);
      x += w + 36;
    }
    metin("Dil_TR", "TR", 1064, 50, 17, F.bb, RENK.murekkep); metin("Dil_EN", "EN", 1102, 50, 17, F.b, RENK.metin2);
    bil("Btn_Birincil_Normal", 1164, 18, "SO_Btn_Randevu");
  });
}
function altBilgi(y) {
  grup("Footer", function () {
    kutu("Footer_Zemin", 0, y, 1440, 300, RENK.murekkep); bil("Logo_Acik", K(1), y + 56, "SO_Logo_Acik");
    metin("Footer_Not", "Çizgi Klinik kurgusal bir öğrenci projesidir.\nGerçek bir sağlık kuruluşu değildir.", K(1), y + 136, 16, F.b, RENK.cizgi, { l: 25 });
    var s1 = [["Sayfalar", "Ana sayfa\nNasıl işler\nİletişim"], ["Çizgiler", "Genel muayene\nCheck-up\nLaboratuvar\nKalp"], ["Klinik", "Hafta içi 08.00-19.00\nCumartesi 09.00-14.00\nÖrnek Mah. Çizgi Sok. 1"]];
    for (var i = 0; i < 3; i++) { var x = K(6 + i * 2 + (i == 2 ? 1 : 0)); metin("Footer_Baslik_" + (i + 1), s1[i][0], x, y + 76, 17, F.bb, RENK.beyaz); metin("Footer_Liste_" + (i + 1), s1[i][1], x, y + 112, 16, F.b, RENK.cizgi, { l: 32 }); }
  });
}
function kapanis(y) {
  grup("Kapanis", function () {
    kutu("Kapanis_Zemin", 0, y, 1440, 320, RENK.sari);
    kutu("Kapanis_Cizgi", 0, y + 153, K(2) - 10, 14, RENK.murekkep); halka("Kapanis_Durak", K(2) + 10, y + 160, 56, RENK.beyaz, RENK.murekkep, 12);
    metin("Kapanis_Baslik", "Sıradaki durak sizin.", K(3), y + 180, 64, F.h, RENK.murekkep, { l: 68, t: -20 });
    bil("Btn_Birincil_Normal", 1164, y + 134, "SO_Btn_Randevu");
  });
}

function anaSayfa() {
  grup("Hero", function () {
    kutu("Hero_Zemin", 0, 88, 1440, 672, RENK.sari);
    metin("Hero_Baslik", "Çizgiyi takip edin,\nsıranızı bilin.", K(1) - 4, 226, 100, F.h, RENK.murekkep, { l: 100, t: -25 });
    paragraf("Hero_Metin", "Ziyaretiniz siz gelmeden bellidir: hangi oda, kaç dakika, sırada ne var. Saatinizi çizgiden seçin.", K(9) + 24, 252, 20, F.b, RENK.murekkep, 360, 30);
    grup("Hizmet_Secimi", function () {
      var x = K(1), a = ["Genel muayene", "Check-up", "Laboratuvar", "Kalp"], w = [168, 124, 148, 88];
      for (var i = 0; i < 4; i++) { var sec = i == 1; kutu("Sekme_" + (i + 1), x, 404, w[i], 48, sec ? RENK.murekkep : RENK.sari, { r: 6, cizgi: RENK.murekkep, kalin: 2 }); metin("Sekme_Yazi_" + (i + 1), a[i], x + w[i] / 2, 434, 17, F.bs, sec ? RENK.beyaz : RENK.murekkep, { a: "orta" }); x += w[i] + 12; }
      metin("Ornek_Notu", "Bugün, örnek takvim", K(12) + 78, 434, 17, F.b, RENK.murekkep, { a: "sag" });
    });
    grup("Saat_Cizgisi", function () { kutu("Saat_Cizgi", 0, 565, 1440, 14, RENK.murekkep); });
  });
  var saat = ["09.20", "10.40", "11.30", "13.10", "14.20", "16.00"];
  function secim(ad, n) {
    return grup(ad, function () {
      for (var i = 0; i < 6; i++) {
        var cx = K(1 + i * 2) + 39, sec = i == n;
        metin("Saat_" + (i + 1), saat[i], cx, sec ? 522 : 530, sec ? 40 : 26, sec ? F.h : F.hb, RENK.murekkep, { a: "orta" });
        halka("Durak_" + (i + 1), cx, 572, sec ? 60 : 36, sec ? RENK.murekkep : RENK.beyaz, sec ? RENK.beyaz : RENK.murekkep, sec ? 10 : 8);
      }
      kutu("Ozet_Zemin", K(1), 640, KG(12), 84, RENK.beyaz, { r: 8 });
      metin("Ozet_Yazi", "Check-up, bugün " + saat[n], K(1) + 28, 690, 22, F.bb, RENK.murekkep);
      metin("Ozet_Sure", "5 durak, yaklaşık 70 dakika", K(6), 690, 18, F.b, RENK.murekkep);
    });
  }
  var c = {}; c.s1 = secim("Durum_Saat_14_20", 4); c.s2 = secim("Durum_Saat_10_40", 1);
  c.bn = bil("Btn_Birincil_Normal", 1148, 656, "SO_Btn_Hero_Normal"); c.bh = bil("Btn_Birincil_Hover", 1148, 656, "SO_Btn_Hero_Hover");

  grup("Ziyaret", function () {
    kutu("Ziyaret_Zemin", 0, 760, 1440, 800, RENK.beyaz);
    foto("Foto_Koridor", KOK + "/gorsel/koridor.jpg", 0, 760, K(7) - 24, 800, .62, .5);
    metin("Ziyaret_Baslik", "Bir check-up,\nbeş durak.", K(7) + 24, 878, 56, F.h, RENK.murekkep, { l: 60, t: -20 });
    var d = [["00.00", "Karşılama", "Kodunuzu okutun, çizginiz açılsın."], ["00.05", "Ölçümler", "Boy, kilo, tansiyon ve nabız."], ["00.15", "Kan alma", "Tek numune, tek oda."], ["00.25", "Hekim görüşmesi", "Otuz dakika, acele etmeden."], ["00.55", "Planınız", "Sonraki adımlar yazılı olarak telefonunuzda."]];
    kutu("Ziyaret_Cizgi", K(8) + 21, 1030, 12, 412, RENK.yesil);
    for (var i = 0; i < 5; i++) {
      var y = 1030 + i * 103; metin("Ziyaret_Sure_" + (i + 1), d[i][0], K(7) + 24, y + 7, 18, F.hb, RENK.metin2);
      halka("Ziyaret_Durak_" + (i + 1), K(8) + 27, y, 34, RENK.beyaz, RENK.yesil, 8);
      metin("Ziyaret_Ad_" + (i + 1), d[i][1], K(8) + 68, y + 7, 24, F.hb, RENK.murekkep); metin("Ziyaret_Metin_" + (i + 1), d[i][2], K(8) + 68, y + 37, 17, F.b, RENK.metin2);
    }
  });
  grup("Cizgiler", function () {
    kutu("Cizgiler_Zemin", 0, 1560, 1440, 800, RENK.zemin);
    metin("Cizgiler_Baslik", "Çizginizi seçin.", K(1) - 2, 1680, 56, F.h, RENK.murekkep, { l: 60, t: -20 });
    paragraf("Cizgiler_Metin", "Çizginin boyu ziyaretin süresini gösterir.", K(8), 1676, 20, F.b, RENK.metin2, KG(5), 30);
    for (var i = 0; i < 4; i++) {
      var y = 1760 + i * 136, z = CIZGILER[i], u = 120 + z.dk * 7;
      grup("Cizgi_Satir_" + (i + 1), function () {
        kutu("Satir_Cizgi", 0, y + 14, u, 20, RENK[z.renk]); halka("Satir_Durak", u, y + 24, 48, RENK.beyaz, RENK[z.renk], 12);
        metin("Satir_Sure", z.dk + " dk", u + 40, y + 32, 24, F.hb, RENK.murekkep);
        metin("Satir_Ad", z.ad, K(1), y + 90, 34, F.h, RENK.murekkep, { t: -10 }); metin("Satir_Metin", z.m, K(5), y + 88, 18, F.b, RENK.metin2);
      });
    }
  });
  grup("Telefonda", function () {
    kutu("Telefonda_Zemin", 0, 2360, 1440, 640, RENK.murekkep);
    foto("Foto_Tansiyon", KOK + "/gorsel/tansiyon.jpg", K(8), 2360, 1440 - K(8), 640, .5, .5);
    metin("Telefonda_Baslik", "Beklerken\nneyi beklediğinizi bilin.", K(1) - 2, 2490, 56, F.h, RENK.beyaz, { l: 60, t: -20 });
    paragraf("Telefonda_Metin", "Klinikteyken telefonunuz durağınızı gösterir. Sıra size gelince haber verir, gecikme olursa yeni saati yazar.", K(1), 2610, 20, F.b, RENK.cizgi, KG(5), 30);
    kutu("Bildirim_Zemin", K(1), 2760, KG(6), 150, RENK.beyaz, { r: 12 });
    halka("Bildirim_Durak", K(1) + 52, 2835, 44, RENK.beyaz, RENK.yesil, 11);
    metin("Bildirim_Baslik", "Şu an: Ölçümler", K(1) + 96, 2826, 26, F.h, RENK.murekkep); metin("Bildirim_Metin", "Önünüzde 1 kişi var, yaklaşık 6 dakika. (örnek)", K(1) + 96, 2860, 18, F.b, RENK.metin2);
  });
  kapanis(3000); altBilgi(3320); ustMenu(0);
  c.menu = grup("Durum_Menu_Acik", function () {
    kutu("Menu_Panel", 544, 88, 420, 292, RENK.beyaz, { cizgi: RENK.murekkep, kalin: 2 });
    for (var i = 0; i < 4; i++) { var y = 130 + i * 68; halka("Panel_Durak_" + i, 588, y, 32, RENK.beyaz, RENK[CIZGILER[i].renk], 8); metin("Panel_Ad_" + i, CIZGILER[i].ad, 620, y + 7, 21, F.bb, RENK.murekkep); metin("Panel_Sure_" + i, CIZGILER[i].dk + " dk", 936, y + 6, 17, F.b, RENK.metin2, { a: "sag" }); }
  });
  return c;
}
function izgaraKilavuz(x0) { for (var i = 1; i <= 12; i++) { D.guides.add(Direction.VERTICAL, new UnitValue(x0 + K(i), "px")); D.guides.add(Direction.VERTICAL, new UnitValue(x0 + K(i) + 78, "px")); } }
function durum(ad, c, n, h, m) { c.s1.visible = n == 1; c.s2.visible = n == 2; c.bn.visible = !h; c.bh.visible = h; c.menu.visible = m; D.layerComps.add(ad, "", true, true, true); }
