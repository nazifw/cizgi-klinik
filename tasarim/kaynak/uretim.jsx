// web.psd: 4 artboard, 3 layer comp. Adimlar sirayla calistirilir (webAc, webIc, webAna, webKaydet, webJpg)
var W4 = "04-Web_Arayuz/", MB = "05-Mobil_Arayuz/";
function webAc() { bilesenleriUret(); mBilesen(); onlineBilesen(); yeniBelge("web", 6060, 4020, false); artboard("Web_Icsayfa1_Goz_Muayenesi", 1540, 0, 1440, 2840, muayeneSayfasi); }
function webIc() { devam("web"); artboard("Web_Icsayfa2_Nasil_Isler", 3080, 0, 1440, 2960, nasilSayfasi); artboard("Web_Icsayfa3_Online_Muayene", 4620, 0, 1440, 1890, onlineSayfasi); }
function webAna() { devam("web"); artboard("Web_Anasayfa", 0, 0, 1440, 4020, anaSayfa); for (var i = 0; i < 4; i++) izgaraKilavuz(i * 1540); }
function webKaydet() {
  devam("web"); var L = D.layerSets.getByName("Web_Anasayfa").layerSets[0].layers, c = { s1: L.getByName("Durum_Saat_14_20"), s2: L.getByName("Durum_Saat_10_40"), bn: L.getByName("SO_Btn_Hero_Normal"), bh: L.getByName("SO_Btn_Hero_Hover"), menu: L.getByName("Durum_Menu_Acik") };
  durum("1_Normal", c, 1, false, false); durum("2_Saat_10_40_ve_Hover", c, 2, true, false); durum("3_Menu_Acik", c, 1, false, true); D.layerComps.getByName("1_Normal").apply(); kaydetPSD(TES + W4 + "web.psd"); kapat();
}
function webJpg() {
  D = app.open(new File(TES + W4 + "web.psd")); P = D; var b = [["web-anasayfa", 0, 4020], ["web-icsayfa1", 1540, 2840], ["web-icsayfa2", 3080, 2960], ["web-icsayfa3", 4620, 1890]]; for (var i = 0; i < 4; i++) kaydetJPG(TES + W4 + b[i][0] + ".jpg", [b[i][1], 0, 1440, b[i][2]]);
  for (var i = 0; i < D.layerComps.length; i++) { D.layerComps[i].apply(); kaydetJPG(TES + W4 + "web-durum-" + (i + 1) + ".jpg", [0, 0, 1440, 760]); } D.close(SaveOptions.DONOTSAVECHANGES);
}
function mobilUret() {
  yeniBelge("mobil", 1370, 844, false); artboard("Mobil_1_Anasayfa", 0, 0, 390, 844, mAna); artboard("Mobil_2_Menu", 490, 0, 390, 844, mMenu); artboard("Mobil_3_Detay", 980, 0, 390, 844, mDetay);
  kaydetPSD(TES + MB + "mobil.psd"); for (var i = 0; i < 3; i++) kaydetJPG(TES + MB + "mobil-ekran" + (i + 1) + ".jpg", [i * 490, 0, 390, 844]); kapat();
}
function rehberUret() { yeniBelge("rehber", 1440, 2380, true); rehberRenkYazi(); rehberBilesen(); kaydetPSD(TES + "03-Stil_Rehberi/stil_rehberi.psd"); kaydetJPG(TES + "03-Stil_Rehberi/stil_rehberi.jpg"); kapat(); }
// Tek artboard'u yeniden cizer; ardindan webKaydet() ile layer comp'lar yenilenir
function webYenile(ad, x, h, fn) { if (!app.documents.length) { D = app.open(new File(TES + W4 + "web.psd")); D.info.instructions = IMZA; D.layerComps.removeAll(); } devam("web"); D.layerSets.getByName(ad).remove(); artboard(ad, x, 0, 1440, h, fn); }
