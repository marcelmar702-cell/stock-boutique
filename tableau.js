(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
var sv = $x("shopView");
if (!sv || typeof db === "undefined") { return; }

/* Onglet Produits : grand tableau de recharge et de vente (remplace le formulaire d'ajout).
   La liste détaillée des produits (lots, suppression, type) reste en dessous, inchangée. */
var TX = {
  fr: { title: "Produits", mRech: "Recharge", mVente: "Vente", search: "Tape une lettre ou un nom", n: "N°", prod: "Produit", bx: "Boîtes", pc: "Pièces/boîte",
        bp: "Prix boîte", sp: "Prix pièce", kind: "Type", date: "Date d'expiration", amt: "Montant vendu", pcs: "Pièces", first: "À vendre d'abord", ok: "OK",
        food: "Aliment", cosmetic: "Cosmét.", other: "Autre", more: "Voir 10 de plus ({n} restants)", newp: "+ Nouveau produit", name: "Nom du produit",
        confR: "Confirmer la recharge", confV: "Confirmer la vente", confForce: "Confirmer quand même", needOne: "Coche OK sur au moins une ligne.",
        badLine: "Ligne {n} ({name}) : {err}",
        eName: "nom manquant", eBx: "boîtes (1 ou plus)", ePc: "pièces par boîte", eBp: "prix de la boîte", eSp: "prix de vente", eDate: "date incorrecte",
        eAmt: "montant manquant", ePcs: "ne tombe pas juste ({n} pièces) : tape le nombre de pièces", ePcsN: "nombre de pièces invalide",
        eStock: "stock insuffisant ({s} disponibles)",
        fDrop: "baisse de prix (manque à gagner {d})", fLoss: "vente sous le coût (perte {d})", fDiff: "montant différent de pièces × prix (écart {d})",
        forceHelp: "Vérifie ces lignes. Si tu es sûr, touche « Confirmer quand même ».",
        done: "{n} ligne(s) enregistrée(s).", doneDrop: " Manque à gagner : {d}.", doneLoss: " Perte : {d}.", doneStat: " (le montant réellement encaissé est enregistré dans les statistiques)",
        confLoss: "Prix de vente sous le coût pour : {names}. Continuer ?", sure: "Enregistrer {n} ligne(s) ?", err: "Erreur : ", wait: "…", none: "Aucun produit.",
        jj: "JJ", mm: "MM", aa: "AAAA" },
  sw: { title: "Bidhaa", mRech: "Kujaza stoku", mVente: "Mauzo", search: "Andika herufi au jina", n: "Na.", prod: "Bidhaa", bx: "Masanduku", pc: "Vipande/sanduku",
        bp: "Bei ya sanduku", sp: "Bei ya kipande", kind: "Aina", date: "Tarehe ya kuisha muda", amt: "Kiasi kilichouzwa", pcs: "Vipande", first: "Uza kwanza", ok: "SAWA",
        food: "Chakula", cosmetic: "Vipodozi", other: "Nyingine", more: "Ona 10 zaidi ({n} zimebaki)", newp: "+ Bidhaa mpya", name: "Jina la bidhaa",
        confR: "Thibitisha kujaza stoku", confV: "Thibitisha mauzo", confForce: "Thibitisha hata hivyo", needOne: "Weka SAWA kwenye angalau mstari mmoja.",
        badLine: "Mstari {n} ({name}): {err}",
        eName: "jina halipo", eBx: "masanduku (1 au zaidi)", ePc: "vipande kwa sanduku", eBp: "bei ya sanduku", eSp: "bei ya kuuza", eDate: "tarehe si sahihi",
        eAmt: "kiasi hakipo", ePcs: "haijakaa sawa (vipande {n}): andika idadi ya vipande", ePcsN: "idadi ya vipande si sahihi",
        eStock: "stoku haitoshi ({s} vipo)",
        fDrop: "bei imepunguzwa (hasara ya mapato {d})", fLoss: "mauzo chini ya gharama (hasara {d})", fDiff: "kiasi tofauti na vipande × bei (tofauti {d})",
        forceHelp: "Kagua mistari hii. Kama una uhakika, gusa « Thibitisha hata hivyo ».",
        done: "Mistari {n} imehifadhiwa.", doneDrop: " Hasara ya mapato: {d}.", doneLoss: " Hasara: {d}.", doneStat: " (kiasi kilichopokelewa kimehifadhiwa kwenye takwimu)",
        confLoss: "Bei ya kuuza iko chini ya gharama kwa: {names}. Endelea?", sure: "Hifadhi mistari {n}?", err: "Hitilafu: ", wait: "…", none: "Hakuna bidhaa.",
        jj: "SS", mm: "MM", aa: "MMMM" }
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
    "#tbRoot tr.bad .f2{color:var(--error)}#tbRoot tr.warn .f2{color:var(--warn)}#tbRoot td.er{color:var(--error);font-weight:700}" +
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
  return '<tr class="' + rowClass(c) + '" data-key="' + esc(g.key) + '"><td class="f1">' + i + '</td><td class="f2">' + esc(g.name) + "</td>" +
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
async function build(mode, anchor) {
  css();
  if (T.mode !== mode) { T.mode = mode; T.n = 10; T.q = ""; T.msg = ""; T.bad = {}; T.force = false; }
  var html = '<div id="tbRoot">' + (mode === "rech" ? "<h3>" + X("title") + "</h3>" : "") +
    '<input id="tbQ" placeholder="' + esc(X("search")) + '" autocomplete="off" value="' + esc(T.q) + '"><div class="tbw"><table><thead id="tbHead"></thead><tbody id="tbBody"><tr><td>' + X("wait") + "</td></tr></tbody></table></div><div id=\"tbMore\"></div>" +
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
  else if (a === "new") { T.news.unshift({ id: "n" + (++NEWID), name: "", bx: "", pc: "", bp: "", sp: "", kind: "", dd: "", mm: "", yy: "", ok: false }); paint(); }
  else if (a === "confirm") { if (T.mode === "rech") { confirmRech(); } else { confirmVente(); } }
});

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
