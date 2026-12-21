(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
var sv = $x("shopView");
if (typeof db === "undefined" || !sv) { return; }

/* Statistiques : section « Produits à la mesure » (sacs vendus au montant).
   Un sac = un produit « à la mesure » en cours. « Sac terminé » le ferme et calcule le bénéfice. */
var MX = {
  fr: { title: "Produits à la mesure", help: "Sacs vendus au montant (500, 1000…), sans compter les pièces. Le bénéfice se calcule quand tu touches « Sac terminé ». Pour le sac suivant : Produits → Recharge, entre le nouveau prix d’achat.",
        none: "Aucun produit à la mesure. Dans Produits (Recharge), touche « Nouveau produit » et coche « À la mesure ».",
        open: "Sac en cours", enc: "Total encaissé", buy: "Prix d’achat", rest: "Reste à encaisser pour couvrir l’achat", covered: "Achat couvert ✅ · bénéfice déjà : {b}",
        nSales: "Ventes", close: "Sac terminé", confClose: "Terminer le sac « {n} » ? Il ne pourra plus recevoir de ventes.",
        result: "Sac « {n} » terminé.\nEncaissé : {t}\nPrix d’achat : {a}\n{w} : {b}\nVentes : {c}", win: "Bénéfice", lose: "Perte",
        hist: "Sacs terminés", evo: "{d} par rapport au sac précédent", needSql: "La base n’est pas encore mise à jour (voir le fichier SQL)." },
  sw: { title: "Bidhaa za kipimo", help: "Magunia yanayouzwa kwa kiasi (500, 1000…), bila kuhesabu vipande. Faida inahesabiwa ukigusa « Gunia limeisha ». Kwa gunia lijalo: Bidhaa → Kujaza stoku, weka bei mpya ya kununua.",
        none: "Hakuna bidhaa ya kipimo. Kwenye Bidhaa (Kujaza stoku), gusa « Bidhaa mpya » na uweke alama « Kwa kipimo ».",
        open: "Gunia linaendelea", enc: "Jumla iliyopokelewa", buy: "Bei ya kununua", rest: "Kilichobaki ili kurudisha gharama", covered: "Gharama imerudi ✅ · faida tayari: {b}",
        nSales: "Mauzo", close: "Gunia limeisha", confClose: "Kumaliza gunia « {n} »? Halitapokea mauzo tena.",
        result: "Gunia « {n} » limeisha.\nImepokelewa: {t}\nBei ya kununua: {a}\n{w}: {b}\nMauzo: {c}", win: "Faida", lose: "Hasara",
        hist: "Magunia yaliyoisha", evo: "{d} ikilinganishwa na gunia lililopita", needSql: "Database bado haijasasishwa (angalia faili ya SQL)." }
};
function M(k, v) {
  var t = (typeof L !== "undefined" && MX[L] && MX[L][k]) || MX.fr[k] || k;
  if (v) { Object.keys(v).forEach(function (a) { t = t.replace("{" + a + "}", v[a]); }); }
  return t;
}
function esc(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, ""); }
function round2(n) { return Math.round(Number(n) * 100) / 100; }
function money(n) { return round2(n).toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " FC"; }
function sgn(n) { return (n > 0 ? "+" : "") + money(n); }
function fmt(d) { return d ? String(d).slice(0, 10).split("-").reverse().join("/") : "—"; }

var CACHE = {}, busy = false;

