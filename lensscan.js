(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };
if (typeof db === "undefined") { return; }

/* Lens - scan du QR d'une fiche (caméra ou photo importée). BarcodeDetector (Chrome Android) ou jsQR en secours. */
var JSQR_URL = "https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js";
var RE = /^DKLENS1:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;
var TX = {
  fr: { title: "Scanner une fiche", hint: "Place le QR de la fiche dans le cadre.", cancel: "Annuler", close: "Fermer", retry: "Scanner encore",
        nocam: "Caméra indisponible. Utilise « Importer une photo ».", imp: "Importer une photo", bad: "Ce QR n'est pas une fiche Dukyo Lens.",
        nofound: "QR non trouvé sur la photo. Réessaie, plus près et bien éclairé.", checking: "Vérification…",
        fiche_inconnue: "Cette fiche n'existe pas ou n'est pas à ta boutique.", abonnement_expire: "Ton abonnement est expiré.",
        fiche_deja_utilisee: "Cette fiche est déjà utilisée.", fiche_verrouillee: "Cette fiche est déjà ouverte. Réessaie dans 30 minutes.",
        ok: "Fiche acceptée.", okmore: "La saisie des lignes arrive à l'étape suivante.", err: "Erreur : ", nolib: "Lecteur de QR indisponible. Vérifie Internet." },
  sw: { title: "Skani karatasi", hint: "Weka QR ya karatasi kwenye fremu.", cancel: "Ghairi", close: "Funga", retry: "Skani tena",
        nocam: "Kamera haipatikani. Tumia « Leta picha ».", imp: "Leta picha", bad: "QR hii si karatasi ya Dukyo Lens.",
        nofound: "QR haijapatikana kwenye picha. Jaribu tena, karibu zaidi na penye mwanga.", checking: "Inakagua…",
        fiche_inconnue: "Karatasi hii haipo au si ya duka lako.", abonnement_expire: "Usajili wako umeisha.",
        fiche_deja_utilisee: "Karatasi hii imeshatumika.", fiche_verrouillee: "Karatasi hii imeshafunguliwa. Jaribu tena baada ya dakika 30.",
        ok: "Karatasi imekubaliwa.", okmore: "Kuingiza mistari kunakuja hatua inayofuata.", err: "Hitilafu: ", nolib: "Kisomaji cha QR hakipatikani. Angalia Internet." }
};
function X(k) { return (typeof L !== "undefined" && TX[L] && TX[L][k]) || TX.fr[k] || k; }

var stream = null, timer = null, busy = false, opening = false, detector = null;

function loadJsQR() {
  return new Promise(function (ok, ko) {
    if (window.jsQR) { return ok(); }
    var s = document.createElement("script");
    s.src = JSQR_URL; s.onload = ok; s.onerror = function () { ko(new Error("nolib")); };
    document.head.appendChild(s);
  });
}
async function readCanvas(cv) {
  if (detector) { var r = await detector.detect(cv); return r && r.length ? r[0].rawValue : ""; }
  var d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height);
  var q = window.jsQR(d.data, d.width, d.height);
  return q ? q.data : "";
}
async function initReader() {
  detector = null;
  if (window.BarcodeDetector) {
    try { detector = new window.BarcodeDetector({ formats: ["qr_code"] }); return; } catch (e) { detector = null; }
  }
  await loadJsQR();
}

function panel() { return $x("lensScanPanel"); }
function say(t, bad) { var m = $x("lensScanMsg"); if (m) { m.textContent = t || ""; m.style.color = bad ? "#ff8080" : "inherit"; } }
function stopCam() {
  if (timer) { clearInterval(timer); timer = null; }
  if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
}
function closePanel() { stopCam(); var p = panel(); if (p) { p.remove(); } }

