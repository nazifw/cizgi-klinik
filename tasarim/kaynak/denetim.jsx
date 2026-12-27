// PSD ad kurallari: ASCII, varsayilan ad yok, wireframe katmanlarina tekil ad
function sadeAd(s) { var h = "çğıöşüÇĞİÖŞÜ", a = "cgiosuCGIOSU", o = "", i, c, n; for (i = 0; i < s.length; i++) { c = s.charAt(i); n = h.indexOf(c); if (n >= 0) c = a.charAt(n); o += /[A-Za-z0-9]/.test(c) ? c : "_"; } return o.replace(/_+/g, "_").replace(/^_|_$/g, "").substr(0, 28); }
function _adla() { for (var g = 0; g < app.activeDocument.layerSets.length; g++) { var L = app.activeDocument.layerSets[g].artLayers, say = {}; for (var i = L.length - 1; i >= 0; i--) { var l = L[i], n = l.name; if (l.kind == LayerKind.TEXT) n = "Yazi_" + sadeAd(l.textItem.contents); say[n] = (say[n] || 0) + 1; l.name = n + "_" + (say[n] < 10 ? "0" : "") + say[n]; } } }
function wireAdla() { var d = app.open(new File(TES + "02-Wireframe/wireframe.psd")); D = d; P = d; d.suspendHistory("adlar", "_adla()"); kaydetPSD(TES + "02-Wireframe/wireframe.psd"); d.close(SaveOptions.DONOTSAVECHANGES); }
function denetle(f) {
  var d = app.open(new File(TES + f + ".psd")), s = { n: 0, so: 0, tr: [], v: [] };
  (function w(c) { for (var j = 0; j < c.layers.length; j++) { var l = c.layers[j]; s.n++; if (/[^\x20-\x7e]/.test(l.name)) s.tr.push(l.name); if (/^(Layer|Katman|Group|Grup|Shape|Rectangle|Dikd|Elips|Ellipse|Artboard)\s*\d*$/i.test(l.name) || /copy|kopya/i.test(l.name)) s.v.push(l.name); if (l.typename == "LayerSet") w(l); else if (l.kind == LayerKind.SMARTOBJECT) s.so++; } })(d);
  var r = f + " " + d.width.as("px") + "x" + d.height.as("px") + " " + d.resolution + "dpi " + d.mode + " katman " + s.n + " SO " + s.so + " grup " + d.layerSets.length + " grupsuz " + d.artLayers.length + " comps " + d.layerComps.length + " guide " + d.guides.length + " TR[" + s.tr.slice(0, 5) + "] varsayilan[" + s.v.slice(0, 5) + "]";
  d.close(SaveOptions.DONOTSAVECHANGES); var o = new File(KOK + "/rapor.txt"); o.open("a"); o.writeln(r); o.close();
}
function artikTemizle(f) {
  var d = app.open(new File(TES + f + ".psd")), r = []; D = d; P = d;
  (function w(c) { for (var j = c.layers.length - 1; j >= 0; j--) { var l = c.layers[j]; if (l.typename == "LayerSet") w(l); else if (/^Katman \d+$/.test(l.name)) { var b = l.bounds, bos = b[2].as("px") - b[0].as("px") <= 0; r.push(c.name + "/" + l.name + " bos=" + bos + " " + b); if (bos) l.remove(); else l.name = "Zemin_Ek"; } } })(d);
  kaydetPSD(TES + f + ".psd"); d.close(SaveOptions.DONOTSAVECHANGES); var o = new File(KOK + "/rapor.txt"); o.open("a"); o.writeln(f + " -> " + r.join(";")); o.close();
}
// Artboard zeminlerinin tam genislikte oldugunu yazar
function zeminBak() {
  var d = app.open(new File(TES + "04-Web_Arayuz/web.psd")), r = [];
  for (var i = 0; i < d.layerSets.length; i++) { var a = d.layerSets[i]; (function w(c) { for (var j = 0; j < c.layers.length; j++) { var l = c.layers[j]; if (l.typename == "LayerSet") w(l); else if (/_Zemin$/.test(l.name)) { var b = l.bounds; r.push(a.name + "/" + l.name + " " + b[0].as("px") + "-" + b[2].as("px")); } } })(a); }
  d.close(SaveOptions.DONOTSAVECHANGES); var o = new File(KOK + "/rapor.txt"); o.open("w"); o.writeln(r.join("\n")); o.close();
}
