(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
if (typeof db === "undefined") { return; }

/* Lens - écran « À vérifier » : corriger ou ignorer les lignes douteuses (30 jours). */
var TX = {
  fr: { title: "À vérifier", none: "Rien à vérifier.", days: "Expire dans {d} jour(s)", line: "Ligne {n} de la fiche",
        prix_manquant: "Prix manquant", vente_sous_cout: "Vente sous le coût", nom_proche: "Nom proche d'un produit déjà en stock", donnees_invalides: "Données à corriger",
        similar: "Produits proches dans ton stock :", same: "C'est le même produit : ", fresh: "C'est un nouveau produit",
        confirmLoss: "Je confirme vendre sous le coût", add: "Ajouter au stock", skip: "Ignorer",
        confirmSkip: "Ignorer cette ligne ? Tu ne pourras plus la retrouver.", added: "Ligne ajoutée au stock.", skipped: "Ligne ignorée.",
        name: "Nom du produit", kind: "Type", food: "Aliment", cosmetic: "Cosmétique", other: "Autre", boxes: "Boîtes", pieces: "Pièces par boîte",
        boxPrice: "Prix d'achat d'une boîte", sellPrice: "Prix de vente d'une pièce", date: "Date d'expiration", close: "Fermer", wait: "…",
        e_ligne_inconnue: "Cette ligne n'existe plus.", e_deja_traitee: "Cette ligne est déjà traitée.", e_expiree: "Cette ligne a expiré.",
        e_abonnement_expire: "Ton abonnement est expiré.", e_vente_sous_cout: "Confirme la vente sous le coût.", e_donnees_invalides: "Vérifie : nom, boîtes, pièces et prix.",
        offline: "Pas de connexion. Réessaie.", err: "Erreur : " },
  sw: { title: "Za kukagua", none: "Hakuna cha kukagua.", days: "Inaisha baada ya siku {d}", line: "Mstari {n} wa karatasi",
        prix_manquant: "Bei haipo", vente_sous_cout: "Mauzo chini ya gharama", nom_proche: "Jina linafanana na bidhaa iliyopo kwenye stoku", donnees_invalides: "Taarifa za kurekebisha",
        similar: "Bidhaa zinazofanana kwenye stoku yako:", same: "Ni bidhaa ile ile: ", fresh: "Ni bidhaa mpya",
        confirmLoss: "Nathibitisha kuuza chini ya gharama", add: "Ongeza kwenye stoku", skip: "Puuza",
        confirmSkip: "Puuza mstari huu? Hutaweza kuupata tena.", added: "Mstari umeongezwa kwenye stoku.", skipped: "Mstari umepuuzwa.",
        name: "Jina la bidhaa", kind: "Aina", food: "Chakula", cosmetic: "Vipodozi", other: "Nyingine", boxes: "Masanduku", pieces: "Vipande kwa sanduku",
        boxPrice: "Bei ya kununua sanduku moja", sellPrice: "Bei ya kuuza kipande kimoja", date: "Tarehe ya kuisha muda", close: "Funga", wait: "…",
        e_ligne_inconnue: "Mstari huu haupo tena.", e_deja_traitee: "Mstari huu umeshashughulikiwa.", e_expiree: "Mstari huu umeisha muda.",
        e_abonnement_expire: "Usajili wako umeisha.", e_vente_sous_cout: "Thibitisha mauzo chini ya gharama.", e_donnees_invalides: "Kagua: jina, masanduku, vipande na bei.",
        offline: "Hakuna mtandao. Jaribu tena.", err: "Hitilafu: " }
};
function X(k, v) {
  var t = (typeof L !== "undefined" && TX[L] && TX[L][k]) || TX.fr[k] || k;
  if (v) { Object.keys(v).forEach(function (a) { t = t.replace("{" + a + "}", v[a]); }); }
  return t;
}
function esc(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, ""); }
var items = [], busy = false;

