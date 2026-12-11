(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
if (typeof db === "undefined") { return; }

/* Lens - écran propriétaire « Livrer des fiches ». Produit un vrai fichier PDF (jsPDF), sans passer par l'impression. */
var JSPDF_URL = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
var TX = {
  fr: { open: "Fiches Lens", title: "Livrer des fiches", close: "Fermer", shop: "Boutique", count: "Nombre de fiches (1 à 50)",
        make: "Créer les fiches et préparer le PDF", again: "Refaire le PDF des fiches prêtes", ready: "Prêtes", inprog: "En cours", used: "Utilisées",
        none: "Choisis une boutique.", wait: "…", err: "Erreur : ", prep: "Préparation du PDF…",
        pdfok: "PDF prêt : {n} fiche(s).", share: "Envoyer le PDF (WhatsApp…)", dl: "Télécharger le PDF",
        nothing: "Aucune fiche prête pour cette boutique.", bad: "Nombre invalide (1 à 50).", nolib: "Outil PDF ou QR indisponible. Vérifie Internet." },
  sw: { open: "Karatasi za Lens", title: "Kutoa karatasi", close: "Funga", shop: "Duka", count: "Idadi ya karatasi (1 hadi 50)",
        make: "Tengeneza karatasi na uandae PDF", again: "Rudia PDF ya karatasi tayari", ready: "Tayari", inprog: "Zinaendelea", used: "Zimetumika",
        none: "Chagua duka.", wait: "…", err: "Hitilafu: ", prep: "Inaandaa PDF…",
        pdfok: "PDF iko tayari: karatasi {n}.", share: "Tuma PDF (WhatsApp…)", dl: "Pakua PDF",
        nothing: "Hakuna karatasi tayari kwa duka hili.", bad: "Idadi si sahihi (1 hadi 50).", nolib: "Zana ya PDF au QR haipatikani. Angalia Internet." }
};
function X(k) { return (typeof L !== "undefined" && TX[L] && TX[L][k]) || TX.fr[k] || k; }
function esc(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, ""); }

var shops = [], sheets = [], shopId0 = "", pdfFile = null;

