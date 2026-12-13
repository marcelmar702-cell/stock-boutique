(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
var sv = $x("shopView");
var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!sv || typeof db === "undefined") { return; }

/* Onglet Produits : grand tableau de recharge et de vente (remplace le formulaire d'ajout).
   La liste détaillée des produits (lots, suppression, type) reste en dessous, inchangée. */
var TX = {
  fr: { title: "Produits", mRech: "Recharge", mVente: "Vente", search: "Tape une lettre ou un nom", n: "N°", prod: "Produit", bx: "Boîtes", pc: "Pièces/boîte",
        bp: "Prix boîte", sp: "Prix pièce", kind: "Type", date: "Date d'expiration", amt: "Montant vendu", pcs: "Pièces", first: "À vendre d'abord", ok: "OK",
        food: "Aliment", cosmetic: "Cosmét.", other: "Autre", more: "Voir 10 de plus ({n} restants)", newp: "+ Nouveau produit", name: "✏ Écris le nom ici",
        confR: "Confirmer la recharge", confV: "Confirmer la vente", confForce: "Confirmer quand même", needOne: "Coche OK sur au moins une ligne.",
        badLine: "Ligne {n} ({name}) : {err}",
        eName: "nom manquant", eBx: "boîtes (1 ou plus)", ePc: "pièces par boîte", eBp: "prix de la boîte", eSp: "prix de vente", eDate: "date incorrecte",
        eAmt: "montant manquant", ePcs: "ne tombe pas juste ({n} pièces) : tape le nombre de pièces", ePcsN: "nombre de pièces invalide",
        eStock: "stock insuffisant ({s} disponibles)",
        fDrop: "baisse de prix (manque à gagner {d})", fLoss: "vente sous le coût (perte {d})", fDiff: "montant différent de pièces × prix (écart {d})",
        forceHelp: "Vérifie ces lignes. Si tu es sûr, touche « Confirmer quand même ».",
        done: "{n} ligne(s(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
var sv = $x("shopView");
var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!sv || typeof db === "undefined") { return; }

/* Onglet Produits : grand tableau de recharge et de vente (remplace le formulaire d'ajout).
   La liste détaillée des produits (lots, suppression, type) reste en dessous, inchangée. */
var TX = {
  fr: { title: "Produits", mRech: "Recharge", mVente: "Vente", search: "Chercher un produit…", n: "N°", prod: "Produit", bx: "Boîtes", pc: "Pièces/boîte",
        bp: "Prix boîte", sp: "Prix pièce", kind: "Type", date: "Date d'expiration", amt: "Montant vendu", pcs: "Pièces", first: "À vendre d'abord", ok: "OK",
        food: "Aliment", cosmetic: "Cosmét.", other: "Autre", more: "Voir 10 de plus ({n} restants)", newp: "+ Nouveau produit", name: "✏ Écris le nom ici",
        confR: "Confirmer la recharge", confV: "Confirmer la vente", confForce: "Confirmer quand même", needOne: "Coche OK sur au moins une ligne.",
        badLine: "Ligne {n} ({name}) : {err}",
        eName: "nom manquant", eBx: "boîtes (1 ou plus)", ePc: "pièces par boîte", eBp: "prix de la boîte", eSp: "prix de vente", eDate: "date incorrecte",
        eAmt: "montant manquant", ePcs: "ne tombe pas juste ({n} pièces) : tape le nombre de pièces", ePcsN: "nombre de pièces invalide",
        eStock: "stock insuffisant ({s} disponibles)",
        fDrop: "baisse de prix (manque à gagner {d})", fLoss: "vente sous le coût (perte {d})", fDiff: "montant différent de pièces × prix (écart {d})",
        forceHelp: "Vérifie ces lignes. Si tu es sûr, touche « Confirmer quand même ».",
        done: "{n} ligne(s) enregistrée(s).", doneDrop: " Manque à gagner : {d}.", doneLoss: " Perte : {d}.", doneStat: " (le montant réellement encaissé est enregistré dans les statistiques)",
        confLoss: "Prix de vente sous le coût pour : {names}. Continuer ?", sure: "Enregistrer {n} ligne(s) ?", err: "Erreur : ", wait: "…", none: "Aucun produit.",
        jj: "JJ", mm: "MM", aa: "AAAA",
        vBtn: "🎤 Vente vocale", vListen: "🎤 J’écoute… (toucher pour arrêter)", vSayName: "Dis le nom du produit (ou une lettre).",
        vSayPrice: "{p} : dis maintenant le montant vendu.", vLetter: "Lettre {l} : {n} produit(s). Dis le nom complet.", vMany: "{n} produits correspondent. Dis le nom complet.",
        vNone: "Aucun produit ne correspond à « {t} ».", vBadPrice: "Montant non compris : « {t} ». Dis par exemple : mille cinq cents.",
        vDone: "{p} : {n} pièce(s) pour {m}. Vérifie, puis touche Confirmer.", micNone: "Le micro n’est pas disponible sur ce téléphone.",
        micDenied: "Accès au micro refusé. Autorise le micro dans les réglages du navigateur.", micNoSpeech: "Je n’ai rien entendu. Touche le micro et réessaie.",
        micNet: "Pas de connexion pour la reconnaissance vocale.", micErr: "Erreur du micro : {e}",
        micIdle: "Micro arrêté (rien entendu). Touche le micro pour recommencer.", mic: "🎤",
        rBoxes: "{p} : combien de boîtes ?", rPieces: "{p} : combien de pièces par boîte ? (dis « pareil » pour garder {v})",
        rBoxPrice: "{p} : prix d’une boîte ? (dis « pareil » pour garder {v})", rSell: "{p} : prix de vente d’une pièce ? (dis « pareil » pour garder {v})",
        rDate: "{p} : date d’expiration ? Exemple : vingt janvier deux mille vingt-sept (ou dis « aucune »).", rBad: "Je n’ai pas compris « {t} ».",
        rDone: "{p} : rempli. Vérifie, puis confirme la recharge." },
  sw: { title: "Bidhaa", mRech: "Kujaza stoku", mVente: "Mauzo", search: "Tafuta bidhaa…", n: "Na.", prod: "Bidhaa", bx: "Masanduku", pc: "Vipande/sanduku",
        bp: "Bei ya sanduku", sp: "Bei ya kipande", kind: "Aina", date: "Tarehe ya kuisha muda", amt: "Kiasi kilichouzwa", pcs: "Vipande", first: "Uza kwanza", ok: "SAWA",
        food: "Chakula", cosmetic: "Vipodozi", other: "Nyingine", more: "Ona 10 zaidi ({n} zimebaki)", newp: "+ Bidhaa mpya", name: "✏ Andika jina hapa",
        confR: "Thibitisha kujaza stoku", confV: "Thibitisha mauzo", confForce: "Thibitisha hata hivyo", needOne: "Weka SAWA kwenye angalau mstari mmoja.",
        badLine: "Mstari {n} ({name}): {err}",
        eName: "jina halipo", eBx: "masanduku (1 au zaidi)", ePc: "vipande kwa sanduku", eBp: "bei ya sanduku", eSp: "bei ya kuuza", eDate: "tarehe si sahihi",
        eAmt: "kiasi hakipo", ePcs: "haijakaa sawa (vipande {n}): andika idadi ya vipande", ePcsN: "idadi ya vipande si sahihi",
        eStock: "stoku haitoshi ({s} vipo)",
        fDrop: "bei imepunguzwa (hasara ya mapato {d})", fLoss: "mauzo chini ya gharama (hasara {d})", fDiff: "kiasi tofauti na vipande × bei (tofauti {d})",
        forceHelp: "Kagua mistari hii. Kama una uhakika, gusa « Thibitisha hata hivyo ».",
        done: "Mistari {n} imehifadhiwa.", doneDrop: " Hasara ya mapato: {d}.", doneLoss: " Hasara: {d}.", doneStat: " (kiasi kilichopokelewa kimehifadhiwa kwenye takwimu)",
        confLoss: "Bei ya kuuza iko chini ya gharama kwa: {names}. Endelea?", sure: "Hifadhi mistari {n}?", err: "Hitilafu: ", wait: "…", none: "Hakuna bidhaa.",
        jj: "SS", mm: "MM", aa: "MMMM",
        vBtn: "🎤 Mauzo kwa sauti", vListen: "🎤 Nasikiliza… (gusa kusimamisha)", vSayName: "Sema jina la bidhaa (au herufi).",
        vSayPrice: "{p}: sema sasa kiasi kilichouzwa.", vLetter: "Herufi {l}: bidhaa {n}. Sema jina kamili.", vMany: "Bidhaa {n} zinafanana. Sema jina kamili.",
        vNone: "Hakuna bidhaa inayolingana na « {t} ».", vBadPrice: "Kiasi hakieleweki: « {t} ». Sema kwa mfano: mille cinq cents.",
        vDone: "{p}: vipande {n} kwa {m}. Kagua, kisha gusa Thibitisha.", micNone: "Kipaza sauti hakipatikani kwenye simu hii.",
        micDenied: "Ruhusa ya kipaza sauti imekataliwa. Ruhusu kwenye mipangilio ya kivinjari.", micNoSpeech: "Sikusikia kitu. Gusa kipaza sauti ujaribu tena.",
        micNet: "Hakuna mtandao kwa utambuzi wa sauti.", micErr: "Hitilafu ya kipaza sauti: {e}",
        micIdle: "Kipaza sauti kimesimama (hakuna sauti). Gusa kuanza tena.", mic: "🎤",
        rBoxes: "{p}: masanduku mangapi?", rPieces: "{p}: vipande vingapi kwa sanduku? (sema « pareil » kuweka {v})",
        rBoxPrice: "{p}: bei ya sanduku moja? (sema « pareil » kuweka {v})", rSell: "{p}: bei ya kuuza kipande kimoja? (sema « pareil » kuweka {v})",
        rDate: "{p}: tarehe ya kuisha muda? Mfano: vingt janvier deux mille vingt-sept (au sema « aucune »).", rBad: "Sikuelewa « {t} ».",
        rDone: "{p}: imejazwa. Kagua, kisha thibitisha kujaza." }
};
function X(k, v) {
  var t = (typeof L !== "undefined" && TX[L] && TX[L][k]) || TX.fr[k] || k;
  if (v) { Object.keys(v).forEach(function (a) { t = t.replace("{" + a + "}", v[a]); }); }
  return t;
}
function esc(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, ""); }
function norm(s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim(); }
function dleft(d) { if (!d) { return null; } var t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((new Date(d + "T00:00:00") - t) / 86400000); }
function fmtDate(d) { return d ? String(d).split("-").reverse().join("/") : "—"; }
function num(v) { var t = String(v == null ? "" : v).trim().replace(",", "."); if (t === "") { return null; } var n = Number(t); return isFinite(n) ? n : NaN; }
function money(n) { n = Math.round(Number(n) * 100) / 100; return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " FC"; }

var T = { mode: "rech", q: "", n: 10, prods: [], rows: {}, news: [], bad: {}, msg: "", good: false, force: false, busy: false };
var NEWID = 0;

