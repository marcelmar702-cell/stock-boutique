(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
if (typeof db === "undefined") { return; }

/* Lens - écran propriétaire « Livrer des fiches ». Bouton flottant visible seulement sur l'écran propriétaire. */
var TX = {
  fr: { open: "Fiches Lens", title: "Livrer des fiches", close: "Fermer", shop: "Boutique", count: "Nombre de fiches (1 à 50)",
        make: "Créer et préparer le PDF", again: "PDF des fiches prêtes", ready: "Prêtes", inprog: "En cours", used: "Utilisées",
        none: "Choisis une boutique.", wait: "…", err: "Erreur : ",
        made: "Fiches créées. Dans la fenêtre d'impression, choisis « Enregistrer au format PDF », puis envoie le PDF sur WhatsApp.",
        nothing: "Aucune fiche prête pour cette boutique.", bad: "Nombre invalide (1 à 50).", noqr: "QR indisponible. Vérifie Internet." },
  sw: { open: "Karatasi za Lens", title: "Kutoa karatasi", close: "Funga", shop: "Duka", count: "Idadi ya karatasi (1 hadi 50)",
        make: "Tengeneza na uandae PDF", again: "PDF ya karatasi tayari", ready: "Tayari", inprog: "Zinaendelea", used: "Zimetumika",
        none: "Chagua duka.", wait: "…", err: "Hitilafu: ",
        made: "Karatasi zimetengenezwa. Kwenye dirisha la kuchapa, chagua « Hifadhi kama PDF », kisha tuma PDF kwenye WhatsApp.",
        nothing: "Hakuna karatasi tayari kwa duka hili.", bad: "Idadi si sahihi (1 hadi 50).", noqr: "QR haipatikani. Angalia Internet." }
};
function X(k) { return (typeof L !== "undefined" && TX[L] && TX[L][k]) || TX.fr[k] || k; }
function esc(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, ""); }

var shops = [], sheets = [], shopId0 = "";

/* bouton flottant */
function ensureBtn() {
  var own = $x("own"), b = $x("lensOwnBtn");
  var show = own && !own.classList.contains("hidden");
  if (show && !b) {
    document.body.insertAdjacentHTML("beforeend", '<button type="button" id="lensOwnBtn" style="position:fixed;right:12px;bottom:76px;z-index:50;padding:12px 16px;border-radius:24px;border:0;font-weight:700;background:#ff8a00;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.4)">' + X("open") + "</button>");
  } else if (!show && b) { b.remove(); }
}
setInterval(ensureBtn, 1000);

document.addEventListener("click", function (e) {
  if (e.target.closest("#lensOwnBtn")) { openPanel(); }
  else if (e.target.closest("#lensOwnClose")) { var p = $x("lensOwnPanel"); if (p) { p.remove(); } }
  else if (e.target.closest("#lensOwnMake")) { makeSheets(); }
  else if (e.target.closest("#lensOwnAgain")) { printReady(); }
});
document.addEventListener("change", function (e) { if (e.target.id === "lensOwnShop") { shopId0 = e.target.value; loadSheets(); } });

function say(t) { var m = $x("lensOwnMsg"); if (m) { m.textContent = t || ""; } }

async function openPanel() {
  if ($x("lensOwnPanel")) { return; }
  document.body.insertAdjacentHTML("beforeend",
    '<div id="lensOwnPanel" style="position:fixed;inset:0;z-index:60;overflow:auto;padding:16px;background:var(--bg,#111826);color:var(--text,#fff)">' +
    '<button type="button" id="lensOwnClose" style="padding:10px 14px;margin-bottom:12px">← ' + X("close") + "</button>" +
    "<h2>" + X("title") + '</h2><div id="lensOwnBody"><p>' + X("wait") + "</p></div></div>");
  var r = await db.rpc("lens_owner_shops");
  if (r.error) { $x("lensOwnBody").innerHTML = "<p>" + X("err") + esc(r.error.message) + "</p>"; return; }
  shops = r.data || [];
  var o = '<option value="">' + X("none") + "</option>";
  shops.forEach(function (s) { o += '<option value="' + esc(s.id) + '">' + esc(s.name) + "</option>"; });
  $x("lensOwnBody").innerHTML =
    "<label>" + X("shop") + '</label><select id="lensOwnShop" style="display:block;width:100%;padding:12px;margin:6px 0 14px">' + o + "</select>" +
    "<label>" + X("count") + '</label><input id="lensOwnN" type="number" min="1" max="50" value="10" inputmode="numeric" style="display:block;width:100%;padding:12px;margin:6px 0 14px">' +
    '<button type="button" id="lensOwnMake" class="main" style="width:100%;padding:14px;font-weight:700">' + X("make") + "</button>" +
    '<p id="lensOwnMsg" style="margin:12px 0"></p><div id="lensOwnList"></div>';
  shopId0 = "";
}

async function loadSheets() {
  sheets = [];
  var box = $x("lensOwnList");
  if (!shopId0) { box.innerHTML = ""; return; }
  var r = await db.rpc("lens_owner_sheets", { p_shop: shopId0 });
  if (r.error) { say(X("err") + r.error.message); return; }
  sheets = r.data || [];
  var n = { issued: 0, in_progress: 0, consumed: 0 };
  sheets.forEach(function (s) { if (n[s.status] !== undefined) { n[s.status]++; } });
  box.innerHTML = "<p><b>" + X("ready") + " : " + n.issued + "</b> · " + X("inprog") + " : " + n.in_progress + " · " + X("used") + " : " + n.consumed + "</p>" +
    '<button type="button" id="lensOwnAgain" style="width:100%;padding:12px">' + X("again") + "</button>";
}

function shopName() {
  for (var i = 0; i < shops.length; i++) { if (shops[i].id === shopId0) { return shops[i].name; } }
  return "";
}

async function printSheets(ids) {
  try { await window.DKLens.loadQR(); } catch (e) { return say(X("noqr")); }
  if (!$x("lensPrintCss")) { document.head.insertAdjacentHTML("beforeend", '<style id="lensPrintCss">' + window.DKLens.PCSS + "</style>"); }
  if (!$x("lensPrintCss2")) { document.head.insertAdjacentHTML("beforeend", '<style id="lensPrintCss2">@media print{#lensPrint .lp+.lp{break-before:page;page-break-before:always}}</style>'); }
  if (!$x("lensPrint")) { document.body.insertAdjacentHTML("beforeend", '<div id="lensPrint"></div>'); }
  var name = shopName(), h = "";
  ids.forEach(function (id) { h += window.DKLens.sheetHtml(id, name); });
  $x("lensPrint").innerHTML = h;
  window.print();
}

async function makeSheets() {
  var n = parseInt($x("lensOwnN").value, 10);
  if (!shopId0) { return say(X("none")); }
  if (!(n >= 1 && n <= 50)) { return say(X("bad")); }
  var b = $x("lensOwnMake"); b.disabled = true; say(X("wait"));
  var r = await db.rpc("lens_owner_create", { p_shop: shopId0, p_count: n });
  b.disabled = false;
  if (r.error) { return say(X("err") + r.error.message); }
  say(X("made"));
  await loadSheets();
  await printSheets(r.data || []);
}

async function printReady() {
  var ids = sheets.filter(function (s) { return s.status === "issued"; }).map(function (s) { return s.id; }).slice(0, 50);
  if (!ids.length) { return say(X("nothing")); }
  await printSheets(ids);
}
})();
