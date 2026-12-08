(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
if (typeof db === "undefined") { return; }

/* Lens V1 - étape 3 : espace Lens (crédits + création de fiches). Pas de scan encore. */
var TX = {
  fr: { title: "Lens", left: "Fiches restantes", newBtn: "Générer une fiche",
        hist: "Mes fiches", none: "Aucune fiche pour le moment.",
        issued: "Prête", in_progress: "En cours", consumed: "Utilisée", cancelled: "Annulée",
        made: "Fiche créée. Touche « Imprimer » sur la ligne.",
        print: "Imprimer", qr_indisponible: "Générateur de QR indisponible. Vérifie ta connexion Internet.",
        plus_de_credits: "Plus de crédits. Contacte Dukyo pour en obtenir.",
        abonnement_expire: "Ton abonnement est expiré.",
        boutique_inconnue: "Boutique introuvable.",
        err: "Erreur : " }
};
function X(k) { return (TX[L] && TX[L][k]) || TX.fr[k] || k; }
function say(t) { var m = $x("lensMsg"); if (m) { m.textContent = t || ""; } }
function human(e) {
  var m = (e && e.message) || "";
  var keys = ["plus_de_credits", "abonnement_expire", "boutique_inconnue", "qr_indisponible"];
  for (var i = 0; i < keys.length; i++) { if (m.indexOf(keys[i]) > -1) { return X(keys[i]); } }
  return X("err") + m;
}

function extend() {
  var pm = $x("pmenu");
  if (!pm || pm.classList.contains("hidden") || pm.dataset.mode !== "shop" || pm.querySelector("[data-lens]")) { return; }
  var out = pm.querySelector("button.out");
  if (out) { out.insertAdjacentHTML("beforebegin", '<button type="button" data-lens="open">' + X("title") + "</button>"); }
}
if ($x("pmenu")) {
  new MutationObserver(extend).observe($x("pmenu"), { childList: true, attributes: true });
  $x("pmenu").addEventListener("click", function (e) {
    if (!e.target.closest("[data-lens]")) { return; }
    $x("pmenu").classList.add("hidden");
    openLens();
  });
}

async function openLens() {
  $x("sheetTitle").textContent = X("title");
  $x("sheetBody").innerHTML = '<p class="hint">…</p>';
  $x("sheet").classList.remove("hidden");
  $x("sheet").scrollTop = 0;
  await paint();
}

async function paint() {
  var b = await db.rpc("lens_balance", { p_shop: shopId });
  var s = await db.from("lens_sheets").select("id,status,created_at").eq("shop_id", shopId).order("created_at", { ascending: false }).limit(20);
  var h = '<div class="stats"><div class="stat"><strong>' + (b.error ? "?" : b.data) + "</strong><span>" + X("left") + "</span></div></div>" +
    '<button class="main" type="button" data-lens-act="new">' + X("newBtn") + "</button>" +
    '<p class="hint" id="lensMsg">' + (b.error ? human(b.error) : "") + "</p>" +
    "<h3>" + X("hist") + "</h3>";
  var rows = (s.data || []);
  if (!rows.length) { h += '<p class="hint">' + X("none") + "</p>"; }
  rows.forEach(function (r) {
    h += '<div class="ligne"><span><b>' + X(r.status) + "</b><br><small>" +
      String(r.created_at).slice(0, 10).split("-").reverse().join("/") + " · " + r.id.slice(0, 8) + "</small></span>" +
      (r.status === "issued" ? '<button type="button" data-lens-print="' + r.id + '">' + X("print") + "</button>" : "") + "</div>";
  });
  $x("sheetBody").innerHTML = h;
}

document.addEventListener("click", async function (e) {
  var b = e.target.closest("[data-lens-act]");
  if (!b || b.disabled) { return; }
  b.disabled = true;
  var r = await db.rpc("lens_new_sheet", { p_shop: shopId });
  if (r.error) { b.disabled = false; return say(human(r.error)); }
  await paint();
  say(X("made"));
});

/* ---------- Impression de la fiche A4 (paysage) ---------- */
var QR_URL = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
function loadQR() {
  return new Promise(function (ok, ko) {
    if (window.qrcode) { return ok(); }
    var s = document.createElement("script");
    s.src = QR_URL; s.onload = ok;
    s.onerror = function () { ko(new Error("qr_indisponible")); };
    document.head.appendChild(s);
  });
}
function qrSvg(text) {
  var q = window.qrcode(0, "M"); q.addData(text); q.make();
  var n = q.getModuleCount(), p = "", r, c;
  for (r = 0; r < n; r++) { for (c = 0; c < n; c++) { if (q.isDark(r, c)) { p += "M" + c + " " + r + "h1v1h-1z"; } } }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 ' + (n + 6) + " " + (n + 6) + '" shape-rendering="crispEdges">' +
    '<rect x="-3" y="-3" width="' + (n + 6) + '" height="' + (n + 6) + '" fill="#fff"/><path d="' + p + '" fill="#000"/></svg>';
}
var PCSS = "#lensPrint{display:none}" +
  "@media print{@page{size:A4 landscape;margin:8mm}" +
  "body>*:not(#lensPrint){display:none!important}html,body{background:#fff!important}" +
  "#lensPrint{display:block!important;color:#000;background:#fff;font-family:Arial,sans-serif}" +
  "#lensPrint *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}" +
  "#lensPrint .lp{position:relative;width:281mm;height:193mm;overflow:hidden;padding:10mm 8mm 0}" +
  "#lensPrint .mk{position:absolute;width:7mm;height:7mm;background:#000}" +
  "#lensPrint .tl{left:0;top:0}#lensPrint .tr{right:0;top:0}#lensPrint .bl{left:0;bottom:0}#lensPrint .br{right:0;bottom:0}" +
  "#lensPrint .hd{display:flex;justify-content:space-between;height:30mm}" +
  "#lensPrint .hd h1{font-size:6mm;margin:0 0 1.5mm;letter-spacing:.3mm}#lensPrint .hd p{margin:0;font-size:3.2mm}" +
  "#lensPrint .qr{width:26mm;height:26mm}#lensPrint .qr svg{width:100%;height:100%}" +
  "#lensPrint .lr{display:flex;gap:1mm;align-items:center;height:12.5mm;padding:0 .5mm}#lensPrint .lr.z{background:#e9e9e9}" +
  "#lensPrint .lh{height:9mm;align-items:center;font-size:2.3mm;font-weight:700;line-height:1.1;background:#cfcfcf;margin-bottom:1mm}" +
  "#lensPrint .c0{width:6mm;font-size:3mm;text-align:center}#lensPrint .c1{width:76.8mm;display:flex}" +
  "#lensPrint .c2{width:33mm;display:flex}#lensPrint .c3,#lensPrint .c4{width:19.2mm;display:flex}" +
  "#lensPrint .c5,#lensPrint .c6{width:28.8mm;display:flex}#lensPrint .c7{width:44.4mm;display:flex;align-items:center}" +
  "#lensPrint .lh>span{display:block}" +
  "#lensPrint .lb{display:block;width:4.8mm;height:8mm;border:.3mm solid #333;margin-right:-.3mm;background:#fff}" +
  "#lensPrint u{text-decoration:none;width:3mm;text-align:center;font-size:4mm}" +
  "#lensPrint .tk{width:11mm;text-align:center;font-size:2.2mm;font-weight:700}" +
  "#lensPrint .ck{display:block;width:4.8mm;height:4.8mm;border:.3mm solid #333;margin:0 auto .5mm;background:#fff}" +
  "#lensPrint .ft{position:absolute;left:8mm;right:8mm;bottom:2mm;font-size:2.8mm;text-align:center}}";
function boxes(n) { return new Array(n + 1).join('<i class="lb"></i>'); }
function sheetHtml(id, shopName) {
  var h = '<div class="lp"><div class="mk tl"></div><div class="mk tr"></div><div class="mk bl"></div><div class="mk br"></div>' +
    '<div class="hd"><div><h1>DUKYO LENS · Fiche de stock</h1><p>' + String(shopName || "").replace(/[<>&]/g, "") +
    "</p><p>Fiche n° " + id.slice(0, 8).toUpperCase() + '</p><p>Écrire en MAJUSCULES, une lettre ou un chiffre par case. Cocher un seul type.</p></div>' +
    '<div class="qr">' + qrSvg("DKLENS1:" + id) + "</div></div>";
  h += '<div class="lr lh"><span class="c0">N°</span><span class="c1">NOM DU PRODUIT</span><span class="c2">TYPE (COCHER)</span>' +
    '<span class="c3">BOÎTES</span><span class="c4">PIÈCES PAR BOÎTE</span><span class="c5">PRIX ACHAT D’UNE BOÎTE</span>' +
    '<span class="c6">PRIX VENTE D’UNE PIÈCE</span><span class="c7">DATE EXPIRATION JJ/MM/AAAA</span></div>';
  for (var i = 1; i <= 10; i++) {
    h += '<div class="lr' + (i % 2 === 0 ? ' z' : '') + '"><span class="c0">' + i + '</span><span class="c1">' + boxes(16) + '</span><span class="c2">' +
      '<span class="tk"><b class="ck"></b>ALIMENT</span><span class="tk"><b class="ck"></b>COSMÉT.</span><span class="tk"><b class="ck"></b>AUTRE</span></span>' +
      '<span class="c3">' + boxes(4) + '</span><span class="c4">' + boxes(4) + '</span><span class="c5">' + boxes(6) + '</span><span class="c6">' + boxes(6) +
      '</span><span class="c7">' + boxes(2) + "<u>/</u>" + boxes(2) + "<u>/</u>" + boxes(4) + "</span></div>";
  }
  return h + '<div class="ft">Fiche à usage unique : une fois scannée, elle ne peut plus servir. Garder la feuille bien à plat, 4 coins noirs visibles sur la photo.</div></div>';
}
document.addEventListener("click", async function (e) {
  var b = e.target.closest("[data-lens-print]");
  if (!b || b.disabled) { return; }
  b.disabled = true;
  try {
    await loadQR();
    var sh = await db.from("shops").select("name").eq("id", shopId).single();
    if (!$x("lensPrintCss")) { document.head.insertAdjacentHTML("beforeend", '<style id="lensPrintCss">' + PCSS + "</style>"); }
    if (!$x("lensPrint")) { document.body.insertAdjacentHTML("beforeend", '<div id="lensPrint"></div>'); }
    $x("lensPrint").innerHTML = sheetHtml(b.dataset.lensPrint, sh.data && sh.data.name);
    window.print();
  } catch (err) { say(human(err)); }
  b.disabled = false;
});
window.addEventListener("afterprint", function () { if ($x("lensPrint")) { $x("lensPrint").innerHTML = ""; } });
})();
