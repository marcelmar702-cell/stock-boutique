(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
var started = false;
function init() {
  var pm = $x("pmenu");
  if (!pm || started) { return started; }
  started = true;

/* Menu profil du PROPRIÉTAIRE : on range les boutons. Les anciens boutons restent cachés et continuent de marcher.
   Accueil / Abonnements / Paiements / Boutiques sont déjà dans la barre du bas. Pour revenir en arrière : retirer menuowner.js dans index.html. */
var TX = {
  fr: { lens: "Fiches Lens", profil: "Profil" },
  sw: { lens: "Karatasi za Lens", profil: "Profil" }
};
function T(k) { var l = (typeof L !== "undefined" && TX[L]) ? L : "fr"; return TX[l][k]; }

var HIDE = ['[data-go="home"]', '[data-go="abo"]', '[data-go="pay"]', '[data-go="shops"]',
  '[data-xw="chg"]', '[data-xm="privacy"]', '[data-xm="terms"]'];
var GROUP = ['[data-xw="chg"]', '[data-xm="privacy"]', '[data-xm="terms"]'];
var ORDER = ['[data-xo="lens"]', '[data-xm="osettings"]', '[data-xm="ofeedback"]', '[data-xw="pws"]', '[data-xo="profil"]', '[data-xn]', '[data-xi]'];

function tidy() {
  if (pm.classList.contains("hidden") || pm.dataset.mode !== "owner") { return; }
  var out = pm.querySelector("button.out");
  if (!out) { return; }
  HIDE.forEach(function (s) {
    var n = pm.querySelectorAll(s);
    for (var i = 0; i < n.length; i++) { n[i].style.display = "none"; }
  });
  if (!pm.querySelector('[data-xo="lens"]')) { out.insertAdjacentHTML("beforebegin", '<button type="button" data-xo="lens">' + T("lens") + "</button>"); }
  if (!pm.querySelector('[data-xo="profil"]')) { out.insertAdjacentHTML("beforebegin", '<button type="button" data-xo="profil">' + T("profil") + " ▸</button>"); }
  var els = [];
  ORDER.forEach(function (s) { var e = pm.querySelector(s); if (e) { els.push(e); } });
  var all = Array.prototype.slice.call(pm.querySelectorAll("button"));
  var cur = all.filter(function (b) { return els.indexOf(b) > -1; });
  var same = cur.length === els.length && cur.every(function (b, i) { return b === els[i]; });
  if (!same || pm.lastElementChild !== out) { els.forEach(function (e) { pm.insertBefore(e, out); }); }
}
new MutationObserver(tidy).observe(pm, { childList: true });

pm.addEventListener("click", function (e) {
  var b = e.target.closest("[data-xo]");
  if (!b) { return; }
  if (b.dataset.xo === "lens") {
    pm.classList.add("hidden");
    if (window.DKLensAdmin && window.DKLensAdmin.open) { window.DKLensAdmin.open(); }
    return;
  }
  var h = "";
  GROUP.forEach(function (s, i) {
    var o = pm.querySelector(s);
    if (o) {
      h += '<button type="button" data-xogo="' + i + '" style="display:block;width:100%;text-align:left;margin:0 0 8px;padding:14px;font-size:15px;font-weight:600;background:var(--bg2);color:var(--text);border:1px solid var(--border);border-radius:12px">' + o.textContent + "</button>";
    }
  });
  pm.classList.add("hidden");
  $x("sheetTitle").textContent = T("profil");
  $x("sheetBody").innerHTML = h;
  $x("sheet").classList.remove("hidden");
  $x("sheet").scrollTop = 0;
});
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-xogo]");
  if (!b) { return; }
  var o = pm.querySelector(GROUP[Number(b.dataset.xogo)]);
  if (o) { o.click(); }
});
window.DKMenuOwnerOK = true;
tidy();
return true;
}
/* habillage.js crée le menu : on attend qu'il existe, quel que soit l'ordre des scripts */
if (!init()) {
  var tries = 0, t = setInterval(function () { if (init() || ++tries > 80) { clearInterval(t); } }, 250);
}
})();
