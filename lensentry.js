(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
if (typeof db === "undefined") { return; }

/* Lens - saisie des lignes d'une fiche ouverte (V1 : le commerçant recopie, relit, puis envoie). */
var TX = {
  fr: { title: "Saisie de la fiche", photo: "Photo de la fiche", take: "Prendre une photo", pick: "Importer une photo",
        help: "Regarde la photo et recopie chaque ligne de la fiche.", line: "Ligne", name: "Nom du produit", kind: "Type",
        food: "Aliment", cosmetic: "Cosmétique", other: "Autre", boxes: "Boîtes", pieces: "Pièces par boîte",
        boxPrice: "Prix d'achat d'une boîte", sellPrice: "Prix de vente d'une pièce", date: "Date d'expiration",
        add: "+ Ajouter une ligne", remove: "Supprimer cette ligne", check: "Vérifier", back: "Modifier", confirm: "Confirmer et envoyer",
        recap: "Récapitulatif : relis bien avant d'envoyer.", pcs: "pièces", buyUnit: "achat/pièce", sell: "vente/pièce",
        warnPrice: "Prix manquant : cette ligne ira dans « À vérifier ».", warnLoss: "Vente sous le coût : cette ligne ira dans « À vérifier ».",
        needOne: "Ajoute au moins une ligne.", fixLine: "Ligne {n} : le nom, les boîtes et les pièces par boîte sont obligatoires.",
        badNum: "Ligne {n} : un prix n'est pas un nombre.", left: "Temps restant : {m} min", expired: "Temps écoulé. Rescanne la fiche.",
        sending: "Envoi…", done: "Terminé !", doneImp: "{n} produit(s) ajouté(s) au stock.", donePend: "{n} ligne(s) à vérifier (30 jours).",
        close: "Fermer", maxRows: "10 lignes au maximum.",
        fiche_deja_utilisee: "Cette fiche est déjà utilisée.", fiche_non_ouverte: "Cette fiche n'est pas ouverte. Rescanne-la.",
        verrou_expire: "Les 30 minutes sont écoulées. Rescanne la fiche.", abonnement_expire: "Ton abonnement est expiré.",
        lignes_invalides: "Lignes invalides (10 maximum).", fiche_vide: "La fiche est vide : ajoute au moins une ligne.", fiche_inconnue: "Cette fiche n'existe pas ou n'est pas à ta boutique.",
        offline: "Pas de connexion. Tes lignes sont gardées : réessaie.", err: "Erreur : " },
  sw: { title: "Kuingiza karatasi", photo: "Picha ya karatasi", take: "Piga picha", pick: "Leta picha",
        help: "Angalia picha na uandike kila mstari wa karatasi.", line: "Mstari", name: "Jina la bidhaa", kind: "Aina",
        food: "Chakula", cosmetic: "Vipodozi", other: "Nyingine", boxes: "Masanduku", pieces: "Vipande kwa sanduku",
        boxPrice: "Bei ya kununua sanduku moja", sellPrice: "Bei ya kuuza kipande kimoja", date: "Tarehe ya kuisha muda",
        add: "+ Ongeza mstari", remove: "Futa mstari huu", check: "Kagua", back: "Hariri", confirm: "Thibitisha na utume",
        recap: "Muhtasari: soma vizuri kabla ya kutuma.", pcs: "vipande", buyUnit: "ununuzi/kipande", sell: "mauzo/kipande",
        warnPrice: "Bei haipo: mstari huu utaenda kwenye « Za kukagua ».", warnLoss: "Mauzo chini ya gharama: mstari huu utaenda kwenye « Za kukagua ».",
        needOne: "Ongeza angalau mstari mmoja.", fixLine: "Mstari {n}: jina, masanduku na vipande kwa sanduku ni lazima.",
        badNum: "Mstari {n}: bei si namba.", left: "Muda uliobaki: dakika {m}", expired: "Muda umeisha. Skani karatasi tena.",
        sending: "Inatuma…", done: "Imekamilika!", doneImp: "Bidhaa {n} zimeongezwa kwenye stoku.", donePend: "Mistari {n} ya kukagua (siku 30).",
        close: "Funga", maxRows: "Mistari 10 tu.",
        fiche_deja_utilisee: "Karatasi hii imeshatumika.", fiche_non_ouverte: "Karatasi hii haijafunguliwa. Iskani tena.",
        verrou_expire: "Dakika 30 zimeisha. Skani karatasi tena.", abonnement_expire: "Usajili wako umeisha.",
        lignes_invalides: "Mistari si sahihi (isizidi 10).", fiche_vide: "Karatasi ni tupu: ongeza angalau mstari mmoja.", fiche_inconnue: "Karatasi hii haipo au si ya duka lako.",
        offline: "Hakuna mtandao. Mistari yako imehifadhiwa: jaribu tena.", err: "Hitilafu: " }
};
function X(k, v) {
  var t = (typeof L !== "undefined" && TX[L] && TX[L][k]) || TX.fr[k] || k;
  if (v) { Object.keys(v).forEach(function (a) { t = t.replace("{" + a + "}", v[a]); }); }
  return t;
}
function esc(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, ""); }
function sid() { return (typeof shopId !== "undefined" && shopId) ? shopId : "x"; }
function KEY() { return "dklens_draft_" + sid(); }