function fld(id, f, label, val, type, extra) {
  return '<label style="display:block;margin-top:8px"><small>' + label + '</small><input data-rv="' + f + '" data-id="' + id + '" type="' + (type || "text") + '" value="' + esc(val) + '" ' + (extra || "") +
    ' style="display:block;width:100%;padding:10px;box-sizing:border-box"></label>';
}
function card(it) {
  var d = it.data || {}, left = Math.max(0, Math.ceil((Date.parse(it.expires_at) - Date.now()) / 86400000));
  var h = '<div data-card="' + it.id + '" style="border:1px solid #666;border-radius:10px;padding:10px;margin:12px 0"><b>' + X("line", { n: it.row_no }) + '</b><br><span style="color:#ffb347">' + X(it.reason) +
    "</span> · <small>" + X("days", { d: left }) + "</small>" +
    fld(it.id, "name", X("name"), d.name, "text", 'autocapitalize="characters" maxlength="40"');
  if (it.reason === "nom_proche" && it.similar && it.similar.length) {
    h += "<p><small>" + X("similar") + "</small></p>";
    it.similar.forEach(function (n) { h += '<button type="button" data-same="' + esc(it.id) + '" data-name="' + esc(n) + '" style="display:block;width:100%;padding:8px;margin:4px 0">' + X("same") + esc(n) + "</button>"; });
    h += '<button type="button" data-fresh="' + esc(it.id) + '" style="display:block;width:100%;padding:8px;margin:4px 0">' + X("fresh") + "</button>";
  }
  h += '<label style="display:block;margin-top:8px"><small>' + X("kind") + '</small><select data-rv="kind" data-id="' + it.id + '" style="display:block;width:100%;padding:10px">' +
    ["", "food", "cosmetic", "other"].map(function (k) { return '<option value="' + k + '"' + ((d.kind || "") === k ? " selected" : "") + ">" + (k ? X(k) : "—") + "</option>"; }).join("") + "</select></label>" +
    fld(it.id, "boxes", X("boxes"), d.boxes, "number", 'inputmode="numeric" min="1"') + fld(it.id, "pieces", X("pieces"), d.pieces, "number", 'inputmode="numeric" min="1"') +
    fld(it.id, "box_price", X("boxPrice"), d.box_price, "text", 'inputmode="decimal"') + fld(it.id, "sell_price", X("sellPrice"), d.sell_price, "text", 'inputmode="decimal"') +
    fld(it.id, "date", X("date"), d.date, "date");
  if (it.reason === "vente_sous_cout") { h += '<label style="display:block;margin-top:10px"><input type="checkbox" data-loss="' + it.id + '"> ' + X("confirmLoss") + "</label>"; }
  h += '<p data-msg="' + it.id + '" style="color:#ff8080;margin:8px 0"></p>' +
    '<button type="button" data-add="' + it.id + '" class="main" style="width:100%;padding:12px;font-weight:700">' + X("add") + "</button>" +
    '<button type="button" data-skip="' + it.id + '" style="width:100%;padding:10px;margin-top:8px">' + X("skip") + "</button></div>";
  return h;
}
function render() {
  var p = $x("lensRevPanel"); if (!p) { return; }
  var h = "<h2>" + X("title") + "</h2>";
  if (!items.length) { h += "<p>" + X("none") + "</p>"; } else { items.forEach(function (it) { h += card(it); }); }
  h += '<button type="button" id="lensRevClose" style="width:100%;padding:12px;margin-top:10px">' + X("close") + "</button>";
  p.innerHTML = h;
}
async function open() {
  if ($x("lensRevPanel")) { return; }
  document.body.insertAdjacentHTML("beforeend", '<div id="lensRevPanel" style="position:fixed;inset:0;z-index:99999;overflow:auto;padding:16px;background:var(--bg,#111826);color:var(--text,#fff)"><p>' + X("wait") + "</p></div>");
  var r = await db.rpc("lens_pending_list", { p_shop: shopId });
  if (r.error) { $x("lensRevPanel").innerHTML = "<p>" + X("err") + esc(r.error.message) + '</p><button type="button" id="lensRevClose" style="width:100%;padding:12px">' + X("close") + "</button>"; return; }
  items = r.data || [];
  render();
}
function find(id) { for (var i = 0; i < items.length; i++) { if (items[i].id === id) { return items[i]; } } return null; }
function num(v) { var t = String(v == null ? "" : v).trim().replace(",", "."); if (t === "") { return null; } var n = Number(t); return isFinite(n) ? n : NaN; }
function msg(id, t) { var m = document.querySelector('[data-msg="' + id + '"]'); if (m) { m.textContent = t || ""; } }
function val(id, f) { var e = document.querySelector('[data-rv="' + f + '"][data-id="' + id + '"]'); return e ? e.value : ""; }

