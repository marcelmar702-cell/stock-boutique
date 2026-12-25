(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
var pm = $x("pmenu");
if (!pm) { return; }

/* Menu profil (boutique) : on range les boutons en groupes. Les anciens boutons restent en place, cachés,
   et continuent de fonctionner. Pour revenir en arrière : retirer la ligne menu.js dans index.html. */
var TX = {
  fr: { profil: "Profil", aide: "Aide" },
  sw: { profil: "Profil", aide: "Msaada" }
};
function T(k) { var l = (typeof L !== "undefined" && TX[L]) ? L : "fr"; return TX[l][k]; }

var HIDE = [
  '[data-go="home"]', '[data-go="prod"]', '[data-go="ven"]', '[data-go="det"]', '[data-go="stat"]',
  '[data-xm="profile"]', '[data-xm="support"]', '[data-xm="feedback"]', '[data-xm="privacy"]', '[data-xm="terms"]',
  '[data-xw="chg"]', '[data-xn]', '[data-xc]'
];
var GROUPS = {
  profil: ['[data-xm="profile"]', '[data-xw="chg"]', '[data-xm="privacy"]', '[data-xm="terms"]', '[data-xc="color"]', '[data-xc="box"]'],
  aide: ['[data-xn]', '[data-xm="support"]', '[data-xm="feedback"]']
};
var ORDER = ['[data-lens]', '[data-go="abo"]', '[data-xs="restock"]', '[data-xs="advice"]',
  '[data-xz="profil"]', '[data-xz="aide"]', '[data-xi]'];

function tidy() {
  if (pm.classList.contains("hidden") || pm.dataset.mode !== "shop") { return; }
  var out = pm.querySelector("button.out");
  if (!out) { return; }
  HIDE.forEach(function (s) {
    var n = pm.querySelectorAll(s);
    for (var i = 0; i < n.length; i++) { n[i].style.display = "none"; }
  });
  ["profil", "aide"].forEach(function (g) {
    if (!pm.querySelector('[data-xz="' + g + '"]')) {
      out.insertAdjacentHTML("beforebegin", '<button type="button" data-xz="' + g + '">' + T(g) + " ▸</button>");
    }
  });
  /* remettre dans le bon ordre, seulement si nécessaire (évite une boucle) */
  var els = [];
  ORDER.forEach(function (s) { var e = pm.querySelector(s); if (e) { els.push(e); } });
  var all = Array.prototype.slice.call(pm.querySelectorAll("button"));
  var cur = all.filter(function (b) { return els.indexOf(b) > -1; });
  var same = cur.length === els.length && cur.every(function (b, i) { return b === els[i]; });
  var outLast = pm.lastElementChild === out;
  if (!same || !outLast) {
    els.forEach(function (e) { pm.insertBefore(e, out); });
  }
}
new MutationObserver(tidy).observe(pm, { childList: true });

/* ouvrir un groupe dans la fenêtre du bas */
pm.addEventListener("click", function (e) {
  var b = e.target.closest("[data-xz]");
  if (!b) { return; }
  var g = b.dataset.xz, h = "";
  GROUPS[g].forEach(function (s, i) {
    var o = pm.querySelector(s);
    if (o) {
      h += '<button type="button" data-xzgo="' + g + ":" + i + '" style="display:block;width:100%;text-align:left;margin:0 0 8px;padding:14px;font-size:15px;font-weight:600;background:var(--bg2);color:var(--text);border:1px solid var(--border);border-radius:12px">' +
        o.textContent + "</button>";
    }
  });
  pm.classList.add("hidden");
  $x("sheetTitle").textContent = T(g);
  $x("sheetBody").innerHTML = h;
  $x("sheet").classList.remove("hidden");
  $x("sheet").scrollTop = 0;
});

/* toucher une ligne du groupe = toucher le vrai bouton caché */
$x("sheetBody").addEventListener("click", function (e) {
  var b = e.target.closest("[data-xzgo]");
  if (!b) { return; }
  var p = b.dataset.xzgo.split(":");
  var o = pm.querySelector(GROUPS[p[0]][Number(p[1])]);
  if (o) { o.click(); }
});
})();