/* ----- données ----- */
async function fetchProds() {
  var a = await db.from("products").select("*").eq("shop_id", shopId);
  T.prods = a.data || [];
}
function groups() {
  var m = {}, ks = [];
  T.prods.forEach(function (l) {
    var k = norm(l.name);
    if (!m[k]) { m[k] = { key: k, name: l.name, lots: [], qty: 0, price: 0, last: "", kind: "", latest: null }; ks.push(k); }
    var g = m[k]; g.lots.push(l); g.qty += l.quantity;
    if (l.kind && !g.kind) { g.kind = l.kind; }
    if (String(l.created_at) > g.last) { g.last = String(l.created_at); g.price = Number(l.sell_price); g.latest = l; }
  });
  ks.sort();
  return ks.map(function (k) {
    var g = m[k];
    g.lots.sort(function (a, b) { return (a.expiry_date || "9999") < (b.expiry_date || "9999") ? -1 : 1; });
    return g;
  });
}
function eligible(g) { return g.lots.filter(function (l) { var d = dleft(l.expiry_date); return l.quantity > 0 && (d === null || d >= 0); }); }
function sellable(g) { return eligible(g).reduce(function (a, l) { return a + l.quantity; }, 0); }
function sugg(g) {
  var l = g.latest || g.lots[0], pc = (l && l.pieces_per_box) || 1;
  return { pc: pc, bp: l ? Math.round(Number(l.buy_price) * pc * 100) / 100 : "", sp: g.price || "", kind: g.kind || "" };
}
function findG(key) { return groups().filter(function (x) { return x.key === key; })[0]; }
function list() {
  var gs = groups();
  if (T.mode === "vente") { gs = gs.filter(function (g) { return sellable(g) > 0; }); }
  var q = norm(T.q);
  if (!q) { return gs; }
  var r = gs.filter(function (g) { return g.key.indexOf(q) >= 0; });
  r.sort(function (a, b) {
    function rk(g) { return g.key.indexOf(q) === 0 ? 0 : (g.key.indexOf(" " + q) >= 0 ? 1 : 2); }
    return rk(a) - rk(b) || (a.key < b.key ? -1 : 1);
  });
  return r;
}
function R(key) { if (!T.rows[key]) { T.rows[key] = { bx: "", pc: "", bp: "", sp: "", kind: "", dd: "", mm: "", yy: "", amt: "", price: "", pcs: "", ok: false }; } return T.rows[key]; }

/* ----- validation ----- */
function dateOf(r) {
  if (!r.dd && !r.mm && !r.yy) { return { v: null }; }
  var d = parseInt(r.dd, 10), m = parseInt(r.mm, 10), y = parseInt(r.yy, 10);
  if (!(d >= 1 && d <= 31 && m >= 1 && m <= 12 && String(r.yy).length === 4)) { return { err: X("eDate") }; }
  var t = new Date(y, m - 1, d);
  if (t.getFullYear() !== y || t.getMonth() !== m - 1 || t.getDate() !== d) { return { err: X("eDate") }; }
  return { v: y + "-" + (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d };
}
function checkRech(name, r, s) {
  if (!String(name).trim()) { return { err: X("eName") }; }
  var bx = parseInt(r.bx, 10), pc = parseInt(r.pc !== "" ? r.pc : s.pc, 10);
  var bp = num(r.bp !== "" ? r.bp : s.bp), sp = num(r.sp !== "" ? r.sp : s.sp);
  if (!(bx >= 1)) { return { err: X("eBx") }; }
  if (!(pc >= 1)) { return { err: X("ePc") }; }
  if (bp === null || isNaN(bp) || bp < 0) { return { err: X("eBp") }; }
  if (sp === null || isNaN(sp) || sp < 0) { return { err: X("eSp") }; }
  var d = dateOf(r); if (d.err) { return { err: d.err }; }
  return { d: { name: String(name).trim(), bx: bx, pc: pc, bp: bp, sp: sp, kind: r.kind || s.kind || null, date: d.v } };
}
/* Vente : erreurs bloquantes (hard) et alertes qu'on peut confirmer quand même (soft). */
function sellCalc(g, r) {
  var amt = num(r.amt), p = num(r.price !== "" ? r.price : g.price);
  if (amt === null) { return { empty: true, soft: [] }; }
  if (isNaN(amt) || amt <= 0) { return { err: X("eAmt"), soft: [] }; }
  if (!(p > 0)) { return { err: X("eSp"), soft: [] }; }
  var n, typed = r.pcs !== "" ? parseInt(r.pcs, 10) : null, soft = [];
  if (typed !== null) {
    if (!(typed >= 1)) { return { err: X("ePcsN"), soft: [] }; }
    n = typed;
  } else {
    var q = amt / p, rn = Math.round(q);
    if (Math.abs(q - rn) > 0.0001 || rn < 1) {
      var sh = String(Math.round(q * 100) / 100).replace(".", ",");
      return { err: X("ePcs", { n: sh }), shown: sh + " ?", soft: [] };
    }
    n = rn;
  }
  var s = sellable(g);
  if (n > s) { return { err: X("eStock", { s: s }), shown: n, soft: [] }; }
  var cost = 0, left = n;
  eligible(g).forEach(function (l) { var t = Math.min(left, l.quantity); cost += Number(l.buy_price) * t; left -= t; });
  var drop = 0, loss = 0;
  if (typed !== null && Math.abs(n * p - amt) > 0.0001) { soft.push(X("fDiff", { d: money(Math.abs(n * p - amt)) })); }
  if (g.price - amt / n > 0.0001) { drop = Math.round((g.price * n - amt) * 100) / 100; soft.push(X("fDrop", { d: money(drop) })); }
  if (amt < cost - 0.0001) { loss = Math.round((cost - amt) * 100) / 100; soft.push(X("fLoss", { d: money(loss) })); }
  return { n: n, p: p, amt: amt, cost: cost, shown: n, soft: soft, drop: drop, loss: loss };
}

/* ----- affichage ----- */
function css() {
  if ($x("tbCss")) { return; }
  document.head.insertAdjacentHTML("beforeend", '<style id="tbCss">' +
    "#tbRoot .tbm{display:flex;gap:8px;margin:8px 0}#tbRoot .tbm button{flex:1;padding:10px;border-radius:10px}#tbRoot .tbm button.on{font-weight:700;border:2px solid currentColor}" +
    "#tbRoot .tbw{overflow-x:auto;margin-top:10px}#tbRoot table{border-collapse:collapse;font-size:13px;min-width:700px;width:100%}" +
    "#tbRoot th,#tbRoot td{border:1px solid var(--border);padding:3px 4px;text-align:left;white-space:nowrap}#tbRoot th{background:rgba(31,94,255,.14);font-size:12px}" +
    "#tbRoot .f1{position:sticky;left:0;background:var(--field);min-width:26px;z-index:1}#tbRoot .f2{position:sticky;left:26px;background:var(--field);min-width:96px;font-weight:700;z-index:1}" +
    "#tbRoot input,#tbRoot select{padding:6px;margin:0;font-size:13px;width:64px;min-height:0;box-sizing:border-box}#tbRoot input.nm{width:110px}#tbRoot input.dt{width:36px;text-align:center}#tbRoot input.yy{width:52px}" +
    "#tbRoot input[type=checkbox]{width:22px;height:22px;padding:0;vertical-align:middle}" +
    "#tbRoot .kd{display:inline-flex;gap:10px}#tbRoot .kb{display:inline-flex;align-items:center;gap:3px;font-size:12px}#tbRoot .kb.sg{color:var(--muted);opacity:.55}" +
    "#tbRoot .sbar{position:relative;margin:8px 0 4px;max-width:330px}#tbRoot .sbar .ic{position:absolute;left:11px;top:50%;transform:translateY(-50%);font-size:15px;pointer-events:none}#tbRoot input#tbQ{width:100%;box-sizing:border-box;padding:9px 10px 9px 34px;font-size:15px;min-height:40px;border:1.5px solid var(--accent,#1f5eff);border-radius:10px}#tbRoot button.mic{padding:6px 10px;font-size:18px;min-height:0;width:auto}#tbRoot input.nm{border:2px solid var(--ok,#2ecc71);background:rgba(40,200,100,.16);width:150px}#tbRoot tr.sel .f2{color:var(--ok,#2ecc71);background:rgba(40,200,100,.2)}#tbRoot tr.bad .f2{color:var(--error)}#tbRoot tr.warn .f2{color:var(--warn)}#tbRoot td.er{color:var(--error);font-weight:700}" +
    "#tbRoot .tmsg{color:var(--error);margin:10px 0;font-size:14px}#tbRoot .tmsg.good{color:var(--ok)}" +
    "</style>");
}
function kindBoxes(r, s) {
  var h = '<span class="kd">';
  [["food", "food"], ["cosmetic", "cosmetic"], ["other", "other"]].forEach(function (o) {
    var on = r.kind === o[0], sg = !r.kind && s.kind === o[0];
    h += '<label class="kb' + (sg ? " sg" : "") + '"><input type="checkbox" data-tf="kind" data-kv="' + o[0] + '"' + ((on || sg) ? " checked" : "") + ">" + X(o[1]) + "</label>";
  });
  return h + "</span>";
}
function inp(f, v, ph, cls, extra) {
  var im = (extra && extra.indexOf("inputmode") >= 0) ? "" : 'inputmode="decimal" ';
  return '<input data-tf="' + f + '" value="' + esc(v) + '" placeholder="' + esc(ph) + '" ' + im + (cls ? 'class="' + cls + '" ' : "") + (extra || "") + ">";
}
function rowRech(key, name, r, s, i, isNew) {
  var bad = (T.bad[key] ? "bad" : "") + (T.mKey === key ? " sel" : "");
  return '<tr class="' + bad + '" data-key="' + esc(key) + '"><td class="f1">' + i + '</td><td class="f2">' +
    (isNew ? '<input class="nm" data-tf="name" value="' + esc(r.name || "") + '" placeholder="' + esc(X("name")) + '">' : esc(name)) + "</td>" +
    "<td>" + inp("bx", r.bx, X("bx"), "", 'inputmode="numeric"') + "</td><td>" + inp("pc", r.pc, s.pc, "", 'inputmode="numeric"') + "</td><td>" + inp("bp", r.bp, s.bp) + "</td><td>" + inp("sp", r.sp, s.sp) + "</td>" +
    '<td data-kcell="1">' + kindBoxes(r, s) + "</td><td>" + inp("dd", r.dd, X("jj"), "dt", 'maxlength="2" inputmode="numeric"') + inp("mm", r.mm, X("mm"), "dt", 'maxlength="2" inputmode="numeric"') + inp("yy", r.yy, X("aa"), "yy", 'maxlength="4" inputmode="numeric"') + "</td>" +
    '<td><button type="button" class="mic" data-tb="mic" aria-label="micro">' + (T.mKey === key ? "⏹" : "🎤") + '</button></td>' +
    '<td><input type="checkbox" data-tf="ok"' + (r.ok ? " checked" : "") + "></td></tr>";
}
function rowClass(c) { return c.err ? "bad" : (c.soft && c.soft.length ? "warn" : ""); }
function rowVente(g, r, i) {
  var c = sellCalc(g, r), e = eligible(g)[0];
  return '<tr class="' + (rowClass(c) + (T.vKey === g.key ? " sel" : "")).trim() + '" data-key="' + esc(g.key) + '"><td class="f1">' + i + '</td><td class="f2">' + esc(g.name) + "</td>" +
    "<td>" + inp("amt", r.amt, X("amt")) + "</td><td>" + inp("price", r.price, g.price) + "</td><td>" + inp("pcs", r.pcs, c.empty ? "" : (c.shown != null ? c.shown : ""), "", 'inputmode="numeric"') + "</td>" +
    "<td>" + fmtDate(e && e.expiry_date) + '</td><td><input type="checkbox" data-tf="ok"' + (r.ok ? " checked" : "") + "></td></tr>";
}
function head() {
  if (T.mode === "rech") { return '<tr><th class="f1">' + X("n") + '</th><th class="f2">' + X("prod") + "</th><th>" + X("bx") + "</th><th>" + X("pc") + "</th><th>" + X("bp") + "</th><th>" + X("sp") + "</th><th>" + X("kind") + "</th><th>" + X("date") + "</th><th>" + X("mic") + "</th><th>" + X("ok") + "</th></tr>"; }
  return '<tr><th class="f1">' + X("n") + '</th><th class="f2">' + X("prod") + "</th><th>" + X("amt") + "</th><th>" + X("sp") + "</th><th>" + X("pcs") + "</th><th>" + X("first") + "</th><th>" + X("ok") + "</th></tr>";
}
function paint() {
  var root = $x("tbRoot"); if (!root) { return; }
  var all = list(), shown = all.slice(0, T.n), h = "", i = 0;
  if (T.mode === "rech") {
    T.news.forEach(function (nw) { i++; h += rowRech(nw.id, "", nw, { pc: "", bp: "", sp: "", kind: "" }, i, true); });
  }
  shown.forEach(function (g) {
    i++;
    if (T.mode === "rech") { h += rowRech(g.key, g.name, R(g.key), sugg(g), i, false); } else { h += rowVente(g, R(g.key), i); }
  });
  $x("tbBody").innerHTML = h || '<tr><td colspan="9">' + X("none") + "</td></tr>";
  $x("tbMore").innerHTML = all.length > T.n ? '<button type="button" data-tb="more" style="width:100%;margin-top:8px">▼ ' + X("more", { n: all.length - T.n }) + "</button>" : "";
  $x("tbNew").style.display = T.mode === "rech" ? "" : "none";
  var cb = $x("tbConf");
  cb.textContent = T.mode === "rech" ? X("confR") : (T.force ? X("confForce") : X("confV"));
  cb.className = "main" + (T.force ? " danger" : "");
  var m = $x("tbMsg"); m.textContent = T.msg; m.className = "tmsg" + (T.good ? " good" : "");
}
function voiceBox() {
  if (!SR) { return '<p class="hint">' + X("micNone") + "</p>"; }
  return '<div style="margin:6px 0"><button type="button" id="tbVoice" class="main" data-tb="voice">' + X("vBtn") + '</button><p class="hint" id="tbVmsg"></p></div>';
}
async function build(mode, anchor) {
  css();
  if (T.mode !== mode) { T.mode = mode; T.n = 10; T.q = ""; T.msg = ""; T.bad = {}; T.force = false; }
  var html = '<div id="tbRoot">' + (mode === "rech" ? "<h3>" + X("title") + "</h3>" : "") +
    (mode === "vente" ? voiceBox() : '<p class="hint" id="tbVmsg"></p>') + '<div class="sbar"><span class="ic">🔍</span><input id="tbQ" type="search" placeholder="' + esc(X("search")) + '" autocomplete="off" value="' + esc(T.q) + '"></div><div class="tbw"><table><thead id="tbHead"></thead><tbody id="tbBody"><tr><td>' + X("wait") + "</td></tr></tbody></table></div><div id=\"tbMore\"></div>" +
    '<button type="button" id="tbNew" data-tb="new" style="width:100%;margin-top:10px">' + X("newp") + '</button><p id="tbMsg" class="tmsg"></p><button type="button" id="tbConf" class="main" data-tb="confirm"></button></div>';
  if (anchor) { anchor.insertAdjacentHTML("beforebegin", html); } else { sv.insertAdjacentHTML("afterbegin", html); }
  $x("tbHead").innerHTML = head();
  await fetchProds();
  $x("tbHead").innerHTML = head(); paint();
}
/* Onglet Produits : recharge. Onglet Ventes : vente. Chacun garde sa propre page. */
function hook() {
  if (sv.querySelector("#tbRoot")) { return; }
  var add = sv.querySelector('[data-s="addlot"]'), sell = sv.querySelector('[data-s="sell"]');
  if (add) {
    var kids = Array.prototype.slice.call(sv.children), idx = kids.indexOf(add);
    for (var i = 0; i <= idx && i < kids.length; i++) { kids[i].style.display = "none"; }
    build("rech", null);
  } else if (sell) {
    var hide = [], lt = sv.querySelector('[data-s="vLetter"]');
    if (lt && lt.parentElement !== sv) { hide.push(lt.parentElement); }
    ["vType", "vRech", "vProd", "vQte", "vPrix"].forEach(function (id) {
      var e = $x(id); if (!e) { return; }
      hide.push(e); var p = e.previousElementSibling; if (p && p.tagName === "LABEL") { hide.push(p); }
    });
    if ($x("vTotal")) { hide.push($x("vTotal")); }
    var vr = sv.querySelector(".vrow"); if (vr) { hide.push(vr); }
    if ($x("vVoiceMsg")) { hide.push($x("vVoiceMsg")); }
    hide.push(sell);
    hide.forEach(function (e) { e.style.display = "none"; });
    hide.sort(function (a, b) { return (a.compareDocumentPosition(b) & 4) ? -1 : 1; });
    build("vente", hide[0]);
  }
}
new MutationObserver(hook).observe(sv, { childList: true });
hook();

/* ----- actions ----- */
function rowOf(tr) {
  var key = tr.dataset.key, nw = T.news.filter(function (x) { return x.id === key; })[0];
  return { r: nw || R(key), nw: nw, key: key };
}
function resetForce() { if (T.force) { T.force = false; T.msg = ""; var cb = $x("tbConf"); if (cb) { cb.className = "main"; cb.textContent = X("confV"); } var m = $x("tbMsg"); if (m) { m.textContent = ""; } } }
function refreshSell(tr) {
  var o = rowOf(tr), g = findG(o.key); if (!g) { return; }
  var c = sellCalc(g, o.r), pi = tr.querySelector('[data-tf="pcs"]');
  tr.className = rowClass(c);
  pi.placeholder = c.empty ? "" : (c.shown != null ? c.shown : "");
}
function refreshKind(tr) {
  var o = rowOf(tr), g = o.nw ? null : findG(o.key), s = g ? sugg(g) : { kind: "" };
  tr.querySelector("[data-kcell]").innerHTML = kindBoxes(o.r, s);
}
document.addEventListener("input", function (e) {
  var t = e.target, root = $x("tbRoot");
  if (!root || !root.contains(t)) { return; }
  if (t.id === "tbQ") { T.q = t.value; T.n = 10; resetForce(); paint(); return; }
  var tr = t.closest("tr"); if (!tr || !t.dataset.tf || t.type === "checkbox") { return; }
  resetForce();
  var f = t.dataset.tf, o = rowOf(tr); o.r[f] = t.value;
  if ((f === "dd" || f === "mm") && t.value.length >= 2) { var nx = t.nextElementSibling; if (nx) { nx.focus(); } }
  if (T.mode === "vente") { refreshSell(tr); }
});
document.addEventListener("change", function (e) {
  var t = e.target, root = $x("tbRoot");
  if (!root || !root.contains(t) || !t.dataset.tf) { return; }
  var tr = t.closest("tr"), o = rowOf(tr);
  resetForce();
  if (t.dataset.tf === "ok") { o.r.ok = t.checked; }
  else if (t.dataset.tf === "kind") { o.r.kind = t.checked ? t.dataset.kv : ""; refreshKind(tr); }
});
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-tb]");
  if (!b || !$x("tbRoot") || !$x("tbRoot").contains(b)) { return; }
  var a = b.dataset.tb;
  if (a === "more") { T.n += 10; paint(); }
  else if (a === "new") { T.news.unshift({ id: "n" + (++NEWID), name: "", bx: "", pc: "", bp: "", sp: "", kind: "", dd: "", mm: "", yy: "", ok: false }); paint();
    var ni = document.querySelector("#tbBody input.nm"); if (ni) { ni.focus(); if (ni.scrollIntoView) { ni.scrollIntoView({ block: "center" }); } } }
  else if (a === "voice") { vStart(); }
  else if (a === "mic") { var trm = b.closest("tr"); if (trm) { rStart(trm.dataset.key); } }
  else if (a === "confirm") { if (T.mode === "rech") { confirmRech(); } else { confirmVente(); } }
});