async function act(id, action) {
  if (busy) { return; }
  var row = null;
  if (action === "add") {
    var bp = num(val(id, "box_price")), sp = num(val(id, "sell_price")), c = document.querySelector('[data-loss="' + id + '"]');
    if (bp === null || sp === null || isNaN(bp) || isNaN(sp) || !String(val(id, "name")).trim() || !(parseInt(val(id, "boxes"), 10) >= 1) || !(parseInt(val(id, "pieces"), 10) >= 1)) { return msg(id, X("e_donnees_invalides")); }
    row = { name: String(val(id, "name")).trim().toUpperCase(), kind: val(id, "kind") || null, boxes: parseInt(val(id, "boxes"), 10), pieces: parseInt(val(id, "pieces"), 10),
            box_price: bp, sell_price: sp, date: val(id, "date") || "", confirm_loss: !!(c && c.checked) };
  } else if (!window.confirm(X("confirmSkip"))) { return; }
  busy = true; msg(id, X("wait"));
  var r;
  try { r = await db.rpc("lens_pending_resolve", { p_id: id, p_action: action, p_row: row }); }
  catch (e) { r = { error: { message: String(e && e.message || e) } }; }
  busy = false;
  if (r.error) {
    var m = String(r.error.message || ""), code = "";
    ["ligne_inconnue", "deja_traitee", "expiree", "abonnement_expire", "vente_sous_cout", "donnees_invalides"].forEach(function (k) { if (m.indexOf(k) >= 0) { code = k; } });
    return msg(id, code ? X("e_" + code) : (/fetch|network|failed|timeout/i.test(m) ? X("offline") : X("err") + m));
  }
  items = items.filter(function (it) { return it.id !== id; });
  render();
  var p = $x("lensRevPanel"); p.insertAdjacentHTML("afterbegin", '<p style="color:#7ddc8a">' + X(action === "add" ? "added" : "skipped") + "</p>");
  if (window.DKLens && window.DKLens.refresh) { window.DKLens.refresh(); }
}

document.addEventListener("click", function (e) {
  var t = e.target; if (!t.closest) { return; }
  var b;
  if (t.closest("#lensRevClose")) { var p = $x("lensRevPanel"); if (p) { p.remove(); } if (window.DKLens && window.DKLens.refresh) { window.DKLens.refresh(); } return; }
  if ((b = t.closest("[data-same]"))) { var inp = document.querySelector('[data-rv="name"][data-id="' + b.dataset.same + '"]'); if (inp) { inp.value = b.dataset.name; } return; }
  if ((b = t.closest("[data-fresh]"))) { var it = find(b.dataset.fresh), i2 = document.querySelector('[data-rv="name"][data-id="' + b.dataset.fresh + '"]'); if (it && i2) { i2.value = (it.data && it.data.name) || ""; } return; }
  if ((b = t.closest("[data-add]"))) { return act(b.dataset.add, "add"); }
  if ((b = t.closest("[data-skip]"))) { return act(b.dataset.skip, "skip"); }
  if (t.closest("[data-lens-review]")) { open(); }
});
window.DKLensReview = { open: open };
})();