var S = null, tick = null, sending = false;

function save() {
  try { localStorage.setItem(KEY(), JSON.stringify({ sheet: S.sheet, until: S.until, importId: S.importId, rows: S.rows })); } catch (e) { /* stockage indisponible */ }
}
function clearDraft() { try { localStorage.removeItem(KEY()); } catch (e) { /* rien */ } }
function readDraft() {
  try {
    var d = JSON.parse(localStorage.getItem(KEY()) || "null");
    if (d && d.sheet && d.until > Date.now() && Array.isArray(d.rows)) { return d; }
  } catch (e) { /* brouillon illisible */ }
  return null;
}
function uuid() {
  if (window.crypto && crypto.randomUUID) { return crypto.randomUUID(); }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); });
}
function blankRow() { return { name: "", kind: "", boxes: "", pieces: "", boxPrice: "", sellPrice: "", date: "" }; }

function open(info, draft) {
  var until = Date.parse(info && info.lock_until) || (Date.now() + 30 * 60000);
  S = { sheet: info.sheet_id, until: until, importId: uuid(), rows: [blankRow()], photoUrl: "", mode: "form", msg: "" };
  if (info && info.photo && !draft) { S.photoUrl = URL.createObjectURL(info.photo); }
  if (draft) { S.sheet = draft.sheet; S.until = draft.until; S.importId = draft.importId; S.rows = draft.rows.length ? draft.rows : [blankRow()]; }
  save();
  build();
}
function resume() { var d = readDraft(); if (d) { open({ sheet_id: d.sheet, lock_until: new Date(d.until).toISOString() }, d); } }

