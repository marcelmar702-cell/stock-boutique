(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
/* petits ronds : une ou deux couleurs ; le premier est le bleu de départ */
var DOTS = [["#1f5eff"], ["#147a46"], ["#6d3bd1"], ["#1c1c1e"], ["#c62828"], ["#c2410c"], ["#c0266d"], ["#0e7490"], ["#92400e"], ["#475569"],
  ["#1f5eff", "#1f9d6b"], ["#6d28d9", "#c0266d"], ["#1d4ed8", "#0e7490"], ["#c62828", "#c2410c"], ["#147a46", "#0e7490"], ["#1c1c1e", "#1d4ed8"], ["#c0266d", "#c2410c"], ["#4338ca", "#7e22ce"]];
var st = document.createElement("style"); document.head.appendChild(st);
var cur = null;
try { cur = JSON.parse(localStorage.getItem("color")); } catch (e) { cur = null; }
if (!cur || !/^#[0-9a-f]{6}$/i.test(cur[0])) { cur = null; }

/* assombrit (mode clair) ou éclaircit (mode sombre) pour que le texte reste lisible */
function lum(c) {
  var v = [1, 3, 5].map(function (i) { var x = parseInt(c.substr(i, 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
function mix(c, to, t) {
  return "#" + [1, 3, 5].map(function (i) { var x = parseInt(c.substr(i, 2), 16); return ("0" + Math.round(x + (to - x) * t).toString(16)).slice(-2); }).join("");
}
function readable(c, dark) {
  for (var i = 0; i < 20; i++) {
    if (dark ? lum(c) >= 0.3 : lum(c) <= 0.18) { break; }
    c = mix(c, dark ? 255 : 0, 0.1);
  }
  return c;
}
function apply() {
  if (!cur) { st.textContent = ""; return; }
  function vars(dark) {
    var a = readable(cur[0], dark), b = readable(cur[1] || cur[0], dark);
    return "{--accent:" + a + ";--accent2:" + a + ";--accent-b:" + b + "}";
  }
  st.textContent = ":root:root" + vars(false) + ':root:root[data-theme="dark"]' + vars(true) +
    "button.main{background:linear-gradient(135deg,var(--accent),var(--accent-b))!important}";
}
function save(v) {
  cur = v;
  if (v) { localStorage.setItem("color", JSON.stringify(v)); } else { localStorage.removeItem("color"); }
  apply();
}
apply();

function sw() { return typeof L !== "undefined" && L === "sw"; }
function back(c) { return c[1] ? "linear-gradient(135deg," + c[0] + "," + c[1] + ")" : c[0]; }

/* grand tableau : de gauche à droite la couleur, de haut en bas du clair au foncé */
function hex(p) {
  var h = p.x * 360, l = 0.82 - p.y * 0.74, a = 0.85 * Math.min(l, 1 - l);
  return "#" + [0, 8, 4].map(function (n) {
    var k = (n + h / 30) % 12, v = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return ("0" + Math.round(v * 255).toString(16)).slice(-2);
  }).join("");
}
function picker(box) {
  var pts = [{ x: 0.62, y: 0.43 }, { x: 0.43, y: 0.6 }], two = true, move = -1;
  var hues = [0, 60, 120, 180, 240, 300, 360].map(function (h) { return "hsl(" + h + ",85%,45%)"; }).join(",");
  box.innerHTML = '<p class="hint">' + (sw() ? "Sogeza duara 1 na 2." : "Faites glisser les ronds 1 et 2.") + "</p>" +
    '<div id="dkF" style="position:relative;height:220px;border-radius:12px;touch-action:none;background:linear-gradient(to bottom,rgba(255,255,255,.75),rgba(255,255,255,0) 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.85)),linear-gradient(to right,' + hues + ')"></div>' +
    '<label style="display:block;margin:10px 0"><input type="checkbox" id="dkTwo" checked> ' + (sw() ? "Rangi mbili (mchanganyiko)" : "Dégradé (2 couleurs)") + "</label>";
  var f = box.querySelector("#dkF");
  pts.forEach(function (p, i) {
    f.insertAdjacentHTML("beforeend", '<span style="position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 4px #000;color:#fff;font:700 14px/30px sans-serif;text-align:center">' + (i + 1) + "</span>");
  });
  function paint() {
    Array.prototype.forEach.call(f.children, function (s, i) {
      s.style.left = pts[i].x * 100 + "%"; s.style.top = pts[i].y * 100 + "%"; s.style.background = hex(pts[i]);
      s.style.display = i === 1 && !two ? "none" : "block";
    });
  }
  function at(e) {
    var r = f.getBoundingClientRect();
    return { x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) };
  }
  function set() { save(two ? [hex(pts[0]), hex(pts[1])] : [hex(pts[0])]); paint(); }
  f.addEventListener("pointerdown", function (e) {
    var p = at(e), d = pts.map(function (q) { return Math.hypot(q.x - p.x, q.y - p.y); });
    move = two && d[1] < d[0] ? 1 : 0;
    pts[move] = p; f.setPointerCapture(e.pointerId); set();
  });
  f.addEventListener("pointermove", function (e) { if (move >= 0) { pts[move] = at(e); set(); } });
  f.addEventListener("pointerup", function () { move = -1; });
  f.addEventListener("pointercancel", function () { move = -1; });
  box.querySelector("#dkTwo").addEventListener("change", function (e) { two = e.target.checked; set(); });
  paint();
}
function colors(body) {
  var d = document.createElement("div");
  d.id = "dkCol";
  d.innerHTML = "<h3>" + (sw() ? "Rangi" : "Couleur") + '</h3><div style="display:flex;gap:6px;overflow-x:auto;padding:4px 2px">' +
    DOTS.map(function (c, i) {
      return '<button type="button" data-dot="' + i + '" aria-label="' + (sw() ? "Rangi " : "Couleur ") + (i + 1) + '" style="flex:0 0 28px;width:28px;height:28px;min-height:0;padding:0;border:2px solid var(--border);border-radius:50%;background:' + back(c) + '"></button>';
    }).join("") + '</div><button type="button" id="dkMore" style="margin:10px 0">' + (sw() ? "Chagua rangi yako" : "Personnaliser") + '</button><div id="dkPick"></div>';
  d.addEventListener("click", function (e) {
    var b = e.target.closest("[data-dot]");
    if (b) { var i = Number(b.dataset.dot); save(i ? DOTS[i] : null); return; }
    if (e.target.closest("#dkMore")) {
      var p = d.querySelector("#dkPick");
      if (p.firstChild) { p.innerHTML = ""; } else { picker(p); }
    }
  });
  body.appendChild(d);
}

/* les ronds apparaissent dans « Mon profil » (boutique) et « Paramètres » (propriétaire) */
var page = "";
document.addEventListener("click", function (e) {
  if (!e.target.closest) { return; }
  var b = e.target.closest("[data-xm]");
  if (b) { page = b.dataset.xm; }
  else if (e.target.closest("#sheetBack,[data-xw],[data-xo],[data-xc]")) { page = ""; }
}, true);
function fill() {
  var body = $x("sheetBody");
  if ($x("dkCol")) { return; }
  if ((page === "profile" && $x("pfRes")) || (page === "osettings" && body.textContent.trim().length > 1)) { colors(body); }
}
function start() {
  var pm = $x("pmenu"), body = $x("sheetBody");
  if (!pm || !body) { return false; }
  function add() {
    var out = pm.querySelector("button.out");
    if (!out || pm.dataset.mode !== "shop" || pm.querySelector("[data-xc]")) { return; }
    out.insertAdjacentHTML("beforebegin", '<button type="button" data-xc="box" style="display:none">' + (sw() ? "Ongeza boksi iliyofunguliwa" : "Ajouter une boîte déjà ouverte") + "</button>");
  }
  new MutationObserver(add).observe(pm, { childList: true });
  add();
  pm.addEventListener("click", function (e) {
    if (!e.target.closest("[data-xc]")) { return; }
    pm.classList.add("hidden"); $x("sheet").classList.add("hidden");
    if (window.dukyoPremiers) { window.dukyoPremiers(); }
  });
  new MutationObserver(fill).observe(body, { childList: true });
  return true;
}
/* le menu est créé par d'autres scripts : on attend qu'il existe */
if (!start()) { var n = 0, t = setInterval(function () { if (start() || ++n > 80) { clearInterval(t); } }, 250); }
})();