/* ----- vente vocale : UN seul bouton, qui pilote le tableau ----- */
var V = { on: false, rec: null, tries: 0, key: null };
var NUMW = { zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
function wordsToNumber(t) {
  var toks = t.replace(/-/g, " ").split(" ").filter(function (x) { return x && x !== "et"; });
  if (!toks.length) { return null; }
  var total = 0, grp = 0, last = "", i, w;
  for (i = 0; i < toks.length; i++) {
    w = toks[i];
    if (/^\d+$/.test(w)) { grp += Number(w); }
    else if (w === "vingt" || w === "vingts") { grp = last === "quatre" ? grp - 4 + 80 : grp + 20; }
    else if (w === "cent" || w === "cents") { grp = (grp || 1) * 100; }
    else if (w === "mille") { total += (grp || 1) * 1000; grp = 0; }
    else if (w === "million" || w === "millions") { total += (grp || 1) * 1000000; grp = 0; }
    else if (NUMW.hasOwnProperty(w)) { grp += NUMW[w]; }
    else { return null; }
    last = w;
  }
  total += grp;
  return total > 0 ? total : null;
}
function parsePrice(s) {
  var t = String(s).replace(/[\s\u00a0\u202f]/g, "");
  if (/^\d{1,3}([.,]\d{3})+$/.test(t)) { t = t.replace(/[.,]/g, ""); }
  if (!/^\d+$/.test(t)) { return null; }
  var n = Number(t);
  return n > 0 ? n : null;
}
function parseSpokenPrice(s) {
  var t = norm(s).replace(/francs? congolais|francs?|\bfc\b|\bcdf\b/g, " ").replace(/\s+/g, " ").trim();
  var m = t.match(/^(\d+) cents?$/);
  if (m && Number(m[1]) > 0) { return Number(m[1]) * 100; }
  var n = parsePrice(t);
  return n !== null ? n : wordsToNumber(t);
}
var LETTERS = { a: "a", ah: "a", b: "b", be: "b", bee: "b", bi: "b", c: "c", ce: "c", se: "c", d: "d", de: "d", e: "e", eu: "e", euh: "e", f: "f", ef: "f", effe: "f",
  g: "g", ge: "g", je: "g", h: "h", ache: "h", hache: "h", i: "i", j: "j", ji: "j", gi: "j", k: "k", ka: "k", l: "l", el: "l", elle: "l", m: "m", em: "m", emme: "m",
  n: "n", en: "n", enne: "n", o: "o", oh: "o", p: "p", pe: "p", q: "q", ku: "q", cu: "q", r: "r", er: "r", erre: "r", s: "s", es: "s", esse: "s",
  t: "t", te: "t", u: "u", ha: "a", hi: "i", hu: "u", eau: "o", aux: "o", ou: "u", v: "v", ve: "v", w: "w", "double ve": "w", "double v": "w", x: "x", ix: "x", y: "y", "i grec": "y", z: "z", zed: "z", zede: "z" };
function spokenLetter(txts) {
  for (var i = 0; i < txts.length; i++) {
    var t = norm(txts[i]).replace(/[^a-z ]/g, " ").replace(/\b(la lettre|lettre|commence par|qui commence par|avec|par)\b/g, " ").replace(/\s+/g, " ").trim();
    if (LETTERS.hasOwnProperty(t)) { return LETTERS[t]; }
  }
  return null;
}
function lev(a, b) {
  var m = a.length, n = b.length, i, j, prev = [], cur;
  for (j = 0; j <= n; j++) { prev[j] = j; }
  for (i = 1; i <= m; i++) {
    cur = [i];
    for (j = 1; j <= n; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); }
    prev = cur;
  }
  return prev[n];
}
function matchName(txt, gs) {
  var k = norm(txt);
  if (!k) { return { one: null }; }
  var exact = gs.filter(function (x) { return norm(x.name) === k; });
  var part = gs.filter(function (x) { return norm(x.name).indexOf(k) >= 0; });
  var cont = gs.filter(function (x) { return norm(x.name) && k.indexOf(norm(x.name)) >= 0; });
  return { one: exact.length === 1 ? exact[0] : part.length === 1 ? part[0] : (!part.length && cont.length === 1) ? cont[0] : null };
}
function fuzzyName(cands, gs) {
  var best = null, bestD = 99, tie = false;
  cands.forEach(function (c) {
    var k = norm(c);
    gs.forEach(function (g) {
      var nm = norm(g.name), d = lev(k, nm), lim = Math.max(1, Math.floor(nm.length * 0.3));
      if (d > lim) { return; }
      if (d < bestD) { best = g; bestD = d; tie = false; }
      else if (d === bestD && best && best.key !== g.key) { tie = true; }
    });
  });
  return tie ? null : best;
}
function vSay(t, bad) { var m = $x("tbVmsg"); if (m) { m.textContent = t || ""; m.style.color = bad ? "var(--error)" : ""; } }
function vBtn(on) { var b = $x("tbVoice"); if (b) { b.textContent = on ? X("vListen") : X("vBtn"); b.classList.toggle("on", !!on); } }
function vStop() { V.on = false; if (V.rec) { try { V.rec.abort(); } catch (e0) { /* déjà arrêté */ } V.rec = null; } vBtn(false); }
function vErr(er) {
  return er === "not-allowed" || er === "service-not-allowed" ? X("micDenied") : er === "no-speech" ? X("micNoSpeech") : er === "network" ? X("micNet") : X("micErr", { e: er });
}
function hear(cb) {
  var r = new SR(), done = false;
  function fin(err, alts) { if (done) { return; } done = true; cb(err, alts); }
  r.lang = "fr-FR"; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
  r.onresult = function (ev) { var alts = []; for (var i = 0; i < ev.results[0].length; i++) { alts.push(ev.results[0][i].transcript); } fin(null, alts); };
  r.onerror = function (ev) { fin(ev.error || "error"); };
  r.onend = function () { fin("no-speech"); };
  try { r.start(); } catch (e1) { fin(String(e1.name || e1)); }
  return r;
}
function vStart() {
  if (!SR) { return vSay(X("micNone"), true); }
  if (V.on) { return vStop(); }
  V.on = true; V.tries = 0; V.idle = 0; V.key = null; rStop(); T.vKey = null; T.force = false; vBtn(true); paint();
  var go = function () { vAsk("name"); }, md = navigator.mediaDevices;
  if (md && md.getUserMedia) {
    md.getUserMedia({ audio: true }).then(function (st) { st.getTracks().forEach(function (t) { t.stop(); }); go(); })
      .catch(function () { vStop(); vSay(X("micDenied"), true); });
  } else { go(); }
}
/* Écoute qui ne se coupe pas : si rien n'est entendu, elle repart toute seule. Elle s'arrête seulement quand on retouche le bouton. */
function hearKeep(S, cb) {
  S.rec = hear(function (err, alts) {
    S.rec = null;
    if (!S.on) { return; }
    if (err === "no-speech" || err === "aborted") {
      S.idle = (S.idle || 0) + 1;
      if (S.idle > 24) { return cb("idle"); }
      return hearKeep(S, cb);
    }
    S.idle = 0; cb(err, alts);
  });
}
function vAsk(step, pre) {
  if (!V.on) { return; }
  var g = V.key ? findG(V.key) : null;
  vSay(pre || (step === "name" ? X("vSayName") : X("vSayPrice", { p: g ? g.name : "" })));
  hearKeep(V, function (err, alts) {
    if (err) { vStop(); return vSay(err === "idle" ? X("micIdle") : vErr(err), true); }
    if (step === "name") { vName(alts); } else { vPrice(alts); }
  });
}
function vName(alts) {
  var gs = groups().filter(function (x) { return sellable(x) > 0; }), found = null, i;
  for (i = 0; i < alts.length && !found; i++) { found = matchName(alts[i], gs).one; }
  if (!found) { found = fuzzyName(alts, gs); }
  var l = spokenLetter(alts);
  if (found && !(l && norm(found.name).charAt(0) !== l)) {
    V.key = found.key; T.vKey = found.key; T.q = found.name; T.n = 10; $x("tbQ").value = T.q; paint();
    var row = document.querySelector('#tbBody tr[data-key="' + found.key + '"]'); if (row && row.scrollIntoView) { row.scrollIntoView({ block: "center" }); }
    return vAsk("price");
  }
  V.tries++;
  T.q = l || alts[0] || ""; T.n = 10; $x("tbQ").value = T.q; paint();
  var cnt = list().length;
  if (cnt === 0) { vStop(); return vSay(X("vNone", { t: alts[0] || "" }), true); }
  if (V.tries >= 4) { vStop(); return vSay(X("vMany", { n: cnt }), true); }
  vAsk("name", l ? X("vLetter", { l: l.toUpperCase(), n: cnt }) : X("vMany", { n: cnt }));
}
function vPrice(alts) {
  var n = null, i;
  for (i = 0; i < alts.length && n === null; i++) { n = parseSpokenPrice(alts[i]); }
  if (n === null) {
    V.tries++;
    if (V.tries >= 4) { vStop(); return vSay(X("vBadPrice", { t: alts[0] || "" }), true); }
    vSay(X("vBadPrice", { t: alts[0] || "" }), true);
    return vAsk("price");
  }
  var g = findG(V.key), r = R(V.key);
  r.amt = String(n); r.pcs = ""; r.ok = true; T.force = false; T.msg = "";
  vStop(); paint();
  var c = g ? sellCalc(g, r) : { err: "?" };
  if (c.err) { vSay(g.name + " : " + c.err, true); }
  else if (c.soft && c.soft.length) { vSay(g.name + " : " + c.soft.join(" • "), true); }
  else { vSay(X("vDone", { p: g.name, n: c.n, m: money(n) })); }
}