/* ---------- PDF d'une fiche A4 paysage (mêmes mesures que la fiche de lens.js) ---------- */
function loadJs(src, test) {
  return new Promise(function (ok, ko) {
    if (test()) { return ok(); }
    var s = document.createElement("script");
    s.src = src; s.onload = ok; s.onerror = function () { ko(new Error("nolib")); };
    document.head.appendChild(s);
  });
}
function drawSheet(doc, id, shop, qrmod) {
  var ox = 8, oy = 8, x, y, i, j, k;
  doc.setFillColor(0, 0, 0);
  doc.rect(ox, oy, 7, 7, "F"); doc.rect(ox + 274, oy, 7, 7, "F");
  doc.rect(ox, oy + 186, 7, 7, "F"); doc.rect(ox + 274, oy + 186, 7, 7, "F");
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "bold"); doc.setFontSize(17);
  doc.text("DUKYO LENS - Fiche de stock", ox + 8, oy + 16);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9);
  doc.text(String(shop || ""), ox + 8, oy + 22);
  doc.text("Fiche n° " + id.slice(0, 8).toUpperCase(), ox + 8, oy + 27);
  doc.text("Écrire en MAJUSCULES, une lettre ou un chiffre par case. Cocher un seul type.", ox + 8, oy + 32);
  /* QR */
  var n = qrmod.n, cell = 26 / (n + 6), qx = ox + 281 - 8 - 26, qy = oy + 10;
  for (i = 0; i < n; i++) {
    j = 0;
    while (j < n) {
      if (qrmod.dark(i, j)) {
        k = j; while (k < n && qrmod.dark(i, k)) { k++; }
        doc.rect(qx + (j + 3) * cell, qy + (i + 3) * cell, (k - j) * cell + 0.02, cell + 0.02, "F");
        j = k;
      } else { j++; }
    }
  }
  /* colonnes */
  var W = [6, 76.8, 33, 19.2, 19.2, 28.8, 28.8, 44.4], X0 = [], cx = ox + 8 + 0.5;
  for (i = 0; i < W.length; i++) { X0.push(cx); cx += W[i] + 1; }
  var rowW = 281 - 16, ty = oy + 40;
  doc.setFillColor(207, 207, 207); doc.rect(ox + 8, ty, rowW, 9, "F");
  var H = ["N°", "NOM DU PRODUIT", "TYPE (COCHER)", "BOÎTES", "PIÈCES PAR BOÎTE", "PRIX ACHAT D'UNE BOÎTE", "PRIX VENTE D'UNE PIÈCE", "DATE EXPIRATION JJ/MM/AAAA"];
  doc.setFont("helvetica", "bold"); doc.setFontSize(6.5);
  for (i = 0; i < H.length; i++) {
    var ln = doc.splitTextToSize(H[i], W[i]);
    doc.text(ln, X0[i], ty + (9 - ln.length * 2.7) / 2 + 2.1);
  }
  var r0 = ty + 10;
  doc.setDrawColor(51, 51, 51); doc.setLineWidth(0.3);
  function boxes(bx, by, cnt) { for (var b = 0; b < cnt; b++) { doc.rect(bx + b * 4.8, by, 4.8, 8, "S"); } return bx + cnt * 4.8; }
  for (i = 1; i <= 10; i++) {
    y = r0 + (i - 1) * 12.5;
    if (i % 2 === 0) { doc.setFillColor(233, 233, 233); doc.rect(ox + 8, y, rowW, 12.5, "F"); }
    doc.setFont("helvetica", "normal"); doc.setFontSize(8.5);
    doc.text(String(i), X0[0] + 3, y + 7.3, { align: "center" });
    boxes(X0[1], y + 2.25, 16);
    doc.setFont("helvetica", "bold"); doc.setFontSize(5.8);
    var T = ["ALIMENT", "COSMÉT.", "AUTRE"];
    for (j = 0; j < 3; j++) {
      var tx0 = X0[2] + j * 11;
      doc.rect(tx0 + 3.1, y + 2.3, 4.8, 4.8, "S");
      doc.text(T[j], tx0 + 5.5, y + 9.8, { align: "center" });
    }
    boxes(X0[3], y + 2.25, 4); boxes(X0[4], y + 2.25, 4);
    boxes(X0[5], y + 2.25, 6); boxes(X0[6], y + 2.25, 6);
    doc.setFont("helvetica", "normal"); doc.setFontSize(11);
    var dx = boxes(X0[7], y + 2.25, 2);
    doc.text("/", dx + 1.5, y + 7.3, { align: "center" }); dx = boxes(dx + 3, y + 2.25, 2);
    doc.text("/", dx + 1.5, y + 7.3, { align: "center" }); boxes(dx + 3, y + 2.25, 4);
  }
  doc.setFont("helvetica", "normal"); doc.setFontSize(8);
  doc.text("Fiche à usage unique : une fois scannée, elle ne peut plus servir. Garder la feuille bien à plat, 4 coins noirs visibles sur la photo.", 148.5, oy + 190, { align: "center" });
}
function qrModules(text) {
  var q = window.qrcode(0, "M"); q.addData(text); q.make();
  return { n: q.getModuleCount(), dark: function (r, c) { return q.isDark(r, c); } };
}
async function buildPdf(ids, shop) {
  await window.DKLens.loadQR();
  await loadJs(JSPDF_URL, function () { return window.jspdf && window.jspdf.jsPDF; });
  var doc = new window.jspdf.jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  ids.forEach(function (id, i) {
    if (i > 0) { doc.addPage("a4", "landscape"); }
    drawSheet(doc, id, shop, qrModules("DKLENS1:" + id));
  });
  return doc.output("blob");
}
window.DKLensAdmin = { buildPdf: buildPdf, drawSheet: drawSheet, open: function () { return openPanel(); } };

/* ---------- bouton flottant + panneau ---------- */
function ensureBtn() {
  if (window.DKMenuOwnerOK) { var ob = $x("lensOwnBtn"); if (ob) { ob.remove(); } return; }
  var own = $x("own"), b = $x("lensOwnBtn");
  var show = own && !own.classList.contains("hidden");
  if (show && !b) {
    document.body.insertAdjacentHTML("beforeend", '<button type="button" id="lensOwnBtn" style="position:fixed;right:12px;bottom:76px;z-index:50;padding:12px 16px;border-radius:24px;border:0;font-weight:700;background:#ff8a00;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.4)">' + X("open") + "</button>");
  } else if (!show && b) { b.remove(); }
}
setInterval(ensureBtn, 1000); /* le bouton orange disparaît seulement si le menu rangé (menuowner.js) est actif */

