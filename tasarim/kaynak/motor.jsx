// Cizgi Klinik - Photoshop cizim motoru (Photoshop CC 2019+)
// Katmanlar duzenlenebilir kalir: vektor sekil, canli metin, Smart Object, Artboard, Layer Comp.
app.displayDialogs = DialogModes.NO;
app.preferences.rulerUnits = Units.PIXELS;
app.preferences.typeUnits = TypeUnits.PIXELS;

var RENK = {
  sari: "FFC61A", murekkep: "17201C", beyaz: "FFFFFF", zemin: "EEF2EF", cizgi: "CBD4CE", metin2: "4A5851",
  mavi: "1747C9", kirmizi: "C2331B", yesil: "0B7348", pasif: "DDE3DF", pasifMetin: "6B7771", sariAcik: "FFE9A8"
};
var F = { h: "Overpass-ExtraBold", hb: "Overpass-Bold", b: "AtkinsonHyperlegibleNext-Regular", bs: "AtkinsonHyperlegibleNext-SemiBold", bb: "AtkinsonHyperlegibleNext-Bold" };

function s(x) { return stringIDToTypeID(x); }
var D = null, P = null, OX = 0, OY = 0;
var _FN = null, IMZA = 'cizgi-klinik-script';

function rgbDesc(hex) {
  var c = new ActionDescriptor();
  c.putDouble(s("red"), parseInt(hex.substr(0, 2), 16));
  c.putDouble(s("grain"), parseInt(hex.substr(2, 2), 16));
  c.putDouble(s("blue"), parseInt(hex.substr(4, 2), 16));
  return c;
}
function solid(hex) { var c = new SolidColor(); c.rgb.hexValue = hex; return c; }

function yeniBelge(ad, w, h, zemin) {
  D = app.documents.add(w, h, 72, ad, NewDocumentMode.RGB, zemin ? DocumentFill.WHITE : DocumentFill.TRANSPARENT);
  D.info.instructions = IMZA; P = D; OX = OY = 0; return D;
}
// Hata halinde yalnizca bu script'in actigi belgeleri kapatir
function temizle() { for (var i = app.documents.length - 1; i >= 0; i--) { var d = app.documents[i], b = false; try { b = d.info.instructions == IMZA; } catch (e) {} if (b) d.close(SaveOptions.DONOTSAVECHANGES); } }
function devam(ad) { for (var i = 0; i < app.documents.length; i++) if (app.documents[i].name.indexOf(ad) == 0 && app.documents[i].info.instructions == IMZA) { D = app.documents[i]; app.activeDocument = D; P = D; return; } throw new Error('Belge acik degil: ' + ad); }
function grup(ad, fn) { var e = P, g = P.layerSets.add(); g.name = ad; P = g; fn(); P = e; return g; }

function artboard(ad, x, y, w, h, fn) {
  var a = new ActionDescriptor(), f = new ActionReference(); f.putClass(s("artboardSection")); a.putReference(s("null"), f);
  var u = new ActionDescriptor(); u.putString(s("name"), ad); a.putObject(s("using"), s("artboardSection"), u);
  var r = new ActionDescriptor(); r.putDouble(s("top"), y); r.putDouble(s("left"), x); r.putDouble(s("bottom"), y + h); r.putDouble(s("right"), x + w);
  a.putObject(s("artboardRect"), s("classFloatRect"), r); executeAction(s("make"), a, DialogModes.NO);
  var g = D.activeLayer; g.name = ad; var e = P; P = g; OX = x; OY = y; _FN = function () { grup(ad + '_Icerik', fn); }; D.suspendHistory(ad, '_FN()'); P = e; OX = OY = 0; return g;
}

// Vektor dikdortgen / daire. o: {r: yaricap, cizgi: hex, kalin: px, dolgusuz: bool, op: 0-100}
function kutu(ad, x, y, w, h, hex, o) {
  o = o || {}; var tmp = P.artLayers.add(); D.activeLayer = tmp;
  var a = new ActionDescriptor(), f = new ActionReference(); f.putClass(s("contentLayer")); a.putReference(s("null"), f);
  var c = new ActionDescriptor(), sc = new ActionDescriptor(); sc.putObject(s("color"), s("RGBColor"), rgbDesc(hex || "FFFFFF"));
  c.putObject(s("type"), s("solidColorLayer"), sc);
  var r = new ActionDescriptor(); r.putInteger(s("unitValueQuadVersion"), 1);
  r.putUnitDouble(s("top"), s("pixelsUnit"), OY + y); r.putUnitDouble(s("left"), s("pixelsUnit"), OX + x);
  r.putUnitDouble(s("bottom"), s("pixelsUnit"), OY + y + h); r.putUnitDouble(s("right"), s("pixelsUnit"), OX + x + w);
  var k = ["topRight", "topLeft", "bottomLeft", "bottomRight"]; for (var i = 0; i < 4; i++) r.putUnitDouble(s(k[i]), s("pixelsUnit"), Math.min(o.r || 0, w / 2, h / 2));
  c.putObject(s("shape"), s("rectangle"), r);
  var st = new ActionDescriptor(); st.putBoolean(s("strokeEnabled"), !!o.cizgi); st.putBoolean(s("fillEnabled"), !o.dolgusuz);
  if (o.cizgi) {
    st.putUnitDouble(s("strokeStyleLineWidth"), s("pixelsUnit"), o.kalin || 2);
    st.putEnumerated(s("strokeStyleLineAlignment"), s("strokeStyleLineAlignment"), s("strokeStyleAlignInside"));
    var sc2 = new ActionDescriptor(); sc2.putObject(s("color"), s("RGBColor"), rgbDesc(o.cizgi));
    st.putObject(s("strokeStyleContent"), s("solidColorLayer"), sc2);
  }
  c.putObject(s("strokeStyle"), s("strokeStyle"), st);
  a.putObject(s("using"), s("contentLayer"), c); executeAction(s("make"), a, DialogModes.NO);
  var l = D.activeLayer; l.name = ad; if (o.op) l.opacity = o.op; try { tmp.remove(); } catch (e) {} return l;
}
function halka(ad, cx, cy, cap, ic, dis, kalin) { return kutu(ad, cx - cap / 2, cy - cap / 2, cap, cap, ic, { r: cap / 2, cizgi: dis, kalin: kalin || 6 }); }