/* ----- micro par ligne (recharge) : boîtes, pièces, prix, date ----- */
var RS = { on: false, rec: null, idle: 0, key: null, i: 0, tries: 0 };
var RSTEPS = [{ f: "bx", q: "rBoxes", kind: "int" }, { f: "pc", q: "rPieces", kind: "int", opt: true }, { f: "bp", q: "rBoxPrice", kind: "price", opt: true },
  { f: "sp", q: "rSell", kind: "price", opt: true }, { f: "date", q: "rDate", kind: "date", opt: true }];
var MONTHS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
function pad2(n) { return ("0" + n).slice(-2); }
function isoDate(y, m, d) {
  if (y < 100) { y += 2000; }
  var dt = new Date(y, m - 1, d);
  if (!(m >= 1 && m <= 12) || dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) { return null; }
  return y + "-" + pad2(m) + "-" + pad2(d);
}
function lastDayIso(y, m) { if (y < 100) { y += 2000; } return isoDate(y, m, new Date(y, m, 0).getDate()); }
function numOf(t) { t = String(t || "").trim(); return /^\d+$/.test(t) ? Number(t) : (t ? wordsToNumber(t) : null); }
function parseSpokenDate(s) {
  var t = norm(s).replace(/\b1er\b|\bpremier\b/g, "1").replace(/\b(le|du|au|de|en)\b/g, " ").replace(/[.,]/g, " ").replace(/\s+/g, " ").trim();
  var m = t.match(/^(\d{1,2}) ?[\/\- ] ?(\d{1,2}) ?[\/\- ] ?(\d{4}|\d{2})$/);
  if (m) { return isoDate(Number(m[3]), Number(m[2]), Number(m[1])); }
  m = t.match(/^(\d{1,2}) ?[\/\- ] ?(\d{4})$/);
  if (m) { return lastDayIso(Number(m[2]), Number(m[1])); }
  m = t.match(new RegExp("\\b(" + MONTHS.join("|") + ")\\b"));
  if (!m) { return null; }
  var mo = MONTHS.indexOf(m[1]) + 1, at = t.indexOf(m[1]);
  var day = numOf(t.slice(0, at)), yr = numOf(t.slice(at + m[1].length));
  if (t.slice(0, at).trim() && day === null) { return null; }
  if (t.slice(at + m[1].length).trim() && yr === null) { return null; }
  if (yr !== null) { return day === null ? lastDayIso(yr, mo) : isoDate(yr, mo, day); }
  if (day === null) { return null; }
  var now = new Date(), y = now.getFullYear(), iso = isoDate(y, mo, day);
  if (iso && new Date(iso) < new Date(now.getFullYear(), now.getMonth(), now.getDate())) { iso = isoDate(y + 1, mo, day); }
  return iso;
}
function spokenInt(s) {
  var t = norm(s).replace(/\b(boites?|pieces?|cartons?|paquets?|unites?|fois|de|par)\b/g, " ").replace(/\s+/g, " ").trim();
  var n = parsePrice(t);
  return n !== null ? n : wordsToNumber(t);
}
function rowObj(key) { var nw = T.news.filter(function (x) { return x.id === key; })[0]; return nw || R(key); }
function rowName(key) { var nw = T.news.filter(function (x) { return x.id === key; })[0]; if (nw) { return nw.name || X("name"); } var g = findG(key); return g ? g.name : ""; }
function rowSugg(key) { var g = findG(key); return g ? sugg(g) : { pc: "", bp: "", sp: "", kind: "" }; }
function rStop() { RS.on = false; if (RS.rec) { try { RS.rec.abort(); } catch (e0) { /* déjà arrêté */ } RS.rec = null; } if (T.mKey) { T.mKey = null; paint(); } }
function rStart(key) {
  if (!SR) { return vSay(X("micNone"), true); }
  if (RS.on) { var same = RS.key === key; rStop(); vSay(""); if (same) { return; } }
  vStop();
  RS.on = true; RS.key = key; RS.i = 0; RS.tries = 0; RS.idle = 0; T.mKey = key; paint();
  var md = navigator.mediaDevices, go = function () { rAsk(); };
  if (md && md.getUserMedia) {
    md.getUserMedia({ audio: true }).then(function (st) { st.getTracks().forEach(function (t) { t.stop(); }); go(); })
      .catch(function () { rStop(); vSay(X("micDenied"), true); });
  } else { go(); }
}
function rAsk(pre) {
  if (!RS.on) { return; }
  var st = RSTEPS[RS.i];
  if (!st) { return rFinish(); }
  var sg = rowSugg(RS.key), v = st.f === "pc" ? sg.pc : st.f === "bp" ? sg.bp : st.f === "sp" ? sg.sp : "";
  vSay((pre ? pre + " " : "") + X(st.q, { p: rowName(RS.key), v: v === "" ? "—" : v }));
  hearKeep(RS, function (err, alts) {
    if (err) { var e = err; rStop(); return vSay(e === "idle" ? X("micIdle") : vErr(e), true); }
    rHeard(st, alts);
  });
}
function rHeard(st, alts) {
  var r = rowObj(RS.key), skip = false, val = null, i;
  if (st.opt) { for (i = 0; i < alts.length; i++) { if (/^(pareil|pareille|meme|idem|suivant|passe|passer|ok|aucune?|pas de date|rien)$/.test(norm(alts[i]).replace(/[.!]/g, ""))) { skip = true; break; } } }
  if (!skip) {
    for (i = 0; i < alts.length && val === null; i++) {
      val = st.kind === "int" ? spokenInt(alts[i]) : st.kind === "price" ? parseSpokenPrice(alts[i]) : parseSpokenDate(alts[i]);
    }
    if (val === null) {
      RS.tries++;
      if (RS.tries >= 3) { var t3 = alts[0] || ""; rStop(); return vSay(X("rBad", { t: t3 }), true); }
      return rAsk(X("rBad", { t: alts[0] || "" }));
    }
    if (st.kind === "date") { var p = String(val).split("-"); r.yy = p[0]; r.mm = p[1]; r.dd = p[2]; }
    else { r[st.f] = String(val); }
  }
  RS.tries = 0; RS.i++; paint(); rAsk();
}
function rFinish() {
  var r = rowObj(RS.key), nm = rowName(RS.key);
  r.ok = true; RS.on = false; T.mKey = null; paint();
  vSay(X("rDone", { p: nm }));
}
function fail(lines) { T.good = false; T.msg = lines.join(" • "); paint(); }
async function finish(n, extra) {
  T.rows = {}; T.news = []; T.bad = {}; T.force = false; T.good = true; T.msg = X("done", { n: n }) + (extra || "");
  if (typeof afficher === "function") { await afficher(); } else { await fetchProds(); }
  if ($x("tbRoot")) { paint(); }
}
async function confirmRech() {
  if (T.busy) { return; }
  var g = groups(), todo = [], errs = [], loss = [];
  T.bad = {};
  var items = T.news.map(function (nw) { return { key: nw.id, name: nw.name, r: nw, s: { pc: "", bp: "", sp: "", kind: "" } }; })
    .concat(g.map(function (x) { return { key: x.key, name: x.name, r: R(x.key), s: sugg(x) }; }));
  var i = 0;
  items.forEach(function (it) {
    i++;
    if (!it.r.ok) { return; }
    var c = checkRech(it.name, it.r, it.s);
    if (c.err) { T.bad[it.key] = 1; errs.push(X("badLine", { n: i, name: it.name || "?", err: c.err })); }
    else { todo.push(c.d); if (c.d.sp < c.d.bp / c.d.pc) { loss.push(c.d.name); } }
  });
  if (errs.length) { return fail(errs); }
  if (!todo.length) { return fail([X("needOne")]); }
  if (loss.length && !confirm(X("confLoss", { names: loss.join(", ") }))) { return; }
  if (!confirm(X("sure", { n: todo.length }))) { return; }
  T.busy = true; var b = $x("tbConf"); b.disabled = true; var done = 0;
  try {
    for (var k = 0; k < todo.length; k++) {
      var d = todo[k]; await fetchProds();
      var kk = norm(d.name), same = T.prods.filter(function (l) { return norm(l.name) === kk; }), name = same.length ? same[0].name : d.name, unit = d.bp / d.pc, qty = d.bx * d.pc;
      var twin = same.filter(function (l) { return (l.expiry_date || null) === d.date && Math.abs(Number(l.buy_price) - unit) < 0.005 && (l.pieces_per_box || 1) === d.pc; })[0], r;
      if (twin) { var up = { quantity: twin.quantity + qty, sell_price: d.sp }; if (d.kind) { up.kind = d.kind; } r = await db.from("products").update(up).eq("id", twin.id); }
      else { r = await db.from("products").insert({ shop_id: shopId, name: name, quantity: qty, expiry_date: d.date, buy_price: unit, sell_price: d.sp, pieces_per_box: d.pc, kind: d.kind }); }
      if (r.error) { throw new Error(r.error.message); }
      done++;
    }
  } catch (err) { T.busy = false; b.disabled = false; await fetchProds(); return fail([X("err") + err.message + " (" + done + "/" + todo.length + ")"]); }
  T.busy = false; b.disabled = false;
  await finish(done);
}
async function confirmVente() {
  if (T.busy) { return; }
  var gs = groups().filter(function (x) { return sellable(x) > 0; }), todo = [], errs = [], flags = [], i = 0;
  gs.forEach(function (x) {
    var r = R(x.key); i++;
    if (!r.ok) { return; }
    var c = sellCalc(x, r);
    if (c.empty) { errs.push(X("badLine", { n: i, name: x.name, err: X("eAmt") })); }
    else if (c.err) { errs.push(X("badLine", { n: i, name: x.name, err: c.err })); }
    else {
      todo.push({ key: x.key, c: c });
      c.soft.forEach(function (f) { flags.push(X("badLine", { n: i, name: x.name, err: f })); });
    }
  });
  if (errs.length) { T.force = false; return fail(errs); }
  if (!todo.length) { T.force = false; return fail([X("needOne")]); }
  if (flags.length && !T.force) { T.force = true; T.good = false; T.msg = flags.join(" • ") + " — " + X("forceHelp"); paint(); return; }
  if (!confirm(X("sure", { n: todo.length }))) { return; }
  T.busy = true; var b = $x("tbConf"); b.disabled = true; var done = 0, drop = 0, loss = 0;
  try {
    for (var k = 0; k < todo.length; k++) {
      await fetchProds();
      var c2 = todo[k].c, g = findG(todo[k].key), lots = g ? eligible(g) : [], left = c2.n, amtLeft = c2.amt;
      var avail = lots.reduce(function (a, l) { return a + l.quantity; }, 0);
      if (avail < left) { throw new Error(X("eStock", { s: avail })); }
      for (var j = 0; j < lots.length && left > 0; j++) {
        var l = lots[j], n = Math.min(left, l.quantity), last = (left - n) === 0;
        var part = last ? amtLeft : Math.round(c2.amt * n / c2.n * 100) / 100;
        var r = await db.from("sales").insert({ shop_id: shopId, product_id: l.id, product_name: g.name, qty: n, amount: part, cost: Number(l.buy_price) * n });
        if (r.error) { throw new Error(r.error.message); }
        var u = await db.from("products").update({ quantity: l.quantity - n }).eq("id", l.id);
        if (u.error) { throw new Error(u.error.message); }
        left -= n; amtLeft = Math.round((amtLeft - part) * 100) / 100;
      }
      drop += c2.drop; loss += c2.loss; done++;
    }
  } catch (err) { T.busy = false; b.disabled = false; T.force = false; await fetchProds(); return fail([X("err") + err.message + " (" + done + "/" + todo.length + ")"]); }
  T.busy = false; b.disabled = false;
  var extra = (drop > 0 ? X("doneDrop", { d: money(drop) }) : "") + (loss > 0 ? X("doneLoss", { d: money(loss) }) : "");
  if (extra) { extra += X("doneStat"); }
  await finish(done, extra);
}
})();
enregistrée(s).", doneDrop: " Manque à gagner : {d}.", doneLoss: " Perte : {d}.", doneStat: " (le montant réellement encaissé est enregistré dans les statistiques)",
        confLoss: "Prix de vente sous le coût pour : {names}. Continuer ?", sure: "Enregistrer {n} ligne(s) ?", err: "Erreur : ", wait: "…", none: "Aucun produit.",
        jj: "JJ", mm: "MM", aa: "AAAA",
        vBtn: "🎤 Vente vocale", vListen: "🎤 J’écoute… (toucher pour arrêter)", vSayName: "Dis le nom du produit (ou une lettre).",
        vSayPrice: "{p} : dis maintenant le montant vendu.", vLetter: "Lettre {l} : {n} produit(s). Dis le nom complet.", vMany: "{n} produits correspondent. Dis le nom complet.",
        vNone: "Aucun produit ne correspond à « {t} ».", vBadPrice: "Montant non compris : « {t} ». Dis par exemple : mille cinq cents.",
        vDone: "{p} : {n} pièce(s) pour {m}. Vérifie, puis touche Confirmer.", micNone: "Le micro n’est pas disponible sur ce téléphone.",
        micDenied: "Accès au micro refusé. Autorise le micro dans les réglages du navigateur.", micNoSpeech: "Je n’ai rien entendu. Touche le micro et réessaie.",
        micNet: "Pas de connexion pour la reconnaissance vocale.", micErr: "Erreur du micro : {e}" },
  sw: { title: "Bidhaa", mRech: "Kujaza stoku", mVente: "Mauzo", search: "Andika herufi au jina", n: "Na.", prod: "Bidhaa", bx: "Masanduku", pc: "Vipande/sanduku",
        bp: "Bei ya sanduku", sp: "Bei ya kipande", kind: "Aina", date: "Tarehe ya kuisha muda", amt: "Kiasi kilichouzwa", pcs: "Vipande", first: "Uza kwanza", ok: "SAWA",
        food: "Chakula", cosmetic: "Vipodozi", other: "Nyingine", more: "Ona 10 zaidi ({n} zimebaki)", newp: "+ Bidhaa mpya", name: "✏ Andika jina hapa",
        confR: "Thibitisha kujaza stoku", confV: "Thibitisha mauzo", confForce: "Thibitisha hata hivyo", needOne: "Weka SAWA kwenye angalau mstari mmoja.",
        badLine: "Mstari {n} ({name}): {err}",
        eName: "jina halipo", eBx: "masanduku (1 au zaidi)", ePc: "vipande kwa sanduku", eBp: "bei ya sanduku", eSp: "bei ya kuuza", eDate: "tarehe si sahihi",
        eAmt: "kiasi hakipo", ePcs: "haijakaa sawa (vipande {n}): andika idadi ya vipande", ePcsN: "idadi ya vipande si sahihi",
        eStock: "stoku haitoshi ({s} vipo)",
        fDrop: "bei imepunguzwa (hasara ya mapato {d})", fLoss: "mauzo chini ya gharama (hasara {d})", fDiff: "kiasi tofauti na vipande × bei (tofauti {d})",
        forceHelp: "Kagua mistari hii. Kama una uhakika, gusa « Thibitisha hata hivyo ».",
        done: "Mistari {n} imehifadhiwa.", doneDrop: " Hasara ya mapato: {d}.", doneLoss: " Hasara: {d}.", doneStat: " (kiasi kilichopokelewa kimehifadhiwa kwenye takwimu)",
        confLoss: "Bei ya kuuza iko chini ya gharama kwa: {names}. Endelea?", sure: "Hifadhi mistari {n}?", err: "Hitilafu: ", wait: "…", none: "Hakuna bidhaa.",
        jj: "SS", mm: "MM", aa: "MMMM",
        vBtn: "🎤 Mauzo kwa sauti", vListen: "🎤 Nasikiliza… (gusa kusimamisha)", vSayName: "Sema jina la bidhaa (au herufi).",
        vSayPrice: "{p}: sema sasa kiasi kilichouzwa.", vLetter: "Herufi {l}: bidhaa {n}. Sema jina kamili.", vMany: "Bidhaa {n} zinafanana. Sema jina kamili.",
        vNone: "Hakuna bidhaa inayolingana na « {t} ».", vBadPrice: "Kiasi hakieleweki: « {t} ». Sema kwa mfano: mille cinq cents.",
        vDone: "{p}: vipande {n} kwa {m}. Kagua, kisha gusa Thibitisha.", micNone: "Kipaza sauti hakipatikani kwenye simu hii.",
        micDenied: "Ruhusa ya kipaza sauti imekataliwa. Ruhusu kwenye mipangilio ya kivinjari.", micNoSpeech: "Sikusikia kitu. Gusa kipaza sauti ujaribu tena.",
        micNet: "Hakuna mtandao kwa utambuzi wa sauti.", micErr: "Hitilafu ya kipaza sauti: {e}" }
};
function X(k, v) {
  var t = (typeof L !== "undefined" && TX[L] && TX[L][k]) || TX.fr[k] || k;
  if (v) { Object.keys(v).forEach(function (a) { t = t.replace("{" + a + "}", v[a]); }); }
  return t;
}
function esc(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, ""); }
function norm(s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim(); }
function dleft(d) { if (!d) { return null; } var t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((new Date(d + "T00:00:00") - t) / 86400000); }
function fmtDate(d) { return d ? String(d).split("-").reverse().join("/") : "—"; }
function num(v) { var t = String(v == null ? "" : v).trim().replace(",", "."); if (t === "") { return null; } var n = Number(t); return isFinite(n) ? n : NaN; }
function money(n) { n = Math.round(Number(n) * 100) / 100; return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " FC"; }