function build() {
  var old = $x("lensEntPanel"); if (old) { old.remove(); }
  document.body.insertAdjacentHTML("beforeend", '<div id="lensEntPanel" style="position:fixed;inset:0;z-index:99999;overflow:auto;padding:16px;background:var(--bg,#111826);color:var(--text,#fff)"></div>');
  if (tick) { clearInterval(tick); }
  tick = setInterval(showTime, 20000);
  render();
}
function minLeft() { return Math.max(0, Math.ceil((S.until - Date.now()) / 60000)); }
function showTime() {
  var t = $x("lensEntTime"); if (!t || !S) { return; }
  t.textContent = S.until > Date.now() ? X("left", { m: minLeft() }) : X("expired");
}
function inp(i, f, label, type, extra) {
  return '<label style="display:block;margin-top:8px"><small>' + label + '</small><input data-f="' + f + '" data-i="' + i + '" type="' + (type || "text") + '" value="' + esc(S.rows[i][f]) + '" ' + (extra || "") +
    ' style="display:block;width:100%;padding:10px;box-sizing:border-box"></label>';
}
function render() {
  var p = $x("lensEntPanel"); if (!p || !S) { return; }
  if (S.mode === "recap") { return renderRecap(p); }
  if (S.mode === "done") { return; }
  var h = "<h2>" + X("title") + '</h2><p id="lensEntTime"></p><h3>' + X("photo") + "</h3>" +
    (S.photoUrl ? '<div style="overflow:auto;max-height:45vh;border:1px solid #666;border-radius:8px;touch-action:pan-x pan-y pinch-zoom"><img src="' + S.photoUrl + '" style="width:100%"></div>' : "") +
    '<label style="display:block;text-align:center;padding:12px;border:1px solid #888;border-radius:8px;margin:8px 0">' + X("take") + '<input id="lensEntCam" type="file" accept="image/*" capture="environment" style="display:none"></label>' +
    '<label style="display:block;text-align:center;padding:12px;border:1px solid #888;border-radius:8px;margin:8px 0">' + X("pick") + '<input id="lensEntPick" type="file" accept="image/*" style="display:none"></label>' +
    "<p><small>" + X("help") + "</small></p>";
  S.rows.forEach(function (r, i) {
    h += '<div style="border:1px solid #666;border-radius:10px;padding:10px;margin:12px 0"><b>' + X("line") + " " + (i + 1) + "</b>" +
      inp(i, "name", X("name"), "text", 'autocapitalize="characters" maxlength="40"') +
      '<label style="display:block;margin-top:8px"><small>' + X("kind") + '</small><select data-f="kind" data-i="' + i + '" style="display:block;width:100%;padding:10px">' +
      ["", "food", "cosmetic", "other"].map(function (k) { return '<option value="' + k + '"' + (r.kind === k ? " selected" : "") + ">" + (k ? X(k) : "—") + "</option>"; }).join("") + "</select></label>" +
      inp(i, "boxes", X("boxes"), "number", 'inputmode="numeric" min="1"') + inp(i, "pieces", X("pieces"), "number", 'inputmode="numeric" min="1"') +
      inp(i, "boxPrice", X("boxPrice"), "text", 'inputmode="decimal"') + inp(i, "sellPrice", X("sellPrice"), "text", 'inputmode="decimal"') +
      inp(i, "date", X("date"), "date") +
      (S.rows.length > 1 ? '<button type="button" data-del="' + i + '" style="margin-top:10px;padding:8px">' + X("remove") + "</button>" : "") + "</div>";
  });
  h += '<button type="button" id="lensEntAdd" style="width:100%;padding:12px">' + X("add") + "</button>" +
    '<p id="lensEntMsg" style="color:#ff8080;margin:12px 0">' + esc(S.msg) + "</p>" +
    '<button type="button" id="lensEntCheck" class="main" style="width:100%;padding:14px;font-weight:700">' + X("check") + "</button>" +
    '<button type="button" id="lensEntClose" style="width:100%;padding:12px;margin-top:10px">' + X("close") + "</button>";
  p.innerHTML = h; showTime();
}

function num(v) { var t = String(v == null ? "" : v).trim().replace(",", "."); if (t === "") { return null; } var n = Number(t); return isFinite(n) ? n : NaN; }
function clean() {
  var out = [], err = "";
  S.rows.forEach(function (r, i) {
    var empty = !String(r.name).trim() && !r.boxes && !r.pieces && !r.boxPrice && !r.sellPrice && !r.date;
    if (empty || err) { return; }
    var bx = parseInt(r.boxes, 10), pc = parseInt(r.pieces, 10), bp = num(r.boxPrice), sp = num(r.sellPrice);
    if (!String(r.name).trim() || !(bx >= 1) || !(pc >= 1)) { err = X("fixLine", { n: i + 1 }); return; }
    if ((bp !== null && isNaN(bp)) || (sp !== null && isNaN(sp))) { err = X("badNum", { n: i + 1 }); return; }
    out.push({ name: String(r.name).trim().toUpperCase(), kind: r.kind || null, boxes: bx, pieces: pc, box_price: bp, sell_price: sp, date: r.date || "" });
  });
  if (!err && !out.length) { err = X("needOne"); }
  return { rows: out, err: err };
}
function renderRecap(p) {
  var c = S.cleaned, h = "<h2>" + X("title") + "</h2><p><b>" + X("recap") + "</b></p>";
  c.rows.forEach(function (r, i) {
    var warn = "";
    if (r.box_price === null || r.sell_price === null) { warn = X("warnPrice"); }
    else if (r.sell_price < r.box_price / r.pieces) { warn = X("warnLoss"); }
    h += '<div style="border:1px solid #666;border-radius:10px;padding:10px;margin:10px 0"><b>' + (i + 1) + ". " + esc(r.name) + "</b><br>" +
      (r.boxes * r.pieces) + " " + X("pcs") + " (" + r.boxes + " × " + r.pieces + ")<br>" +
      (r.box_price === null ? "—" : Math.round(r.box_price / r.pieces * 100) / 100) + " " + X("buyUnit") + " · " + (r.sell_price === null ? "—" : r.sell_price) + " " + X("sell") +
      (r.date ? "<br>" + esc(r.date.split("-").reverse().join("/")) : "") + (warn ? '<br><span style="color:#ffb347">' + warn + "</span>" : "") + "</div>";
  });
  h += '<p id="lensEntMsg" style="color:#ff8080;margin:12px 0">' + esc(S.msg) + "</p>" +
    '<button type="button" id="lensEntSend" class="main" style="width:100%;padding:14px;font-weight:700">' + X("confirm") + "</button>" +
    '<button type="button" id="lensEntBack" style="width:100%;padding:12px;margin-top:10px">' + X("back") + "</button>";
  p.innerHTML = h;
}