// Canli metin. y = ilk satirin taban cizgisi. o: {w,h: metin kutusu, l: satir araligi, a: hiza, t: tracking}
function metin(ad, str, x, y, px, font, hex, o) {
  o = o || {}; var l = P.artLayers.add(); l.kind = LayerKind.TEXT; var t = l.textItem;
  str = str.replace(/\n/g, "\r"); t.contents = str; t.font = font; t.size = new UnitValue(px, "px"); t.color = solid(hex);
  t.antiAliasMethod = AntiAlias.SHARP; t.useAutoLeading = false; t.leading = new UnitValue(o.l || Math.round(px * 1.5), "px");
  if (o.t) t.tracking = o.t;
  t.justification = o.a == "orta" ? Justification.CENTER : (o.a == "sag" ? Justification.RIGHT : Justification.LEFT);
  t.position = [new UnitValue(OX + x, "px"), new UnitValue(OY + y, "px")];
  // Hizalamayi olculen sinirlara gore kesinlestir
  if (o.a == "orta" || o.a == "sag") { var b = l.bounds, x0 = b[0].as("px"), x1 = b[2].as("px"); l.translate(OX + x - (o.a == "orta" ? (x0 + x1) / 2 : x1), 0); }
  l.name = ad; return l;
}
function genislik(l) { var b = l.bounds; return b[2].as("px") - b[0].as("px"); }

// Satir kirma: harf genislikleri font dosyasindan (olculer.jsx) okunur
function satirlar(str, px, font, w) {
  function g(x) { var n = 0; for (var i = 0; i < x.length; i++) n += OLCU[font][x.charCodeAt(i)] || .5; return n * px; }
  var k = str.split(" "), sat = [], c = "";
  for (var i = 0; i < k.length; i++) { var d = c ? c + " " + k[i] : k[i]; if (c && g(d) > w) { sat.push(c); c = k[i]; } else c = d; }
  sat.push(c); return sat;
}
function paragraf(ad, str, x, y, px, font, hex, w, l) { return metin(ad, satirlar(str, px, font, w).join("\n"), x, y, px, font, hex, { l: l }); }
function cubuk(ad, x1, y1, x2, y2, kalin, hex) {
  var u = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) + kalin, l = kutu(ad, (x1 + x2) / 2 - u / 2, (y1 + y2) / 2 - kalin / 2, u, kalin, hex, { r: kalin / 2 });
  var a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; if (Math.abs(a) > .1) l.rotate(a, AnchorPosition.MIDDLECENTER); return l;
}

// Dosyayi gomulu Smart Object olarak yerlestirir; sol ust kose (x,y)
function yerlestir(ad, yol, x, y) {
  var tmp = P.artLayers.add(); D.activeLayer = tmp;
  var a = new ActionDescriptor(); a.putPath(s("null"), new File(yol)); a.putEnumerated(s("freeTransformCenterState"), s("quadCenterState"), s("QCSAverage"));
  executeAction(s("placeEvent"), a, DialogModes.NO);
  var l = D.activeLayer; l.name = ad; var b = l.bounds; l.translate(OX + x - b[0].as("px"), OY + y - b[1].as("px")); try { tmp.remove(); } catch (e) {} return l;
}
// Fotografi (w,h) kutusunu dolduracak sekilde yerlestirir, vektor maskeyle kirpar. fx,fy: odak 0-1
function foto(ad, yol, x, y, w, h, fx, fy, r) {
  var m = kutu(ad + "_Maske", x, y, w, h, RENK.cizgi, { r: r || 0 });
  var l = yerlestir(ad, yol, x, y), b = l.bounds, lw = b[2].as("px") - b[0].as("px"), lh = b[3].as("px") - b[1].as("px"), o = Math.max(w / lw, h / lh) * 100;
  l.resize(o, o, AnchorPosition.TOPLEFT); b = l.bounds; lw = b[2].as("px") - b[0].as("px"); lh = b[3].as("px") - b[1].as("px");
  l.translate(OX + x - (lw - w) * (fx === undefined ? .5 : fx) - b[0].as("px"), OY + y - (lh - h) * (fy === undefined ? .5 : fy) - b[1].as("px"));
  l.move(m, ElementPlacement.PLACEBEFORE); l.grouped = true; return l;
}
function smart(katman, ad) { D.activeLayer = katman; executeAction(s("newPlacedLayer"), undefined, DialogModes.NO); D.activeLayer.name = ad; return D.activeLayer; }

function kaydetPSD(yol) { var o = new PhotoshopSaveOptions(); o.layers = true; o.embedColorProfile = true; D.saveAs(new File(yol), o, true, Extension.LOWERCASE); }
function kaydetJPG(yol, bolge) {
  var k = D.duplicate("jpg", true); app.activeDocument = k; if (bolge) k.crop([bolge[0], bolge[1], bolge[0] + bolge[2], bolge[1] + bolge[3]]);
  var o = new JPEGSaveOptions(); o.quality = 11; k.saveAs(new File(yol), o, true, Extension.LOWERCASE); k.close(SaveOptions.DONOTSAVECHANGES); app.activeDocument = D;
}
function kapat() { D.close(SaveOptions.DONOTSAVECHANGES); D = null; }
