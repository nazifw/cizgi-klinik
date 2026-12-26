// Ortak bilesenler: her biri ayri PSD; stil rehberi, web ve mobil dosyalarina Smart Object olarak yerlestirilir.
function bilesen(ad, w, h, fn) { yeniBelge(ad, w, h, false); var bos = D.artLayers.length ? D.artLayers[0] : null; fn(); try { if (bos) bos.remove(); } catch (e) {} kaydetPSD(KOK + "/bilesen/" + ad + ".psd"); kapat(); }

function buton(ad, yazi, w, tur, durum, h) {
  h = h || 52;
  bilesen(ad, w, h, function () {
    var z = RENK.murekkep, y = RENK.beyaz, o = { r: 6 };
    if (tur == "ikincil") { z = RENK.beyaz; y = RENK.murekkep; o.cizgi = RENK.murekkep; o.kalin = 2; }
    if (durum == "hover") { z = tur == "ikincil" ? RENK.murekkep : RENK.mavi; y = RENK.beyaz; if (tur == "ikincil") o.cizgi = RENK.murekkep; }
    if (durum == "pasif") { z = RENK.pasif; y = RENK.pasifMetin; o.cizgi = null; }
    kutu("Buton_Zemin", 0, 0, w, h, z, o);
    metin("Buton_Yazi", yazi, w / 2, h / 2 + 6, 17, F.bb, y, { a: "orta", l: 24 });
  });
}
function logo(ad, renk) {
  bilesen(ad, 196, 44, function () {
    kutu("Logo_Cizgi", 0, 17, 34, 10, RENK.sari == renk ? RENK.murekkep : RENK.sari);
    halka("Logo_Durak", 36, 22, 28, renk == RENK.beyaz ? RENK.murekkep : RENK.beyaz, renk, 6);
    metin("Logo_Yazi", "\u00e7izgi klinik", 60, 30, 25, F.h, renk, { l: 30, t: -15 });
  });
}
function bilesenleriUret() {
  logo("Logo_Koyu", RENK.murekkep); logo("Logo_Acik", RENK.beyaz);
  buton("Btn_Birincil_Normal", "Randevu al", 156, "birincil", "normal");
  buton("Btn_Birincil_Hover", "Randevu al", 156, "birincil", "hover");
  buton("Btn_Birincil_Pasif", "Randevu al", 156, "birincil", "pasif");
  buton("Btn_Ikincil_Normal", "Dura\u011fa bak", 156, "ikincil", "normal");
  buton("Btn_Ikincil_Hover", "Dura\u011fa bak", 156, "ikincil", "hover");
  buton("Btn_Ikincil_Pasif", "Dura\u011fa bak", 156, "ikincil", "pasif");
}
