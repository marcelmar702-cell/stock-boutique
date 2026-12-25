(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
/* nom : [fr, sw, couleur, 2e couleur, couleur claire pour le mode sombre] */
var C = {
  bleu: ["Bleu", "Bluu", "#1f5eff", "#1f9d6b", "#6c93ff"],
  vert: ["Vert", "Kijani", "#147a46", "#0f766e", "#5fd394"],
  violet: ["Violet", "Urujuani", "#6d3bd1", "#8b2fb0", "#b69cff"],
  noir: ["Noir", "Nyeusi", "#1c1c1e", "#4a4a4f", "#e4e4e7"],
  coucher: ["Dégradé violet-rose", "Mchanganyiko urujuani-waridi", "#6d28d9", "#c0266d", "#d3a6ff"],
  ocean: ["Dégradé océan", "Mchanganyiko wa bahari", "#1d4ed8", "#0e7490", "#7dc4ff"]
};
var css = ["button.main{background:linear-gradient(135deg,var(--accent),var(--accent-b,#1f9d6b))!important}"];
Object.keys(C).forEach(function (k) {
  if (k === "bleu") { return; }
  var c = C[k], s = ':root[data-color="' + k + '"]';
  css.push(s + "{--accent:" + c[2] + ";--accent2:" + c[2] + ";--accent-b:" + c[3] + "}");
  css.push(s + '[data-theme="dark"]{--accent:' + c[4] + ";--accent2:" + c[4] + ";--accent-b:" + c[4] + "}");
});
var st = document.createElement("style"); st.textContent = css.join("\n"); document.head.appendChild(st);
function apply(k) { document.documentElement.setAttribute("data-color", C[k] ? k : "bleu"); }
apply(localStorage.getItem("color"));
function sw() { return typeof L !== "undefined" && L === "sw"; }
function choose() {
  $x("sheetTitle").textContent = sw() ? "Rangi" : "Couleur";
  $x("sheetBody").innerHTML = Object.keys(C).map(function (k) {
    var c = C[k], on = document.documentElement.getAttribute("data-color") === k;
    return '<button type="button" data-col="' + k + '" style="display:block;width:100%;margin:0 0 8px;padding:14px;font-size:15px;font-weight:700;color:#fff;border:0;border-radius:12px;background:linear-gradient(135deg,' +
      c[2] + "," + c[3] + ')">' + (on ? "✓ " : "") + c[sw() ? 1 : 0] + "</button>";
  }).join("");
  $x("sheet").classList.remove("hidden");
}
function start() {
  var pm = $x("pmenu");
  if (!pm || !$x("sheetBody")) { return false; }
  function add() {
    var out = pm.querySelector("button.out");
    if (!out || pm.dataset.mode !== "shop" || pm.querySelector("[data-xc]")) { return; }
    out.insertAdjacentHTML("beforebegin", '<button type="button" data-xc="color" style="display:none">' + (sw() ? "Rangi ya duka" : "Couleur de ma boutique") +
      '</button><button type="button" data-xc="box" style="display:none">' + (sw() ? "Ongeza boksi iliyofunguliwa" : "Ajouter une boîte déjà ouverte") + "</button>");
  }
  new MutationObserver(add).observe(pm, { childList: true });
  add();
  pm.addEventListener("click", function (e) {
    var b = e.target.closest("[data-xc]");
    if (!b) { return; }
    pm.classList.add("hidden");
    if (b.dataset.xc === "color") { choose(); }
    else { $x("sheet").classList.add("hidden"); if (window.dukyoPremiers) { window.dukyoPremiers(); } }
  });
  $x("sheetBody").addEventListener("click", function (e) {
    var b = e.target.closest("[data-col]");
    if (!b) { return; }
    localStorage.setItem("color", b.dataset.col); apply(b.dataset.col); choose();
  });
  return true;
}
/* le menu est créé par d'autres scripts : on attend qu'il existe */
if (!start()) { var n = 0, t = setInterval(function () { if (start() || ++n > 80) { clearInterval(t); } }, 250); }
})();
