/* Dukyo : lecteur de guide intégré (lecture directe, sans PDF). Fichier ajouté, rien d'existant n'est modifié. */
(function () {
  var D = null, ov = null, open = false, cur = "fr", view = "list", idx = 0;

  function L() { return localStorage.getItem("lang") === "sw" ? "sw" : "fr"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* ---------- style ---------- */
  var st = document.createElement("style");
  st.textContent =
    ".gdbtn{display:block;width:100%;margin:0 0 12px;padding:13px 16px;border-radius:14px;border:1.5px solid var(--accent);background:transparent;color:var(--accent);font:700 16px/1.2 inherit;font-family:inherit;cursor:pointer}" +
    "#gdOv{position:fixed;inset:0;z-index:9999;background:var(--bg);color:var(--text);overflow-y:auto;-webkit-overflow-scrolling:touch;display:none;font-family:inherit}" +
    "#gdOv.on{display:block}" +
    ".gdTop{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--bg);border-bottom:1px solid var(--border)}" +
    ".gdTop button{font-family:inherit;cursor:pointer}" +
    ".gdBack{border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:12px;padding:8px 12px;font-weight:700;font-size:15px}" +
    ".gdT{flex:1;font-weight:800;font-size:16px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".gdLg{display:flex;gap:4px}.gdLg button{border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:10px;padding:7px 10px;font-weight:700;font-size:14px}" +
    ".gdLg button.on{background:var(--accent);color:var(--accent-text);border-color:var(--accent)}" +
    ".gdBody{max-width:560px;margin:0 auto;padding:16px 16px 40px}" +
    ".gdBody h2{margin:4px 0 6px;font-size:22px}.gdBody .gdSub{color:var(--muted);margin:0 0 16px;line-height:1.45}" +
    ".gdItem{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:0 0 10px;padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--card);color:var(--text);font:600 16px/1.3 inherit;font-family:inherit;cursor:pointer}" +
    ".gdItem .n{flex:none;width:28px;height:28px;border-radius:50%;background:var(--accent);color:var(--accent-text);font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center}" +
    ".gdItem .a{margin-left:auto;color:var(--muted)}" +
    ".gdPh{margin:14px auto;max-width:300px;border:6px solid #131a2c;border-radius:26px;overflow:hidden;background:#131a2c;box-shadow:0 8px 24px rgba(0,0,0,.25)}" +
    ".gdPh img{display:block;width:100%;height:auto;background:#fff}" +
    ".gdSt{display:flex;gap:10px;margin:0 0 12px;line-height:1.45;font-size:16px}" +
    ".gdSt .n{flex:none;width:26px;height:26px;border-radius:50%;background:#ff6a00;color:#fff;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center;margin-top:1px}" +
    ".gdTip{margin:16px 0;padding:12px 14px;border-left:4px solid var(--accent);background:var(--card);border-radius:10px;line-height:1.45}" +
    ".gdNav{display:flex;gap:10px;margin-top:20px}.gdNav button{flex:1;padding:13px;border-radius:14px;border:1px solid var(--border);background:var(--card);color:var(--text);font-weight:700;font-size:15px;font-family:inherit;cursor:pointer}" +
    ".gdNav button.p{background:var(--accent);color:var(--accent-text);border-color:var(--accent)}" +
    ".gdFq{margin:0 0 10px;border:1px solid var(--border);border-radius:14px;background:var(--card);padding:12px 14px}.gdFq b{display:block;margin-bottom:4px}.gdFq p{margin:0;line-height:1.45}";
  document.head.appendChild(st);

  /* ---------- chargement des données (une seule fois, à la première ouverture) ---------- */
  function charger(cb, ko) {
    if (window.GUIDE_DATA) { D = window.GUIDE_DATA; return cb(); }
    var s = document.createElement("script");
    s.src = "guide-data.js?v=1";
    s.onload = function () { D = window.GUIDE_DATA; cb(); };
    s.onerror = ko;
    document.head.appendChild(s);
  }

  /* ---------- affichage ---------- */
  function ui() { return D[cur].ui; }
  function render() {
    var u = ui(), g = D[cur], h = "", title = u.title;
    h += '<div class="gdTop"><button class="gdBack" type="button" data-g="back">' + (view === "list" ? "✕" : "←") + "</button>";
    h += '<div class="gdT" id="gdT"></div>';
    h += '<div class="gdLg"><button type="button" data-g="fr" class="' + (cur === "fr" ? "on" : "") + '">FR</button><button type="button" data-g="sw" class="' + (cur === "sw" ? "on" : "") + '">SW</button></div></div>';
    h += '<div class="gdBody">';
    if (view === "list") {
      h += "<h2>" + esc(u.title) + "</h2><p class=\"gdSub\">" + esc(u.sub) + "</p>";
      h += '<button class="gdItem" type="button" data-g="quick"><span class="n">★</span><span>' + esc(u.quick) + '</span><span class="a">›</span></button>';
      g.chapters.forEach(function (c, i) {
        h += '<button class="gdItem" type="button" data-g="ch" data-i="' + i + '"><span class="n">' + (i + 1) + "</span><span>" + esc(c.t) + '</span><span class="a">›</span></button>';
      });
      h += '<button class="gdItem" type="button" data-g="faq"><span class="n">?</span><span>' + esc(u.faq) + '</span><span class="a">›</span></button>';
    } else if (view === "quick") {
      title = u.quick;
      h += "<h2>" + esc(u.quick) + "</h2>";
      u.qs.forEach(function (q, i) { h += '<div class="gdSt"><span class="n">' + (i + 1) + "</span><div>" + esc(q) + "</div></div>"; });
    } else if (view === "faq") {
      title = u.faq;
      h += "<h2>" + esc(u.faq) + "</h2>";
      g.faq.forEach(function (f) { h += '<div class="gdFq"><b>' + esc(f.q) + "</b><p>" + esc(f.a) + "</p></div>"; });
    } else {
      var c = g.chapters[idx]; title = (idx + 1) + ". " + c.t;
      h += "<h2>" + esc(c.t) + "</h2><p class=\"gdSub\">" + esc(c.intro) + "</p>";
      c.img.forEach(function (n) { h += '<div class="gdPh"><img loading="lazy" alt="" src="gd-' + cur + "-" + n + '.webp?v=1"></div>'; });
      c.steps.forEach(function (s, i) { h += '<div class="gdSt"><span class="n">' + (i + 1) + "</span><div>" + esc(s) + "</div></div>"; });
      h += '<div class="gdTip"><b>' + esc(u.tip) + " :</b> " + esc(c.tip) + "</div>";
      h += '<div class="gdNav">';
      h += idx > 0 ? '<button type="button" data-g="prev">' + esc(u.prev) + "</button>" : "";
      h += idx < g.chapters.length - 1 ? '<button type="button" class="p" data-g="next">' + esc(u.next) + "</button>" : '<button type="button" class="p" data-g="list">' + esc(u.back) + "</button>";
      h += "</div>";
    }
    h += "</div>";
    ov.innerHTML = h;
    ov.querySelector("#gdT").textContent = title;
    ov.scrollTop = 0;
  }

  function fermer() { if (!open) { return; } open = false; ov.classList.remove("on"); document.body.style.overflow = ""; }

  function ouvrir() {
    if (!ov) {
      ov = document.createElement("div"); ov.id = "gdOv";
      ov.addEventListener("click", function (e) {
        var b = e.target.closest("[data-g]"); if (!b) { return; }
        var k = b.getAttribute("data-g");
        if (k === "fr" || k === "sw") { cur = k; render(); return; }
        if (k === "back") { if (view === "list") { history.back(); } else { view = "list"; render(); } return; }
        if (k === "ch") { idx = +b.getAttribute("data-i"); view = "ch"; }
        else if (k === "prev") { idx--; }
        else if (k === "next") { idx++; }
        else if (k === "list") { view = "list"; }
        else { view = k; }
        render();
      });
      document.body.appendChild(ov);
    }
    cur = L(); view = "list";
    ov.innerHTML = '<div class="gdBody"><p class="gdSub">' + (cur === "sw" ? "Inapakia…" : "Chargement…") + "</p></div>";
    open = true; ov.classList.add("on"); document.body.style.overflow = "hidden";
    try { history.pushState({ gd: 1 }, ""); } catch (e) {}
    charger(render, function () {
      ov.innerHTML = '<div class="gdBody"><p class="gdSub">' + (cur === "sw" ? "Imeshindwa kupakia mwongozo. Angalia connexion yako." : "Impossible de charger le guide. Vérifie ta connexion.") + '</p><button class="gdItem" type="button" data-g="back">✕</button></div>';
    });
  }
  window.addEventListener("popstate", function () { if (open) { fermer(); } });

  /* ---------- boutons sur la page d'inscription et la page de bienvenue ---------- */
  var btns = [];
  function label() { var l = L(); btns.forEach(function (b) { b.textContent = l === "sw" ? "📖 Soma mwongozo" : "📖 Lire le guide"; }); }
  function ajouter(avant) {
    if (!avant || avant.previousElementSibling && avant.previousElementSibling.className === "gdbtn") { return; }
    var b = document.createElement("button");
    b.type = "button"; b.className = "gdbtn"; b.addEventListener("click", ouvrir);
    avant.parentNode.insertBefore(b, avant); btns.push(b); label();
  }
  function init() {
    ajouter(document.querySelector('#insc button.main[onclick^="inscrire2"]'));
    ajouter(document.querySelector('#bienvenue button.main[onclick^="allerApp"]'));
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