document.addEventListener("click", function (e) {
  if (e.target.closest("#lensOwnBtn")) { openPanel(); }
  else if (e.target.closest("#lensOwnClose")) { var p = $x("lensOwnPanel"); if (p) { p.remove(); } }
  else if (e.target.closest("#lensOwnMake")) { makeSheets(); }
  else if (e.target.closest("#lensOwnAgain")) { redo(); }
  else if (e.target.closest("#lensOwnShare")) { sharePdf(); }
  else if (e.target.closest("#lensOwnDl")) { downloadPdf(); }
});
document.addEventListener("change", function (e) { if (e.target.id === "lensOwnShop") { shopId0 = e.target.value; pdfFile = null; loadSheets(); } });

function say(t) { var m = $x("lensOwnMsg"); if (m) { m.textContent = t || ""; } }

async function openPanel() {
  if ($x("lensOwnPanel")) { return; }
  document.body.insertAdjacentHTML("beforeend",
    '<div id="lensOwnPanel" style="position:fixed;inset:0;z-index:99999;overflow:auto;padding:16px;background:var(--bg,#111826);color:var(--text,#fff)">' +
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
    '<p id="lensOwnMsg" style="margin:12px 0"></p><div id="lensOwnOut"></div><div id="lensOwnList"></div>';
  shopId0 = ""; pdfFile = null;
}

async function loadSheets() {
  sheets = [];
  var box = $x("lensOwnList");
  $x("lensOwnOut").innerHTML = "";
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

async function prepare(ids) {
  say(X("prep")); $x("lensOwnOut").innerHTML = ""; pdfFile = null;
  try {
    var blob = await buildPdf(ids, shopName());
    var slug = shopName().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "boutique";
    pdfFile = new File([blob], "fiches-lens-" + slug + ".pdf", { type: "application/pdf" });
    say(X("pdfok").replace("{n}", ids.length));
    $x("lensOwnOut").innerHTML =
      '<button type="button" id="lensOwnShare" class="main" style="width:100%;padding:14px;font-weight:700;margin-bottom:8px">' + X("share") + "</button>" +
      '<button type="button" id="lensOwnDl" style="width:100%;padding:12px;margin-bottom:14px">' + X("dl") + "</button>";
  } catch (e) { say(e && e.message === "nolib" ? X("nolib") : X("err") + ((e && e.message) || e)); }
}

async function makeSheets() {
  var n = parseInt($x("lensOwnN").value, 10);
  if (!shopId0) { return say(X("none")); }
  if (!(n >= 1 && n <= 50)) { return say(X("bad")); }
  var b = $x("lensOwnMake"); b.disabled = true; say(X("wait"));
  var r = await db.rpc("lens_owner_create", { p_shop: shopId0, p_count: n });
  b.disabled = false;
  if (r.error) { return say(X("err") + r.error.message); }
  var ids = r.data || [];
  await loadSheets();
  await prepare(ids);
}

async function redo() {
  var ids = sheets.filter(function (s) { return s.status === "issued"; }).map(function (s) { return s.id; }).slice(0, 50);
  if (!ids.length) { return say(X("nothing")); }
  await prepare(ids);
}

async function sharePdf() {
  if (!pdfFile) { return; }
  try {
    if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
      await navigator.share({ files: [pdfFile], title: "Dukyo Lens" });
      return;
    }
  } catch (e) { if (e && e.name === "AbortError") { return; } }
  downloadPdf();
}
function downloadPdf() {
  if (!pdfFile) { return; }
  /* data: au lieu de blob: (le téléchargement d'un blob échoue sur certains téléphones) */
  var fr = new FileReader();
  fr.onload = function () {
    var a = document.createElement("a");
    a.href = fr.result; a.download = pdfFile.name;
    document.body.appendChild(a); a.click(); a.remove();
  };
  fr.onerror = function () { say(X("err") + "PDF"); };
  fr.readAsDataURL(pdfFile);
}
})();