var T = { mode: "rech", q: "", n: 10, prods: [], rows: {}, news: [], bad: {}, msg: "", good: false, force: false, busy: false };
var NEWID = 0;

/* ----- données ----- */
async function fetchProds() {
  var a = await db.from("products").select("*").eq("shop_id", shopId);
  T.prods = a.data || [];
}
function groups() {
  var m = {}, ks = [];
  T.prods.forEach(function (l) {
    var k = norm(l.name);
    if (!m[k]) { m[k] = { key: k, name: l.name, lots: [], qty: 0, price: 0, last: "", kind: "", latest: null }; ks.push(k); }
    var g = m[k]; g.lots.push(l); g.qty += l.quantity;
    if (l.kind && !g.kind) { g.kind = l.kind; }
    if (String(l.created_at) > g.last) { g.last = String(l.created_at); g.price = Number(l.sell_price); g.latest = l; }
  });
  ks.sort();
  return ks.map(function (k) {
    var g = m[k];
    g.lots.sort(function (a, b) { return (a.expiry_date || "9999") < (b.expiry_date || "9999") ? -1 : 1; });
    return g;
  });
}
function eligible(g) { return g.lots.filter(function (l) { var d = dleft(l.expiry_date); return l.quantity > 0 && (d === null || d >= 0); }); }
function sellable(g) { return eligible(g).reduce(function (a, l) { return a + l.quantity; }, 0); }
function sugg(g) {
  var l = g.latest || g.lots[0], pc = (l && l.pieces_per_box) || 1;
  return { pc: pc, bp: l ? Math.round(Number(l.buy_price) * pc * 100) / 100 : "", sp: g.price || "", kind: g.kind || "" };
}
function findG(key) { return groups().filter(function (x) { return x.key === key; })[0]; }
function list() {
  var gs = groups();
  if (T.mode === "vente") { gs = gs.filter(function (g) { return sellable(g) > 0; }); }
  var q = norm(T.q);
  if (!q) { return gs; }
  var r = gs.filter(function (g) { return g.key.indexOf(q) >= 0; });
  r.sort(function (a, b) {
    function rk(g) { return g.key.indexOf(q) === 0 ? 0 : (g.key.indexOf(" " + q) >= 0 ? 1 : 2); }
    return rk(a) - rk(b) || (a.key < b.key ? -1 : 1);
  });
  return r;
}
function R(key) { if (!T.rows[key]) { T.rows[key] = { bx: "", pc: "", bp: "", sp: "", kind: "", dd: "", mm: "", yy: "", amt: "", price: "", pcs: "", ok: false }; } return T.rows[key]; }

