(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
if (typeof db === "undefined") { return; }

/* Lens V1 - v3 : espace Lens de la boutique (compteurs + liste). La boutique ne crée pas et n'imprime pas de fiches :
   c'est le propriétaire qui les livre. Le scan arrive à l'étape suivante. */
var TX = {
  fr: { title: "Lens", delivered: "Livrées", used: "Utilisées", left: "Restantes",
        scan: "Scanner une fiche", imp: "Importer une photo", resume: "Reprendre la fiche en cours", review: "À vérifier", soon: "Le scan arrive bientôt.",
        hist: "Mes fiches", none: "Aucune fiche pour le moment. Dukyo te les livrera.",
        issued: "Prête", in_progress: "En cours", consumed: "Utilisée", cancelled: "Annulée",
        err: "Erreur : " },
  sw: { title: "Lens", delivered: "Zilizotumwa", used: "Zilizotumika", left: "Zilizobaki",
        scan: "Skani karatasi", imp: "Leta picha", resume: "Endelea na karatasi inayoendelea", review: "Za kukagua", soon: "Skani inakuja hivi karibuni.",
        hist: "Karatasi zangu", none: "Hakuna karatasi bado. Dukyo itakuletea.",
        issued: "Tayari", in_progress: "Inaendelea", consumed: "Imetumika", cancelled: "Imefutwa",
        err: "Hitilafu: " }
};
function X(k) { return (TX[L] && TX[L][k]) || TX.fr[k] || k; }
function say(t) { var m = $x("lensMsg"); if (m) { m.textContent = t || ""; } }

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
  var s = await db.from("lens_sheets").select("id,status,created_at").eq("shop_id", shopId).order("created_at", { ascending: false }).limit(1000);
  if (s.error) { $x("sheetBody").innerHTML = '<p class="hint">' + X("err") + String(s.error.message || "") + "</p>"; return; }
  var pend = null, pendErr = "";
  try {
    var pc = await db.rpc("lens_pending_list", { p_shop: shopId });
    if (pc.error) { pendErr = String(pc.error.message || ""); } else { pend = Array.isArray(pc.data) ? pc.data.length : 0; }
  } catch (e) { pendErr = String(e && e.message || e); }
  var rows = s.data || [], n = { issued: 0, in_progress: 0, consumed: 0, cancelled: 0 };
  rows.forEach(function (r) { if (n[r.status] !== undefined) { n[r.status]++; } });
  var livrees = n.issued + n.in_progress + n.consumed;
  var h = '<div class="stats">' +
    '<div class="stat"><strong>' + livrees + "</strong><span>" + X("delivered") + "</span></div>" +
    '<div class="stat"><strong>' + n.consumed + "</strong><span>" + X("used") + "</span></div>" +
    '<div class="stat"><strong>' + (n.issued + n.in_progress) + "</strong><span>" + X("left") + "</span></div></div>" +
    ((window.DKLensEntry && window.DKLensEntry.hasDraft()) ? '<button class="main" type="button" data-lens-resume="1" style="margin-bottom:10px">' + X("resume") + "</button>" : "") +
    '<button class="main" type="button" data-lens-scan="1">' + X("scan") + "</button>" +
    '<label class="main" style="display:block;text-align:center;margin-top:10px;cursor:pointer">' + X("imp") + '<input id="lensHomeImport" type="file" accept="image/*" style="display:none"></label>' +
    '<button type="button" data-lens-review="1" style="width:100%;padding:12px;margin-top:10px">' + X("review") + (pend === null ? "" : " (" + pend + ")") + "</button>" +
    (pendErr ? '<p class="hint">' + X("err") + pendErr.replace(/[<>&"]/g, "") + "</p>" : "") +
    '<p class="hint" id="lensMsg"></p>';
  $x("sheetBody").innerHTML = h;
}

document.addEventListener("change", function (e) {
  if (e.target.id !== "lensHomeImport") { return; }
  var f = e.target.files && e.target.files[0];
  e.target.value = "";
  if (f && window.DKLensScan) { window.DKLensScan.importFile(f); } else { say(X("soon")); }
});
document.addEventListener("click", function (e) {
  if (e.target.closest("[data-lens-scan]")) {
    if (window.DKLensScan) { window.DKLensScan.start(); } else { say(X("soon")); }
  }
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
/* Outils partagés avec l'écran propriétaire (lensadmin.js) */
window.DKLens = { refresh: function () { if ($x("sheetBody") && !$x("sheet").classList.contains("hidden")) { paint(); } }, loadQR: loadQR, qrSvg: qrSvg, sheetHtml: sheetHtml, PCSS: PCSS };
window.addEventListener("afterprint", function () { if ($x("lensPrint")) { $x("lensPrint").innerHTML = ""; } });
})();