async function paintMes() {
  var box = $x("mesBox");
  if (!box || typeof shopId === "undefined" || !shopId) { return; }
  var p = await db.from("products").select("*").eq("shop_id", shopId).eq("by_measure", true).order("created_at", { ascending: false });
  if (!$x("mesBox")) { return; }
  if (p.error) { box.innerHTML = '<p class="rouge" style="font-size:14px">' + esc(p.error.message) + " — " + M("needSql") + "</p>"; return; }
  var bags = p.data || [];
  if (!bags.length) { box.innerHTML = '<p class="hint">' + M("none") + "</p>"; return; }
  var ids = bags.map(function (b) { return b.id; }), tot = {}, cnt = {};
  for (var pg = 0; pg < 10; pg++) {
    var s = await db.from("sales").select("product_id,amount").in("product_id", ids).range(pg * 1000, pg * 1000 + 999);
    if (s.error) { box.innerHTML = '<p class="rouge" style="font-size:14px">' + esc(s.error.message) + "</p>"; return; }
    (s.data || []).forEach(function (x) { tot[x.product_id] = round2((tot[x.product_id] || 0) + Number(x.amount)); cnt[x.product_id] = (cnt[x.product_id] || 0) + 1; });
    if (!s.data || s.data.length < 1000) { break; }
  }
  if (!$x("mesBox")) { return; }
  CACHE = {};
  var h = "", open = [], closed = [];
  bags.forEach(function (b) {
    var t = tot[b.id] || 0, buy = Number(b.buy_price), n = cnt[b.id] || 0;
    CACHE[b.id] = { name: b.name, t: t, a: buy, n: n };
    var o = { b: b, t: t, buy: buy, n: n, ben: round2(t - buy) };
    if (b.closed_at) { closed.push(o); } else if (b.quantity > 0) { open.push(o); }
  });
  open.forEach(function (o) {
    var cov = o.t >= o.buy;
    h += '<div class="grp"><h4><span>' + esc(o.b.name) + "</span><span class=\"" + (cov ? "vert" : "orange") + '">' + M("open") + "</span></h4>" +
      '<div class="frow"><span>' + M("enc") + "</span><span>" + money(o.t) + "</span></div>" +
      '<div class="frow"><span>' + M("buy") + "</span><span>" + money(o.buy) + "</span></div>" +
      '<div class="frow"><span>' + (cov ? M("covered", { b: money(o.ben) }) : M("rest")) + "</span><span>" + (cov ? "" : money(o.buy - o.t)) + "</span></div>" +
      '<div class="frow"><span>' + M("nSales") + "</span><span>" + o.n + "</span></div>" +
      '<button class="main" type="button" data-mx="close" data-id="' + o.b.id + '">' + M("close") + "</button></div>";
  });
  if (closed.length) {
    closed.sort(function (a, b) { return String(b.b.closed_at) < String(a.b.closed_at) ? -1 : 1; });
    h += "<h4>" + M("hist") + "</h4>";
    closed.forEach(function (o, i) {
      var key = String(o.b.name).toLowerCase(), prev = null, j;
      for (j = i + 1; j < closed.length && !prev; j++) { if (String(closed[j].b.name).toLowerCase() === key) { prev = closed[j]; } }
      h += '<div class="ligne"><span><b>' + esc(o.b.name) + "</b><br><small>" + fmt(o.b.closed_at) + " · " + M("enc") + " " + money(o.t) + " · " + M("buy") + " " + money(o.buy) + " · " + M("nSales") + " " + o.n +
        (prev ? "<br>" + M("evo", { d: sgn(round2(o.ben - prev.ben)) }) : "") + '</small></span><span class="' + (o.ben >= 0 ? "vert" : "rouge") + '"><b>' + sgn(o.ben) + "</b></span></div>";
    });
  }
  box.innerHTML = h;
}

function ensure() {
  var anchor = $x("fin");
  if (!anchor || $x("mes") || typeof shopId === "undefined" || !shopId) { return; }
  anchor.insertAdjacentHTML("afterend", '<div id="mes"><h3>' + M("title") + '</h3><p class="hint">' + M("help") + '</p><div id="mesBox"><p class="hint">…</p></div></div>');
  paintMes();
}
new MutationObserver(ensure).observe(sv, { childList: true, subtree: true });
ensure();

document.addEventListener("click", async function (e) {
  var b = e.target.closest && e.target.closest('[data-mx="close"]');
  if (!b || busy) { return; }
  var info = CACHE[b.dataset.id];
  if (!info || !confirm(M("confClose", { n: info.name }))) { return; }
  busy = true; b.disabled = true;
  var r = await db.rpc("close_measure_bag", { p_product: b.dataset.id });
  busy = false;
  if (r.error) { b.disabled = false; alert(r.error.message); return; }
  var ben = round2(info.t - info.a);
  alert(M("result", { n: info.name, t: money(info.t), a: money(info.a), w: ben >= 0 ? M("win") : M("lose"), b: money(Math.abs(ben)), c: info.n }));
  if (typeof afficher === "function") { await afficher(); }
});
})();