function start(opts) {
  if (panel()) { return; }
  busy = false; opening = false;
  document.body.insertAdjacentHTML("beforeend",
    '<div id="lensScanPanel" style="position:fixed;inset:0;z-index:99999;overflow:auto;padding:16px;background:var(--bg,#111826);color:var(--text,#fff)">' +
    "<h2>" + X("title") + '</h2><div id="lensScanBody"></div><p id="lensScanMsg" style="margin:12px 0"></p>' +
    '<label id="lensScanImpLbl" style="display:block;text-align:center;padding:14px;border:1px solid #888;border-radius:8px;margin-bottom:10px">' + X("imp") +
    '<input id="lensScanImport" type="file" accept="image/*" style="display:none"></label>' +
    '<button type="button" id="lensScanCancel" style="width:100%;padding:14px">' + X("cancel") + "</button></div>");
  if (!(opts && opts.noCam)) { openCam(); }
}

async function openCam() {
  var body = $x("lensScanBody");
  try { await initReader(); } catch (e) { say(X("nolib"), true); return; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
  } catch (e) { body.innerHTML = "<p>" + X("nocam") + "</p>"; return; }
  if (!panel()) { stopCam(); return; }
  body.innerHTML = '<video id="lensScanVideo" playsinline muted autoplay style="width:100%;max-height:60vh;background:#000;border-radius:12px"></video><p>' + X("hint") + "</p>";
  var v = $x("lensScanVideo");
  v.srcObject = stream;
  try { await v.play(); } catch (e) { /* lecture déjà active */ }
  var cv = document.createElement("canvas");
  timer = setInterval(async function () {
    if (busy || opening || !v.videoWidth) { return; }
    busy = true;
    try {
      cv.width = v.videoWidth; cv.height = v.videoHeight;
      cv.getContext("2d").drawImage(v, 0, 0);
      var txt = await readCanvas(cv);
      if (txt) { await handle(txt, await blobOf(cv)); }
    } catch (e) { /* image illisible : on continue */ }
    busy = false;
  }, 300);
}

async function onFile(e) {
  var f = e.target.files && e.target.files[0];
  e.target.value = "";
  processFile(f);
}
async function processFile(f) {
  if (!f || opening) { return; }
  busy = true;
  try {
    await initReader();
    var bmp = await createImageBitmap(f), k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height)), cv = document.createElement("canvas");
    cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
    cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
    var txt = await readCanvas(cv);
    if (txt) { await handle(txt, f); } else { say(X("nofound"), true); }
  } catch (err) { say(X("nofound"), true); }
  busy = false;
}

function blobOf(cv) {
  return new Promise(function (ok) { try { cv.toBlob(function (b) { ok(b); }, "image/jpeg", 0.92); } catch (e) { ok(null); } });
}

async function handle(txt, photo) {
  if (opening) { return; }
  var m = RE.exec(String(txt).trim());
  if (!m) { say(X("bad"), true); return; }
  opening = true;
  stopCam();
  say(X("checking"));
  var r;
  try { r = await db.rpc("lens_open_sheet", { p_sheet: m[1].toLowerCase() }); }
  catch (e) { r = { error: { message: String(e && e.message || e) } }; }
  if (r.error) {
    var msg = String(r.error.message || ""), code = "";
    ["fiche_inconnue", "abonnement_expire", "fiche_deja_utilisee", "fiche_verrouillee"].forEach(function (c) { if (msg.indexOf(c) >= 0) { code = c; } });
    say(code ? X(code) : X("err") + msg, true);
    return endButtons();
  }
  var info = r.data || {};
  if (window.DKLensScan && typeof window.DKLensScan.onOpened === "function") { closePanel(); return window.DKLensScan.onOpened(Object.assign({}, info, { photo: photo || null })); }
  say(X("ok") + " " + X("okmore"));
  endButtons();
}
function endButtons() {
  var il = $x("lensScanImpLbl"); if (il) { il.style.display = "none"; }
  $x("lensScanBody").innerHTML = '<button type="button" id="lensScanAgain" style="width:100%;padding:14px;margin-bottom:10px">' + X("retry") + "</button>";
  var c = $x("lensScanCancel"); if (c) { c.textContent = X("close"); }
}

document.addEventListener("change", function (e) { if (e.target.id === "lensScanImport") { onFile(e); } });
document.addEventListener("click", function (e) {
  if (e.target.closest("#lensScanCancel")) { closePanel(); }
  else if (e.target.closest("#lensScanAgain")) { closePanel(); start(); }
});

window.DKLensScan = { start: start, onOpened: null, importFile: function (f) { start({ noCam: true }); return processFile(f); } };
})();