/* ----- validation ----- */
function dateOf(r) {
  if (!r.dd && !r.mm && !r.yy) { return { v: null }; }
  var d = parseInt(r.dd, 10), m = parseInt(r.mm, 10), y = parseInt(r.yy, 10);
  if (!(d >= 1 && d <= 31 && m >= 1 && m <= 12 && String(r.yy).length === 4)) { return { err: X("eDate") }; }
  var t = new Date(y, m - 1, d);
  if (t.getFullYear() !== y || t.getMonth() !== m - 1 || t.getDate() !== d) { return { err: X("eDate") }; }
  return { v: y + "-" + (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d };
}
function checkRech(name, r, s) {
  if (!String(name).trim()) { return { err: X("eName") }; }
  var bx = parseInt(r.bx, 10), pc = parseInt(r.pc !== "" ? r.pc : s.pc, 10);
  var bp = num(r.bp !== "" ? r.bp : s.bp), sp = num(r.sp !== "" ? r.sp : s.sp);
  if (!(bx >= 1)) { return { err: X("eBx") }; }
  if (!(pc >= 1)) { return { err: X("ePc") }; }
  if (bp === null || isNaN(bp) || bp < 0) { return { err: X("eBp") }; }
  if (sp === null || isNaN(sp) || sp < 0) { return { err: X("eSp") }; }
  var d = dateOf(r); if (d.err) { return { err: d.err }; }
  return { d: { name: String(name).trim(), bx: bx, pc: pc, bp: bp, sp: sp, kind: r.kind || s.kind || null, date: d.v } };
}
/* Vente : erreurs bloquantes (hard) et alertes qu'on peut confirmer quand même (soft). */
function sellCalc(g, r) {
  var amt = num(r.amt), p = num(r.price !== "" ? r.price : g.price);
  if (amt === null) { return { empty: true, soft: [] }; }
  if (isNaN(amt) || amt <= 0) { return { err: X("eAmt"), soft: [] }; }
  if (!(p > 0)) { return { err: X("eSp"), soft: [] }; }
  var n, typed = r.pcs !== "" ? parseInt(r.pcs, 10) : null, soft = [];
  if (typed !== null) {
    if (!(typed >= 1)) { return { err: X("ePcsN"), soft: [] }; }
    n = typed;
  } else {
    var q = amt / p, rn = Math.round(q);
    if (Math.abs(q - rn) > 0.0001 || rn < 1) {
      var sh = String(Math.round(q * 100) / 100).replace(".", ",");
      return { err: X("ePcs", { n: sh }), shown: sh + " ?", soft: [] };
    }
    n = rn;
  }
  var s = sellable(g);
  if (n > s) { return { err: X("eStock", { s: s }), shown: n, soft: [] }; }
  var cost = 0, left = n;
  eligible(g).forEach(function (l) { var t = Math.min(left, l.quantity); cost += Number(l.buy_price) * t; left -= t; });
  var drop = 0, loss = 0;
  if (typed !== null && Math.abs(n * p - amt) > 0.0001) { soft.push(X("fDiff", { d: money(Math.abs(n * p - amt)) })); }
  if (g.price - amt / n > 0.0001) { drop = Math.round((g.price * n - amt) * 100) / 100; soft.push(X("fDrop", { d: money(drop) })); }
  if (amt < cost - 0.0001) { loss = Math.round((cost - amt) * 100) / 100; soft.push(X("fLoss", { d: money(loss) })); }
  return { n: n, p: p, amt: amt, cost: cost, shown: n, soft: soft, drop: drop, loss: loss };
}

/* ----- affichage ----- */
function css() {
  if ($x("tbCss")) { return; }
  document.head.insertAdjacentHTML("beforeend", '<style id="tbCss">' +
    "#tbRoot .tbm{display:flex;gap:8px;margin:8px 0}#tbRoot .tbm button{flex:1;padding:10px;border-radius:10px}#tbRoot .tbm button.on{font-weight:700;border:2px solid currentColor}" +
    "#tbRoot .tbw{overflow-x:auto;margin-top:10px}#tbRoot table{border-collapse:collapse;font-size:13px;min-width:700px;width:100%}" +
    "#tbRoot th,#tbRoot td{border:1px solid var(--border);padding:3px 4px;text-align:left;white-space:nowrap}#tbRoot th{background:rgba(31,94,255,.14);font-size:12px}" +
    "#tbRoot .f1{position:sticky;left:0;background:var(--field);min-width:26px;z-index:1}#tbRoot .f2{position:sticky;left:26px;background:var(--field);min-width:96px;font-weight:700;z-index:1}" +
    "#tbRoot input,#tbRoot select{padding:6px;margin:0;font-size:13px;width:64px;min-height:0;box-sizing:border-box}#tbRoot input.nm{width:110px}#tbRoot input.dt{width:36px;text-align:center}#tbRoot input.yy{width:52px}" +
    "#tbRoot input[type=checkbox]{width:22px;height:22px;padding:0;vertical-align:middle}" +
    "#tbRoot .kd{display:inline-flex;gap:10px}#tbRoot .kb{display:inline-flex;align-items:center;gap:3px;font-size:12px}#tbRoot .kb.sg{color:var(--muted);opacity:.55}" +
    "#tbRoot input.nm{border:2px solid var(--ok,#2ecc71);background:rgba(40,200,100,.16);width:150px}#tbRoot tr.sel .f2{color:var(--ok,#2ecc71);background:rgba(40,200,100,.2)}#tbRoot tr.bad .f2{color:var(--error)}#tbRoot tr.warn .f2{color:var(--warn)}#tbRoot td.er{color:var(--error);font-weight:700}" +
    "#tbRoot .tmsg{color:var(--error);margin:10px 0;font-size:14px}#tbRoot .tmsg.good{color:var(--ok)}" +
    "</style>");
}
function kindBoxes(r, s) {
  var h = '<span class="kd">';
  [["food", "food"], ["cosmetic", "cosmetic"], ["other", "other"]].forEach(function (o) {
    var on = r.kind === o[0], sg = !r.kind && s.kind === o[0];
    h += '<label class="kb' + (sg ? " sg" : "") + '"><input type="checkbox" data-tf="kind" data-kv="' + o[0] + '"' + ((on || sg) ? " checked" : "") + ">" + X(o[1]) + "</label>";
  });
  return h + "</span>";
}
function inp(f, v, ph, cls, extra) {
  var im = (extra && extra.indexOf("inputmode") >= 0) ? "" : 'inputmode="decimal" ';
  return '<input data-tf="' + f + '" value="' + esc(v) + '" placeholder="' + esc(ph) + '" ' + im + (cls ? 'class="' + cls + '" ' : "") + (extra || "") + ">";
}
function rowRech(key, name, r, s, i, isNew) {
  var bad = T.bad[key] ? "bad" : "";
  return '<tr class="' + bad + '" data-key="' + esc(key) + '"><td class="f1">' + i + '</td><td class="f2">' +
    (isNew ? '<input class="nm" data-tf="name" value="' + esc(r.name || "") + '" placeholder="' + esc(X("name")) + '">' : esc(name)) + "</td>" +
    "<td>" + inp("bx", r.bx, X("bx"), "", 'inputmode="numeric"') + "</td><td>" + inp("pc", r.pc, s.pc, "", 'inputmode="numeric"') + "</td><td>" + inp("bp", r.bp, s.bp) + "</td><td>" + inp("sp", r.sp, s.sp) + "</td>" +
    '<td data-kcell="1">' + kindBoxes(r, s) + "</td><td>" + inp("dd", r.dd, X("jj"), "dt", 'maxlength="2" inputmode="numeric"') + inp("mm", r.mm, X("mm"), "dt", 'maxlength="2" inputmode="numeric"') + inp("yy", r.yy, X("aa"), "yy", 'maxlength="4" inputmode="numeric"') + "</td>" +
    '<td><input type="checkbox" data-tf="ok"' + (r.ok ? " checked" : "") + "></td></tr>";
}
function rowClass(c) { return c.err ? "bad" : (c.soft && c.soft.length ? "warn" : ""); }
function rowVente(g, r, i) {
  var c = sellCalc(g, r), e = eligible(g)[0];
  return '<tr class="' + (rowClass(c) + (T.vKey === g.key ? " sel" : "")).trim() + '" data-key="' + esc(g.key) + '"><td class="f1">' + i + '</td><td class="f2">' + esc(g.name) + "</td>" +
    "<td>" + inp("amt", r.amt, X("amt")) + "</td><td>" + inp("price", r.price, g.price) + "</td><td>" + inp("pcs", r.pcs, c.empty ? "" : (c.shown != null ? c.shown : ""), "", 'inputmode="numeric"') + "</td>" +
    "<td>" + fmtDate(e && e.expiry_date) + '</td><td><input type="checkbox" data-tf="ok"' + (r.ok ? " checked" : "") + "></td></tr>";
}
function head() {
  if (T.mode === "rech") { return '<tr><th class="f1">' + X("n") + '</th><th class="f2">' + X("prod") + "</th><th>" + X("bx") + "</th><th>" + X("pc") + "</th><th>" + X("bp") + "</th><th>" + X("sp") + "</th><th>" + X("kind") + "</th><th>" + X("date") + "</th><th>" + X("ok") + "</th></tr>"; }
  return '<tr><th class="f1">' + X("n") + '</th><th class="f2">' + X("prod") + "</th><th>" + X("amt") + "</th><th>" + X("sp") + "</th><th>" + X("pcs") + "</th><th>" + X("first") + "</th><th>" + X("ok") + "</th></tr>";
}
function paint() {
  var root = $x("tbRoot"); if (!root) { return; }
  var all = list(), shown = all.slice(0, T.n), h = "", i = 0;
  if (T.mode === "rech") {
    T.news.forEach(function (nw) { i++; h += rowRech(nw.id, "", nw, { pc: "", bp: "", sp: "", kind: "" }, i, true); });
  }
  shown.forEach(function (g) {
    i++;
    if (T.mode === "rech") { h += rowRech(g.key, g.name, R(g.key), sugg(g), i, false); } else { h += rowVente(g, R(g.key), i); }
  });
  $x("tbBody").innerHTML = h || '<tr><td colspan="9">' + X("none") + "</td></tr>";
  $x("tbMore").innerHTML = all.length > T.n ? '<button type="button" data-tb="more" style="width:100%;margin-top:8px">▼ ' + X("more", { n: all.length - T.n }) + "</button>" : "";
  $x("tbNew").style.display = T.mode === "rech" ? "" : "none";
  var cb = $x("tbConf");
  cb.textContent = T.mode === "rech" ? X("confR") : (T.force ? X("confForce") : X("confV"));
  cb.className = "main" + (T.force ? " danger" : "");
  var m = $x("tbMsg"); m.textContent = T.msg; m.className = "tmsg" + (T.good ? " good" : "");
}
function voiceBox() {
  if (!SR) { return '<p class="hint">' + X("micNone") + "</p>"; }
  return '<div style="margin:6px 0"><button type="button" id="tbVoice" class="main" data-tb="voice">' + X("vBtn") + '</button><p class="hint" id="tbVmsg"></p></div>';
}
async function build(mode, anchor) {
  css();
  if (T.mode !== mode) { T.mode = mode; T.n = 10; T.q = ""; T.msg = ""; T.bad = {}; T.force = false; }
  var html = '<div id="tbRoot">' + (mode === "rech" ? "<h3>" + X("title") + "</h3>" : "") +
    (mode === "vente" ? voiceBox() : "") + '<input id="tbQ" placeholder="' + esc(X("search")) + '" autocomplete="off" value="' + esc(T.q) + '"><div class="tbw"><table><thead id="tbHead"></thead><tbody id="tbBody"><tr><td>' + X("wait") + "</td></tr></tbody></table></div><div id=\"tbMore\"></div>" +
    '<button type="button" id="tbNew" data-tb="new" style="width:100%;margin-top:10px">' + X("newp") + '</button><p id="tbMsg" class="tmsg"></p><button type="button" id="tbConf" class="main" data-tb="confirm"></button></div>';
  if (anchor) { anchor.insertAdjacentHTML("beforebegin", html); } else { sv.insertAdjacentHTML("afterbegin", html); }
  $x("tbHead").innerHTML = head();
  await fetchProds();
  $x("tbHead").innerHTML = head(); paint();
}
/* Onglet Produits : recharge. Onglet Ventes : vente. Chacun garde sa propre page. */
function hook() {
  if (sv.querySelector("#tbRoot")) { return; }
  var add = sv.querySelector('[data-s="addlot"]'), sell = sv.querySelector('[data-s="sell"]');
  if (add) {
    var kids = Array.prototype.slice.call(sv.children), idx = kids.indexOf(add);
    for (var i = 0; i <= idx && i < kids.length; i++) { kids[i].style.display = "none"; }
    build("rech", null);
  } else if (sell) {
    var hide = [], lt = sv.querySelector('[data-s="vLetter"]');
    if (lt && lt.parentElement !== sv) { hide.push(lt.parentElement); }
    ["vType", "vRech", "vProd", "vQte", "vPrix"].forEach(function (id) {
      var e = $x(id); if (!e) { return; }
      hide.push(e); var p = e.previousElementSibling; if (p && p.tagName === "LABEL") { hide.push(p); }
    });
    if ($x("vTotal")) { hide.push($x("vTotal")); }
    var vr = sv.querySelector(".vrow"); if (vr) { hide.push(vr); }
    if ($x("vVoiceMsg")) { hide.push($x("vVoiceMsg")); }
    hide.push(sell);
    hide.forEach(function (e) { e.style.display = "none"; });
    hide.sort(function (a, b) { return (a.compareDocumentPosition(b) & 4) ? -1 : 1; });
    build("vente", hide[0]);
  }
}
new MutationObserver(hook).observe(sv, { childList: true });
hook();

/* ----- actions ----- */
function rowOf(tr) {
  var key = tr.dataset.key, nw = T.news.filter(function (x) { return x.id === key; })[0];
  return { r: nw || R(key), nw: nw, key: key };
}
function resetForce() { if (T.force) { T.force = false; T.msg = ""; var cb = $x("tbConf"); if (cb) { cb.className = "main"; cb.textContent = X("confV"); } var m = $x("tbMsg"); if (m) { m.textContent = ""; } } }
function refreshSell(tr) {
  var o = rowOf(tr), g = findG(o.key); if (!g) { return; }
  var c = sellCalc(g, o.r), pi = tr.querySelector('[data-tf="pcs"]');
  tr.className = rowClass(c);
  pi.placeholder = c.empty ? "" : (c.shown != null ? c.shown : "");
}
function refreshKind(tr) {
  var o = rowOf(tr), g = o.nw ? null : findG(o.key), s = g ? sugg(g) : { kind: "" };
  tr.querySelector("[data-kcell]").innerHTML = kindBoxes(o.r, s);
}
document.addEventListener("input", function (e) {
  var t = e.target, root = $x("tbRoot");
  if (!root || !root.contains(t)) { return; }
  if (t.id === "tbQ") { T.q = t.value; T.n = 10; resetForce(); paint(); return; }
  var tr = t.closest("tr"); if (!tr || !t.dataset.tf || t.type === "checkbox") { return; }
  resetForce();
  var f = t.dataset.tf, o = rowOf(tr); o.r[f] = t.value;
  if ((f === "dd" || f === "mm") && t.value.length >= 2) { var nx = t.nextElementSibling; if (nx) { nx.focus(); } }
  if (T.mode === "vente") { refreshSell(tr); }
});
document.addEventListener("change", function (e) {
  var t = e.target, root = $x("tbRoot");
  if (!root || !root.contains(t) || !t.dataset.tf) { return; }
  var tr = t.closest("tr"), o = rowOf(tr);
  resetForce();
  if (t.dataset.tf === "ok") { o.r.ok = t.checked; }
  else if (t.dataset.tf === "kind") { o.r.kind = t.checked ? t.dataset.kv : ""; refreshKind(tr); }
});
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-tb]");
  if (!b || !$x("tbRoot") || !$x("tbRoot").contains(b)) { return; }
  var a = b.dataset.tb;
  if (a === "more") { T.n += 10; paint(); }
  else if (a === "new") { T.news.unshift({ id: "n" + (++NEWID), name: "", bx: "", pc: "", bp: "", sp: "", kind: "", dd: "", mm: "", yy: "", ok: false }); paint();
    var ni = document.querySelector("#tbBody input.nm"); if (ni) { ni.focus(); if (ni.scrollIntoView) { ni.scrollIntoView({ block: "center" }); } } }
  else if (a === "voice") { vStart(); }
  else if (a === "confirm") { if (T.mode === "rech") { confirmRech(); } else { confirmVente(); } }
});