async function send() {
  if (sending) { return; }
  sending = true; S.msg = ""; var b = $x("lensEntSend"); if (b) { b.disabled = true; b.textContent = X("sending"); }
  var r;
  try { r = await db.rpc("lens_import", { p_sheet: S.sheet, p_import_id: S.importId, p_rows: S.cleaned.rows }); }
  catch (e) { r = { error: { message: String(e && e.message || e) } }; }
  sending = false;
  if (r.error) {
    var m = String(r.error.message || ""), code = "";
    ["fiche_deja_utilisee", "fiche_non_ouverte", "verrou_expire", "abonnement_expire", "lignes_invalides", "fiche_vide", "fiche_inconnue"].forEach(function (c) { if (m.indexOf(c) >= 0) { code = c; } });
    if (code === "fiche_deja_utilisee" || code === "verrou_expire" || code === "fiche_non_ouverte" || code === "fiche_inconnue") { clearDraft(); }
    S.msg = code ? X(code) : (/fetch|network|failed|timeout/i.test(m) ? X("offline") : X("err") + m);
    return renderRecap($x("lensEntPanel"));
  }
  clearDraft();
  if (tick) { clearInterval(tick); tick = null; }
  var d = r.data || {}, p = $x("lensEntPanel");
  S.mode = "done";
  p.innerHTML = "<h2>" + X("done") + "</h2><p>" + X("doneImp", { n: d.imported || 0 }) + "</p>" + ((d.pending || 0) > 0 ? "<p>" + X("donePend", { n: d.pending }) + "</p>" : "") +
    '<button type="button" id="lensEntClose" class="main" style="width:100%;padding:14px">' + X("close") + "</button>";
  if (window.DKLens && window.DKLens.refresh) { window.DKLens.refresh(); }
}

function closePanel() { var p = $x("lensEntPanel"); if (p) { p.remove(); } if (tick) { clearInterval(tick); tick = null; } if (window.DKLens && window.DKLens.refresh) { window.DKLens.refresh(); } }

document.addEventListener("input", function (e) {
  var t = e.target; if (!S || !t.dataset || t.dataset.f === undefined) { return; }
  S.rows[+t.dataset.i][t.dataset.f] = t.value; save();
});
document.addEventListener("change", function (e) {
  var t = e.target; if (!S) { return; }
  if (t.dataset && t.dataset.f === "kind") { S.rows[+t.dataset.i].kind = t.value; save(); }
  if (t.id === "lensEntCam" || t.id === "lensEntPick") {
    var f = t.files && t.files[0]; t.value = "";
    if (f) { if (S.photoUrl) { URL.revokeObjectURL(S.photoUrl); } S.photoUrl = URL.createObjectURL(f); render(); }
  }
});
document.addEventListener("click", function (e) {
  var t = e.target; if (!t.closest) { return; }
  var d = t.closest("[data-del]");
  if (d && S) { S.rows.splice(+d.dataset.del, 1); save(); return render(); }
  if (t.closest("#lensEntAdd") && S) { if (S.rows.length >= 10) { S.msg = X("maxRows"); } else { S.rows.push(blankRow()); S.msg = ""; save(); } return render(); }
  if (t.closest("#lensEntCheck") && S) {
    var c = clean(); if (c.err) { S.msg = c.err; return render(); }
    if (S.until <= Date.now()) { S.msg = X("expired"); return render(); }
    S.cleaned = c; S.msg = ""; S.mode = "recap"; return render();
  }
  if (t.closest("#lensEntBack") && S) { S.mode = "form"; S.msg = ""; return render(); }
  if (t.closest("#lensEntSend") && S) { return send(); }
  if (t.closest("#lensEntClose")) { closePanel(); }
  if (t.closest("[data-lens-resume]")) { resume(); }
});

window.DKLensEntry = { open: open, resume: resume, hasDraft: function () { return !!readDraft(); } };
if (window.DKLensScan) { window.DKLensScan.onOpened = function (info) { open(info); }; }
})();