/* ----- vente vocale : UN seul bouton, qui pilote le tableau ----- */
var V = { on: false, rec: null, tries: 0, key: null };
var NUMW = { zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
function wordsToNumber(t) {
  var toks = t.replace(/-/g, " ").split(" ").filter(function (x) { return x && x !== "et"; });
  if (!toks.length) { return null; }
  var total = 0, grp = 0, last = "", i, w;
  for (i = 0; i < toks.length; i++) {
    w = toks[i];
    if (/^\d+$/.test(w)) { grp += Number(w); }
    else if (w === "vingt" || w === "vingts") { grp = last === "quatre" ? grp - 4 + 80 : grp + 20; }
    else if (w === "cent" || w === "cents") { grp = (grp || 1) * 100; }
    else if (w === "mille") { total += (grp || 1) * 1000; grp = 0; }
    else if (w === "million" || w === "millions") { total += (grp || 1) * 1000000; grp = 0; }
    else if (NUMW.hasOwnProperty(w)) { grp += NUMW[w]; }
    else { return null; }
    last = w;
  }
  total += grp;
  return total > 0 ? total : null;
}
function parsePrice(s) {
  var t = String(s).replace(/[\s\u00a0\u202f]/g, "");
  if (/^\d{1,3}([.,]\d{3})+$/.test(t)) { t = t.replace(/[.,]/g, ""); }
  if (!/^\d+$/.test(t)) { return null; }
  var n = Number(t);
  return n > 0 ? n : null;
}
function parseSpokenPrice(s) {
  var t = norm(s).replace(/francs? congolais|francs?|\bfc\b|\bcdf\b/g, " ").replace(/\s+/g, " ").trim();
  var m = t.match(/^(\d+) cents?$/);
  if (m && Number(m[1]) > 0) { return Number(m[1]) * 100; }
  var n = parsePrice(t);
  return n !== null ? n : wordsToNumber(t);
}
var LETTERS = { a: "a", ah: "a", b: "b", be: "b", bee: "b", bi: "b", c: "c", ce: "c", se: "c", d: "d", de: "d", e: "e", eu: "e", euh: "e", f: "f", ef: "f", effe: "f",
  g: "g", ge: "g", je: "g", h: "h", ache: "h", hache: "h", i: "i", j: "j", ji: "j", gi: "j", k: "k", ka: "k", l: "l", el: "l", elle: "l", m: "m", em: "m", emme: "m",
  n: "n", en: "n", enne: "n", o: "o", oh: "o", p: "p", pe: "p", q: "q", ku: "q", cu: "q", r: "r", er: "r", erre: "r", s: "s", es: "s", esse: "s",
  t: "t", te: "t", u: "u", ha: "a", hi: "i", hu: "u", eau: "o", aux: "o", ou: "u", v: "v", ve: "v", w: "w", "double ve": "w", "double v": "w", x: "x", ix: "x", y: "y", "i grec": "y", z: "z", zed: "z", zede: "z" };
function spokenLetter(txts) {
  for (var i = 0; i < txts.length; i++) {
    var t = norm(txts[i]).replace(/[^a-z ]/g, " ").replace(/\b(la lettre|lettre|commence par|qui commence par|avec|par)\b/g, " ").replace(/\s+/g, " ").trim();
    if (LETTERS.hasOwnProperty(t)) { return LETTERS[t]; }
  }
  return null;
}
function lev(a, b) {
  var m = a.length, n = b.length, i, j, prev = [], cur;
  for (j = 0; j <= n; j++) { prev[j] = j; }
  for (i = 1; i <= m; i++) {
    cur = [i];
    for (j = 1; j <= n; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); }
    prev = cur;
  }
  return prev[n];
}
function matchName(txt, gs) {
  var k = norm(txt);
  if (!k) { return { one: null }; }
  var exact = gs.filter(function (x) { return norm(x.name) === k; });
  var part = gs.filter(function (x) { return norm(x.name).indexOf(k) >= 0; });
  var cont = gs.filter(function (x) { return norm(x.name) && k.indexOf(norm(x.name)) >= 0; });
  return { one: exact.length === 1 ? exact[0] : part.length === 1 ? part[0] : (!part.length && cont.length === 1) ? cont[0] : null };
}
function fuzzyName(cands, gs) {
  var best = null, bestD = 99, tie = false;
  cands.forEach(function (c) {
    var k = norm(c);
    gs.forEach(function (g) {
      var nm = norm(g.name), d = lev(k, nm), lim = Math.max(1, Math.floor(nm.length * 0.3));
      if (d > lim) { return; }
      if (d < bestD) { best = g; bestD = d; tie = false; }
      else if (d === bestD && best && best.key !== g.key) { tie = true; }
    });
  });
  return tie ? null : best;
}
function vSay(t, bad) { var m = $x("tbVmsg"); if (m) { m.textContent = t || ""; m.style.color = bad ? "var(--error)" : ""; } }
function vBtn(on) { var b = $x("tbVoice"); if (b) { b.textContent = on ? X("vListen") : X("vBtn"); b.classList.toggle("on", !!on); } }
function vStop() { V.on = false; if (V.rec) { try { V.rec.abort(); } catch (e0) { /* déjà arrêté */ } V.rec = null; } vBtn(false); }
function vErr(er) {
  return er === "not-allowed" || er === "service-not-allowed" ? X("micDenied") : er === "no-speech" ? X("micNoSpeech") : er === "network" ? X("micNet") : X("micErr", { e: er });
}
function hear(cb) {
  var r = new SR(), done = false;
  function fin(err, alts) { if (done) { return; } done = true; cb(err, alts); }
  r.lang = "fr-FR"; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
  r.onresult = function (ev) { var alts = []; for (var i = 0; i < ev.results[0].length; i++) { alts.push(ev.results[0][i].transcript); } fin(null, alts); };
  r.onerror = function (ev) { fin(ev.error || "error"); };
  r.onend = function () { fin("no-speech"); };
  try { r.start(); } catch (e1) { fin(String(e1.name || e1)); }
  return r;
}
function vStart() {
  if (!SR) { return vSay(X("micNone"), true); }
  if (V.on) { return vStop(); }
  V.on = true; V.tries = 0; V.key = null; T.vKey = null; T.force = false; vBtn(true); paint();
  var go = function () { vAsk("name"); }, md = navigator.mediaDevices;
  if (md && md.getUserMedia) {
    md.getUserMedia({ audio: true }).then(function (st) { st.getTracks().forEach(function (t) { t.stop(); }); go(); })
      .catch(function () { vStop(); vSay(X("micDenied"), true); });
  } else { go(); }
}
function vAsk(step, pre) {
  if (!V.on) { return; }
  var g = V.key ? findG(V.key) : null;
  vSay(pre || (step === "name" ? X("vSayName") : X("vSayPrice", { p: g ? g.name : "" })));
  V.rec = hear(function (err, alts) {
    V.rec = null;
    if (!V.on) { return; }
    if (err) { vStop(); return vSay(vErr(err), true); }
    if (step === "name") { vName(alts); } else { vPrice(alts); }
  });
}
function vName(alts) {
  var gs = groups().filter(function (x) { return sellable(x) > 0; }), found = null, i;
  for (i = 0; i < alts.length && !found; i++) { found = matchName(alts[i], gs).one; }
  if (!found) { found = fuzzyName(alts, gs); }
  var l = spokenLetter(alts);
  if (found && !(l && norm(found.name).charAt(0) !== l)) {
    V.key = found.key; T.vKey = found.key; T.q = found.name; T.n = 10; $x("tbQ").value = T.q; paint();
    var row = document.querySelector('#tbBody tr[data-key="' + found.key + '"]'); if (row && row.scrollIntoView) { row.scrollIntoView({ block: "center" }); }
    return vAsk("price");
  }
  V.tries++;
  T.q = l || alts[0] || ""; T.n = 10; $x("tbQ").value = T.q; paint();
  var cnt = list().length;
  if (cnt === 0) { vStop(); return vSay(X("vNone", { t: alts[0] || "" }), true); }
  if (V.tries >= 4) { vStop(); return vSay(X("vMany", { n: cnt }), true); }
  vAsk("name", l ? X("vLetter", { l: l.toUpperCase(), n: cnt }) : X("vMany", { n: cnt }));
}
function vPrice(alts) {
  var n = null, i;
  for (i = 0; i < alts.length && n === null; i++) { n = parseSpokenPrice(alts[i]); }
  if (n === null) {
    V.tries++;
    if (V.tries >= 4) { vStop(); return vSay(X("vBadPrice", { t: alts[0] || "" }), true); }
    vSay(X("vBadPrice", { t: alts[0] || "" }), true);
    return vAsk("price");
  }
  var g = findG(V.key), r = R(V.key);
  r.amt = String(n); r.pcs = ""; r.ok = true; T.force = false; T.msg = "";
  vStop(); paint();
  var c = g ? sellCalc(g, r) : { err: "?" };
  if (c.err) { vSay(g.name + " : " + c.err, true); }
  else if (c.soft && c.soft.length) { vSay(g.name + " : " + c.soft.join(" • "), true); }
  else { vSay(X("vDone", { p: g.name, n: c.n, m: money(n) })); }
}
function fail(lines) { T.good = false; T.msg = lines.join(" • "); paint(); }
async function finish(n, extra) {
  T.rows = {}; T.news = []; T.bad = {}; T.force = false; T.good = true; T.msg = X("done", { n: n }) + (extra || "");
  if (typeof afficher === "function") { await afficher(); } else { await fetchProds(); }
  if ($x("tbRoot")) { paint(); }
}
async function confirmRech() {
  if (T.busy) { return; }
  var g = groups(), todo = [], errs = [], loss = [];
  T.bad = {};
  var items = T.news.map(function (nw) { return { key: nw.id, name: nw.name, r: nw, s: { pc: "", bp: "", sp: "", kind: "" } }; })
    .concat(g.map(function (x) { return { key: x.key, name: x.name, r: R(x.key), s: sugg(x) }; }));
  var i = 0;
  items.forEach(function (it) {
    i++;
    if (!it.r.ok) { return; }
    var c = checkRech(it.name, it.r, it.s);
    if (c.err) { T.bad[it.key] = 1; errs.push(X("badLine", { n: i, name: it.name || "?", err: c.err })); }
    else { todo.push(c.d); if (c.d.sp < c.d.bp / c.d.pc) { loss.push(c.d.name); } }
  });
  if (errs.length) { return fail(errs); }
  if (!todo.length) { return fail([X("needOne")]); }
  if (loss.length && !confirm(X("confLoss", { names: loss.join(", ") }))) { return; }
  if (!confirm(X("sure", { n: todo.length }))) { return; }
  T.busy = true; var b = $x("tbConf"); b.disabled = true; var done = 0;
  try {
    for (var k = 0; k < todo.length; k++) {
      var d = todo[k]; await fetchProds();
      var kk = norm(d.name), same = T.prods.filter(function (l) { return norm(l.name) === kk; }), name = same.length ? same[0].name : d.name, unit = d.bp / d.pc, qty = d.bx * d.pc;
      var twin = same.filter(function (l) { return (l.expiry_date || null) === d.date && Math.abs(Number(l.buy_price) - unit) < 0.005 && (l.pieces_per_box || 1) === d.pc; })[0], r;
      if (twin) { var up = { quantity: twin.quantity + qty, sell_price: d.sp }; if (d.kind) { up.kind = d.kind; } r = await db.from("products").update(up).eq("id", twin.id); }
      else { r = await db.from("products").insert({ shop_id: shopId, name: name, quantity: qty, expiry_date: d.date, buy_price: unit, sell_price: d.sp, pieces_per_box: d.pc, kind: d.kind }); }
      if (r.error) { throw new Error(r.error.message); }
      done++;
    }
  } catch (err) { T.busy = false; b.disabled = false; await fetchProds(); return fail([X("err") + err.message + " (" + done + "/" + todo.length + ")"]); }
  T.busy = false; b.disabled = false;
  await finish(done);
}
async function confirmVente() {
  if (T.busy) { return; }
  var gs = groups().filter(function (x) { return sellable(x) > 0; }), todo = [], errs = [], flags = [], i = 0;
  gs.forEach(function (x) {
    var r = R(x.key); i++;
    if (!r.ok) { return; }
    var c = sellCalc(x, r);
    if (c.empty) { errs.push(X("badLine", { n: i, name: x.name, err: X("eAmt") })); }
    else if (c.err) { errs.push(X("badLine", { n: i, name: x.name, err: c.err })); }
    else {
      todo.push({ key: x.key, c: c });
      c.soft.forEach(function (f) { flags.push(X("badLine", { n: i, name: x.name, err: f })); });
    }
  });
  if (errs.length) { T.force = false; return fail(errs); }
  if (!todo.length) { T.force = false; return fail([X("needOne")]); }
  if (flags.length && !T.force) { T.force = true; T.good = false; T.msg = flags.join(" • ") + " — " + X("forceHelp"); paint(); return; }
  if (!confirm(X("sure", { n: todo.length }))) { return; }
  T.busy = true; var b = $x("tbConf"); b.disabled = true; var done = 0, drop = 0, loss = 0;
  try {
    for (var k = 0; k < todo.length; k++) {
      await fetchProds();
      var c2 = todo[k].c, g = findG(todo[k].key), lots = g ? eligible(g) : [], left = c2.n, amtLeft = c2.amt;
      var avail = lots.reduce(function (a, l) { return a + l.quantity; }, 0);
      if (avail < left) { throw new Error(X("eStock", { s: avail })); }
      for (var j = 0; j < lots.length && left > 0; j++) {
        var l = lots[j], n = Math.min(left, l.quantity), last = (left - n) === 0;
        var part = last ? amtLeft : Math.round(c2.amt * n / c2.n * 100) / 100;
        var r = await db.from("sales").insert({ shop_id: shopId, product_id: l.id, product_name: g.name, qty: n, amount: part, cost: Number(l.buy_price) * n });
        if (r.error) { throw new Error(r.error.message); }
        var u = await db.from("products").update({ quantity: l.quantity - n }).eq("id", l.id);
        if (u.error) { throw new Error(u.error.message); }
        left -= n; amtLeft = Math.round((amtLeft - part) * 100) / 100;
      }
      drop += c2.drop; loss += c2.loss; done++;
    }
  } catch (err) { T.busy = false; b.disabled = false; T.force = false; await fetchProds(); return fail([X("err") + err.message + " (" + done + "/" + todo.length + ")"]); }
  T.busy = false; b.disabled = false;
  var extra = (drop > 0 ? X("doneDrop", { d: money(drop) }) : "") + (loss > 0 ? X("doneLoss", { d: money(loss) }) : "");
  if (extra) { extra += X("doneStat"); }
  await finish(done, extra);
}
})();
