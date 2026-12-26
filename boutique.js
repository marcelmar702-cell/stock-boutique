(function () {
"use strict";
var $x = function (id) { return document.getElementById(id); };

var st = document.createElement("style");
st.textContent = [
".tabs,#pProd,#pDet,#pVen{display:none!important}",
"#app>button.link{display:none!important}",
"body.hasbar2{padding-bottom:0!important}",
"body.hasbar2 .card{padding-bottom:104px}",
".hint{font-size:13px;color:var(--muted);margin:6px 0;line-height:1.45}",
".stat:last-child:nth-child(odd){grid-column:span 2}",
".grp{margin-top:12px;padding:12px;background:var(--field);border:1px solid var(--border);border-radius:14px;animation:fadeUp .4s ease both}",
".grp h4{margin:0;display:flex;justify-content:space-between;gap:8px;font-size:16px;word-break:break-word}",
".lot{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--border);font-size:14px;margin-top:8px}",
".lot small{color:var(--muted)}",
".sirene{display:flex;gap:14px;align-items:center;padding:14px;margin-top:12px;border-radius:14px;background:var(--field);border:2px solid #ff2a2a;animation:bordR 1.2s ease-in-out infinite}",
".lamp{flex:none;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffb3b3,#ff1a1a 55%,#8f0000);animation:lampR 1.2s ease-in-out infinite}",
"@keyframes lampR{0%,100%{box-shadow:0 0 22px 8px rgba(255,26,26,.7);filter:brightness(1.15)}50%{box-shadow:0 0 3px 1px rgba(255,26,26,.12);filter:brightness(.5)}}",
"@keyframes bordR{0%,100%{border-color:#ff2a2a}50%{border-color:rgba(255,42,42,.2)}}",
"button.danger{background:linear-gradient(135deg,#d62020,#ff5a1f)!important;box-shadow:0 6px 18px rgba(214,32,32,.3)!important}",
".okmsg{margin-top:12px;padding:12px;border-radius:12px;background:var(--field);border-left:5px solid var(--ok);font-size:14px}",
".lowmsg{margin-top:10px;padding:10px;border-radius:12px;background:var(--field);border-left:5px solid var(--warn);font-size:14px}",
".tblw{overflow-x:auto;margin-top:10px}",
"table.tbl{width:100%;border-collapse:collapse;font-size:14px;background:var(--field)}",
".tbl th,.tbl td{border:1px solid var(--border);padding:8px;text-align:left;vertical-align:top}",
".tbl th{background:rgba(31,94,255,.14);font-size:13px}",
".tbl tr.exp td{background:rgba(214,32,32,.18);color:var(--error);font-weight:700}",
".tbl label{display:flex;align-items:center;gap:8px}",
".tbl input[type=checkbox]{width:22px;height:22px;padding:0;margin:0;flex:none}",
".evt{display:flex;gap:6px;margin:10px 0}.evt .tab{font-size:13px}",
".leg{display:flex;gap:14px;font-size:12px;color:var(--muted);margin:6px 0}",
".leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:middle}",
".evsvg{width:100%;height:auto;display:block}",
".evrow{display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-top:1px solid var(--border);font-size:14px}",
".vrow{display:flex;gap:8px;margin-top:12px}",
".vrow button{flex:1;margin-top:0}",
".vrow button.on{filter:brightness(.7)}",
".vmodal{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px}",
".vbox{width:100%;max-width:380px;background:var(--card,var(--field));border:1px solid var(--border);border-radius:18px;padding:18px}",
".vbox h3{margin:0 0 8px}"
].join("\n");
document.head.appendChild(st);

Object.assign(T.fr, {
bHome:"Accueil", bProd:"Produits", bVen:"Ventes", bDet:"Dettes", bStat:"Stats",
mHome:"Accueil", mProd:"Produits", mVen:"Ventes", mDet:"Dettes", mStat:"Statistiques", mAbo:"Abonnement",
stProd:"Produits", stValue:"Valeur du stock", stSales:"Ventes d’aujourd’hui", stProfit:"Bénéfice d’aujourd’hui", stDebts:"Dettes à recevoir",
alertTitle:"🚨 {n} produit(s) prêt(s) à expirer", alertSub:"Dont {k} déjà expiré(s). Agis vite.",
seeProducts:"Voir ces produits", hide:"Masquer",
thProd:"Produit", thQty:"Quantité", thDays:"Jours restants",
boxes:"{b} boîte(s) de {p} pièces", pcs:"pièces", daysN:"{n} jours", todayWord:"Aujourd’hui", expiredSince:"Expiré depuis {n} jour(s)",
dismissHelp:"Coche la case devant un produit quand il est fini ou retiré : il disparaît de l’alerte.",
confDismiss:"Retirer ce produit de l’alerte ? (Seulement s’il est fini ou retiré.)",
allGood:"✅ Aucune alerte. Tout va bien.", lowMsg:"📉 {n} produit(s) presque fini(s) (5 pièces ou moins)",
recTitle:"Ajouter du stock",
recHelp:"Écris ce que tu as acheté. Si le produit existe déjà, écris le même nom : Dukyo l’ajoute au même produit, avec sa nouvelle date d’expiration.",
fName:"Nom du produit", fKind:"Type de produit (facultatif)", triBy:"Trier par", triAlpha:"Ordre alphabétique (A-Z)", triQty:"Plus grande quantité d’abord", triExp:"Expire le plus proche d’abord", kAll:"Tous les types", firstBtn:"📋 À vendre d’abord", firstTitle:"À vendre d’abord", firstHelp:"Produits dont un lot expire dans 30 jours ou moins. Vends d’abord ce lot-là.", firstNone:"Rien à vendre en urgence. 👍", firstBack:"← Accueil", firstDate:"Date la plus proche :", firstQty:"Pièces de ce lot :", vSearch:"Tape les premières lettres du produit", noMatch:"Aucun produit trouvé", removeTitle:"⚠ À retirer (expirés)", kNone:"Non précisé", kFood:"Alimentaire", kCos:"Cosmétique", kOther:"Autre", toRemove:"À retirer", kindOf:"Type :", fBoxes:"Nombre de boîtes (ou cartons) achetés",
fPieces:"Nombre de pièces dans une boîte (écris 1 si tu achètes à la pièce)",
fBoxPrice:"Prix d’achat d’une boîte entière (FC)", fSell:"Prix de vente d’une pièce (FC)",
fDate:"Date d’expiration (laisse vide si le produit n’expire pas)", addStock:"Ajouter au stock",
sumTxt:"{p} pièces au total · achat : {c} la pièce · bénéfice : {m} par pièce ({r} % du prix de vente)",
sumLoss:"⚠️ Tu vends moins cher que ton achat.", confLoss:"Le prix de vente est plus bas que le prix d’achat. Ajouter quand même ?",
search:"Chercher un produit", sellAt:"Prix de vente : ", perPiece:"la pièce", costPiece:"Achat : ",
confDelLot:"Supprimer ce lot de stock ?",
sProd:"Produit vendu", sQty:"Quantité vendue (pièces)", sPrice:"Prix de vente d’une pièce (FC). Change-le pour faire une remise.",
sellBtn:"Vendre", sTotal:"Total : ", todayTitle:"Ventes d’aujourd’hui", cancelSale:"Annuler",
confCancel:"Annuler cette vente ? Le stock revient.",
noStock:"Stock insuffisant (les produits expirés ne se vendent pas).", chooseP:"Choisis un produit.", badQty:"Écris une quantité et un prix valides.",
noSellable:"Aucun produit à vendre. Ajoute du stock d’abord.",
fClient:"Nom du client", fAmount:"Montant dû (FC)", addDebt:"Ajouter la dette", debtTotal:"À recevoir : ",
dPaid:"Payé", confDelDebt:"Supprimer cette dette ?", needName:"Écris le nom du produit.", badNum:"Vérifie les nombres.",
evo:"Évolution", eDay:"Jours", eWeek:"Semaines", eMonth:"Mois", eSales:"Ventes", eProfit:"Bénéfice", eMargin:"Marge",
eNowDay:"Aujourd’hui", eNowWeek:"Cette semaine", eNowMonth:"Ce mois-ci", eVs:"Comparé à la période d’avant",
eTop:"Produits qui rapportent le plus (30 jours)", eNone:"Pas encore de ventes. Le graphique apparaît après ta première vente.", eList:"Détail",
micName:"🎤 Dire le nom", micPrice:"🎤 Dire le prix total", micListen:"🎤 J’écoute…",
micNone:"Le micro n’est pas disponible sur ce navigateur. Utilise les champs ci-dessous.",
micDenied:"Autorise le micro pour Dukyo, puis réessaie.", micNoSpeech:"Je n’ai rien entendu. Réessaie.",
micErr:"Le micro a échoué ({e}). Réessaie.", micNet:"Pas d’internet : la reconnaissance vocale en a besoin. Vérifie ta connexion.", micNoMic:"Aucun micro détecté sur ce téléphone.", micLang:"Ce téléphone ne comprend pas cette langue vocale. Utilise les champs ci-dessous.", micBusy:"Le micro est déjà utilisé par une autre application. Ferme-la puis réessaie.", lAll:"Tous", micLetter:"Produits qui commencent par « {t} ». Touche le bon dans la liste.", micNoLetter:"Aucun produit ne commence par « {t} ».", gBtn:"🎤 Remplir en parlant", gBtnDate:"🎤 Dire la date", gListen:"🎤 J’écoute… (touche pour arrêter)", gName:"Dis le nom du produit.", gBoxes:"Combien de boîtes ?", gPieces:"Combien de pièces dans une boîte ?", gBoxPrice:"Prix d’achat d’une boîte ?", gSell:"Prix de vente d’une pièce ?", gDate:"Date d’expiration ? (dis « pas de date » si le produit n’expire pas)", gOk:"Compris : {t}.", gBad:"J’ai entendu « {t} ». Je n’ai pas compris, redis.", gNothing:"Je n’ai rien entendu.", gStopped:"J’arrête. Remplis le champ à la main ou touche le micro pour recommencer.", gDone:"Vérifie les champs puis touche « Ajouter au stock ».", gNoDate:"Pas de date d’expiration", micHeard:"Compris : « {t} »",
micNameDigits:"Le nom du produit ne peut pas être fait seulement de chiffres. J’ai entendu : « {t} »",
micNameLetters:"Le nom doit contenir seulement des lettres. J’ai entendu : « {t} »",
micPriceBad:"Dis le prix total en français, par exemple : mille cinq cents. J’ai entendu : « {t} »",
micNoProd:"Aucun produit à vendre ne correspond à « {t} ».",
micMany:"Plusieurs produits correspondent à « {t} ». Touche le bon dans la liste.",
micPickFirst:"Prix noté : {p}. Dis maintenant le nom du produit (ou touche-le dans la liste).",
micNoPrice:"Ce produit n’a pas de prix de vente. Corrige-le dans Produits.",
micNotExact:"{p} ÷ {u} ne donne pas un nombre entier de pièces. Dis à nouveau le prix total.",
cfTitle:"Confirmer la vente", cfProd:"Produit", cfUnit:"Prix d’une pièce", cfQty:"Quantité (total ÷ prix)", cfTotal:"Total", cfBtn:"✔ Confirmer et enregistrer"
});
Object.assign(T.sw, {
bHome:"Accueil", bProd:"Produits", bVen:"Ventes", bDet:"Dettes", bStat:"Stats",
mHome:"Accueil", mProd:"Produits", mVen:"Ventes", mDet:"Dettes", mStat:"Statistiques", mAbo:"Abonnement",
stProd:"Produits", stValue:"Valeur ya stock", stSales:"Ventes ya leo", stProfit:"Faida ya leo", stDebts:"Dettes za kupokea",
alertTitle:"🚨 Produits {n} zinakaribia kuisha", alertSub:"{k} zimeisha tayari. Fanya haraka.",
seeProducts:"Ona produits hizi", hide:"Ficha",
thProd:"Produit", thQty:"Idadi", thDays:"Siku zimebaki",
boxes:"Boîtes {b} za pièces {p}", pcs:"pièces", daysN:"Siku {n}", todayWord:"Leo", expiredSince:"Imeisha tangu siku {n}",
dismissHelp:"Weka kalama mbele ya produit ikiisha au ikiondolewa : inatoka kwenye alerte.",
confDismiss:"Kuondoa produit hii kwenye alerte ? (Kama imeisha au imeondolewa tu.)",
allGood:"✅ Hakuna alerte. Kila kitu kiko sawa.", lowMsg:"📉 Produits {n} karibu kuisha (pièces 5 au chini)",
recTitle:"Ongeza stock",
recHelp:"Andika ulichonunua. Kama produit ipo tayari, andika jina ile ile : Dukyo inaiongeza kwenye produit ile ile, na date mpya ya expiration.",
fName:"Jina ya produit", fKind:"Aina ya produit (si unataka)", triBy:"Panga kwa", triAlpha:"Alfabeti (A-Z)", triQty:"Wingi kwanza", triExp:"Inayoisha karibu kwanza", kAll:"Aina zote", firstBtn:"📋 Za kuuzisha kwanza", firstTitle:"Za kuuzisha kwanza", firstHelp:"Produits zenye lot inayoisha ndani ya siku 30 au chini. Uzisha lot hiyo kwanza.", firstNone:"Hakuna cha haraka. 👍", firstBack:"← Accueil", firstDate:"Tarehe ya karibu :", firstQty:"Pièces za lot hii :", vSearch:"Andika herufi za kwanza za produit", noMatch:"Hakuna produit iliyopatikana", removeTitle:"⚠ Ondoa (zimeisha)", kNone:"Haijaainishwa", kFood:"Chakula", kCos:"Vipodozi", kOther:"Nyingine", toRemove:"Ondoa", kindOf:"Aina :", fBoxes:"Idadi ya boîtes (au cartons) ulizonunua",
fPieces:"Idadi ya pièces kwenye boîte moja (andika 1 kama unanunua pièce moja moja)",
fBoxPrice:"Bei ya kununua boîte moja nzima (FC)", fSell:"Bei ya kuuzisha pièce moja (FC)",
fDate:"Date ya expiration (acha wazi kama produit haiishi)", addStock:"Ongeza kwenye stock",
sumTxt:"{p} pièces zote · kununua : {c} pièce moja · faida : {m} kwa pièce ({r} % ya bei ya kuuzisha)",
sumLoss:"⚠️ Unauzisha bei ndogo kuliko ya kununua.", confLoss:"Bei ya kuuzisha ni ndogo kuliko ya kununua. Kuongeza hata hivyo ?",
search:"Tafuta produit", sellAt:"Bei ya kuuzisha : ", perPiece:"pièce moja", costPiece:"Kununua : ",
confDelLot:"Kufuta lot hii ya stock ?",
sProd:"Produit iliyouzishwa", sQty:"Idadi iliyouzishwa (pièces)", sPrice:"Bei ya kuuzisha pièce moja (FC). Ibadilishe kwa remise.",
sellBtn:"Uzisha", sTotal:"Jumla : ", todayTitle:"Ventes ya leo", cancelSale:"Ghairi",
confCancel:"Kughairi vente hii ? Stock inarudi.",
noStock:"Stock haitoshi (produits zilizoisha hazinauzishwa).", chooseP:"Chagua produit.", badQty:"Andika idadi na bei sahihi.",
noSellable:"Hakuna produit ya kuuzisha. Ongeza stock kwanza.",
fClient:"Jina ya client", fAmount:"Kiasi anachodaiwa (FC)", addDebt:"Ongeza dette", debtTotal:"Za kupokea : ",
dPaid:"Amelipa", confDelDebt:"Kufuta dette hii ?", needName:"Andika jina ya produit.", badNum:"Angalia ma nombre.",
evo:"Maendeleo", eDay:"Siku", eWeek:"Semaines", eMonth:"Mois", eSales:"Ventes", eProfit:"Faida", eMargin:"Marge",
eNowDay:"Leo", eNowWeek:"Semaine hii", eNowMonth:"Mois huu", eVs:"Ukilinganisha na période ya kabla",
eTop:"Produits zinazoleta faida zaidi (siku 30)", eNone:"Hakuna ventes bado. Graphique inaonekana baada ya vente ya kwanza.", eList:"Maelezo",
micName:"🎤 Sema jina", micPrice:"🎤 Sema bei jumla", micListen:"🎤 Nasikiliza…",
micNone:"Mikrofoni haipatikani kwenye browser hii. Tumia sehemu zilizo hapa chini.",
micDenied:"Ruhusu mikrofoni kwa Dukyo, kisha ujaribu tena.", micNoSpeech:"Sikusikia kitu. Jaribu tena.",
micErr:"Mikrofoni imeshindwa ({e}). Jaribu tena.", micNet:"Hakuna internet : sauti inahitaji mtandao. Angalia muunganisho.", micNoMic:"Hakuna mikrofoni kwenye simu hii.", micLang:"Simu hii haielewi lugha hii ya sauti. Tumia sehemu zilizo hapa chini.", micBusy:"Mikrofoni inatumiwa na programu nyingine. Ifunge kisha ujaribu tena.", lAll:"Zote", micLetter:"Produits zinazoanza na « {t} ». Gusa sahihi kwenye orodha.", micNoLetter:"Hakuna produit inayoanza na « {t} ».", gBtn:"🎤 Jaza kwa kusema", gBtnDate:"🎤 Sema date", gListen:"🎤 Nasikiliza… (gusa kusimamisha)", gName:"Sema jina ya produit.", gBoxes:"Boîtes ngapi ?", gPieces:"Pièces ngapi kwa boîte moja ?", gBoxPrice:"Bei ya kununua boîte moja ?", gSell:"Bei ya kuuzisha pièce moja ?", gDate:"Date ya expiration ? (sema « pas de date » kama produit haiishi)", gOk:"Nimeelewa : {t}.", gBad:"Nimesikia « {t} ». Sijaelewa, sema tena.", gNothing:"Sikusikia kitu.", gStopped:"Nasimama. Jaza kwa mkono au gusa micro tena.", gDone:"Angalia sehemu kisha gusa « Ongeza kwenye stock ».", gNoDate:"Hakuna date ya expiration", micHeard:"Nimeelewa : « {t} »",
micNameDigits:"Jina la produit haliwezi kuwa namba tu. Nimesikia : « {t} »",
micNameLetters:"Jina liwe na herufi tu. Nimesikia : « {t} »",
micPriceBad:"Sema bei jumla kwa français, mfano : mille cinq cents. Nimesikia : « {t} »",
micNoProd:"Hakuna produit ya kuuzisha inayolingana na « {t} ».",
micMany:"Produits kadhaa zinalingana na « {t} ». Gusa sahihi kwenye orodha.",
micPickFirst:"Bei imeandikwa : {p}. Sasa sema jina la produit (au uchague kwenye orodha).",
micNoPrice:"Produit hii haina bei ya kuuzisha. Irekebishe kwenye Produits.",
micNotExact:"{p} ÷ {u} haitoi idadi kamili ya pièces. Sema tena bei jumla.",
cfTitle:"Thibitisha vente", cfProd:"Produit", cfUnit:"Bei ya pièce moja", cfQty:"Idadi (jumla ÷ bei)", cfTotal:"Jumla", cfBtn:"✔ Thibitisha na uhifadhi"
});

function X(k, v) {
  var s = (T[L] && T[L][k]) || T.fr[k] || k;
  if (v) { for (var i in v) { s = s.replace("{" + i + "}", v[i]); } }
  return s;
}
function norm(s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim(); }
function money(n) { n = Math.round(Number(n) * 100) / 100; return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " FC"; }
function fmt(d) { return d ? d.split("-").reverse().join("/") : "-"; }
function dleft(d) {
  if (!d) { return null; }
  var b = new Date(); b.setHours(0, 0, 0, 0);
  return Math.round((new Date(d + "T00:00:00") - b) / 864e5);
}
function stat(n, k) { return '<div class="stat"><strong>' + n + "</strong><span>" + X(k) + "</span></div>"; }

var anchor = $x("aboBanner") || document.querySelector("#app .entete");
anchor.insertAdjacentHTML("afterend", '<div id="shopView"></div>');
document.body.insertAdjacentHTML("beforeend", '<nav id="shopBar" class="bnav hidden"></nav>');

var P = [], D = [], SL = [], V = "home", showExp = false, mode = localStorage.getItem("evoMode") || "day", srows = [];
var BAR = [
  ["home", "bHome", '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'],
  ["prod", "bProd", '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'],
  ["ven", "bVen", '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h3l2.5 11h10l2-8H7"/>'],
  ["det", "bDet", '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'],
  ["stat", "bStat", '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>']
];

async function load() {
  var a = await db.from("products").select("*").eq("shop_id", shopId);
  P = a.data || [];
  var b = await db.from("debts").select("*").eq("shop_id", shopId).order("created_at", { ascending: false });
  D = b.data || [];
  var t0 = new Date(); t0.setHours(0, 0, 0, 0);
  var c = await db.from("sales").select("*").eq("shop_id", shopId).gte("created_at", t0.toISOString()).order("created_at", { ascending: false });
  SL = c.data || [];
  await loadSetup();
}
async function reload() { await load(); render(); }

/* ---------- Premiers produits (boutique nouvelle) ---------- */
var NEW = false, RESCUE = false;
var PT = {
  fr: { card: "Ajoutez les produits de votre boutique", cardTxt: "Ajoutez les boîtes fermées et aussi les boîtes déjà ouvertes.", go: "Ajouter mes produits",
    title: "Mes premiers produits", note: "Cette page sert seulement au début. Ajoutez tous vos produits, même les boîtes déjà ouvertes. Quand vous avez fini, touchez « J'ai tout ajouté ».",
    full: "Boîtes pleines", rest: "Pièces qui restent dans la boîte ouverte (0 s'il n'y en a pas)", add: "Enregistrer ce produit", done: "J'ai tout ajouté",
    ask: "Avez-vous tout ajouté ?\n\nCette page va disparaître. Vérifiez vos boîtes déjà ouvertes.", badRest: "Les pièces restantes doivent être moins qu'une boîte pleine.",
    total: "Total : ", pcs: " pièces", name: "Produit", back: "Fermer" },
  sw: { card: "Ongeza bidhaa za duka lako", cardTxt: "Ongeza boksi zilizofungwa na pia boksi zilizokwisha funguliwa.", go: "Ongeza bidhaa zangu",
    title: "Bidhaa zangu za kwanza", note: "Ukurasa huu ni wa mwanzo tu. Ongeza bidhaa zako zote, hata boksi zilizofunguliwa. Ukimaliza, gusa « Nimeongeza zote ».",
    full: "Boksi zilizojaa", rest: "Vipande vilivyobaki katika boksi iliyofunguliwa (0 kama haipo)", add: "Hifadhi bidhaa hii", done: "Nimeongeza zote",
    ask: "Umeongeza bidhaa zote?\n\nUkurasa huu utatoweka. Angalia boksi zako zilizofunguliwa.", badRest: "Vipande vilivyobaki lazima viwe chini ya boksi moja.",
    total: "Jumla : ", pcs: " vipande", name: "Bidhaa", back: "Funga" }
};
function PX(k) { return PT[(typeof L !== "undefined" && PT[L]) ? L : "fr"][k]; }
async function loadSetup() {
  /* colonne absente ou erreur : on ne montre rien */
  var r = await db.from("shops").select("setup_done").eq("id", shopId).single();
  NEW = !!(r.data && r.data.setup_done === false);
}
function firstCard() {
  if (!NEW) { return ""; }
  return '<div style="border:2px solid var(--accent);border-radius:14px;padding:14px;margin:10px 0"><h3 style="margin-top:0">' + PX("card") + '</h3><p class="hint">' + PX("cardTxt") +
    '</p><button class="main" type="button" data-s="nav" data-v="prod">' + PX("go") + "</button></div>";
}
function vPremiers() {
  function f(id, label, type, val) {
    return '<label class="lb" for="' + id + '">' + label + '</label><input id="' + id + '" type="' + type + '"' + (type === "number" ? ' inputmode="decimal"' : "") + ' value="' + val + '">';
  }
  var rows = groups().map(function (g) {
    var full = 0, open = 0;
    g.lots.forEach(function (l) { var pc = l.pieces_per_box || 1; full += Math.floor(l.quantity / pc); open += l.quantity % pc; });
    return "<tr><td>" + esc(g.name) + "</td><td>" + full + "</td><td>" + open + "</td><td>" + g.qty + "</td></tr>";
  }).join("");
  return "<h3>" + PX("title") + '</h3><p class="hint">' + PX("note") + "</p>" +
    f("sNom", X("fName"), "text", "") +
    '<label class="lb" for="sType">' + X("fKind") + '</label><select id="sType" class="champ">' + kindOpts("") + "</select>" +
    f("sPieces", X("fPieces"), "number", "1") + f("sBoites", PX("full"), "number", "0") + f("sReste", PX("rest"), "number", "0") +
    f("sPrixBoite", X("fBoxPrice"), "number", "") + f("sPrixVente", X("fSell"), "number", "") + f("sDate", X("fDate"), "date", "") +
    '<p class="hint" id="sResume"></p><button class="main" type="button" data-s="addlot">' + PX("add") + "</button>" +
    '<table style="width:100%;margin-top:18px;font-size:13px;text-align:left"><tr><th>' + PX("name") + "</th><th>" + PX("full") + "</th><th>+</th><th>=</th></tr>" + rows + "</table>" +
    '<button class="main" type="button" data-s="' + (NEW ? "fini" : "fermer") + '">' + PX(NEW ? "done" : "back") + "</button>";
}
/* porte de secours, depuis le menu Profil */
document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest('#shopBar [data-s="nav"]')) { RESCUE = false; } }, true);
window.dukyoPremiers = function () { RESCUE = true; V = "prod"; render(); window.scrollTo(0, 0); };

/* Un produit = un nom. Chaque arrivage avec sa date = un lot du même produit. */
var KINDS = ["food", "cosmetic", "other"];
function kindOpts(sel) {
  var lab = { food: "kFood", cosmetic: "kCos", other: "kOther" };
  return '<option value="">' + X("kNone") + "</option>" + KINDS.map(function (k) {
    return '<option value="' + k + '"' + (sel === k ? " selected" : "") + ">" + X(lab[k]) + "</option>";
  }).join("");
}
var SORT = localStorage.getItem("dukyoSort") || "alpha", FKIND = "";
function firstExp(g) {
  var m = "9999";
  g.lots.forEach(function (l) { if (l.quantity > 0 && l.expiry_date && l.expiry_date < m) { m = l.expiry_date; } });
  return m;
}
function triHtml() {
  return '<label class="lb" for="tri">' + X("triBy") + '</label><select id="tri" class="champ">' +
    [["alpha", "triAlpha"], ["qty", "triQty"], ["exp", "triExp"]].map(function (o) {
      return '<option value="' + o[0] + '"' + (SORT === o[0] ? " selected" : "") + ">" + X(o[1]) + "</option>";
    }).join("") + "</select>";
}
function groups() {
  var m = {}, ks = [];
  P.forEach(function (l) {
    var k = norm(l.name);
    if (!m[k]) { m[k] = { key: k, name: l.name, lots: [], qty: 0, price: 0, last: "", kind: "" }; ks.push(k); }
    var g = m[k];
    g.lots.push(l); g.qty += l.quantity;
    if (l.kind && !g.kind) { g.kind = l.kind; }
    if (String(l.created_at) > g.last) { g.last = String(l.created_at); g.price = Number(l.sell_price); }
  });
  ks.sort();
  var out = ks.map(function (k) {
    var g = m[k];
    g.lots.sort(function (a, b) { return (a.expiry_date || "9999") < (b.expiry_date || "9999") ? -1 : 1; });
    return g;
  });
  return out;
}
/* Vente : le lot qui expire en premier part en premier, un lot expiré ne se vend pas. */
function eligible(g) {
  return g.lots.filter(function (l) { var d = dleft(l.expiry_date); return l.quantity > 0 && (d === null || d >= 0); });
}
function sellable(g) { return eligible(g).reduce(function (a, l) { return a + l.quantity; }, 0); }

function qtyText(l) {
  var q = l.quantity, p = l.pieces_per_box || 1;
  if (p <= 1) { return q + " " + X("pcs"); }
  var b = Math.floor(q / p), r = q % p, s = [];
  if (b > 0) { s.push(X("boxes", { b: b, p: p })); }
  if (r > 0) { s.push(r + " " + X("pcs")); }
  return s.join(" + ") + " <small>(" + q + " " + X("pcs") + ")</small>";
}
function expTag(d) {
  if (d === null) { return ""; }
  if (d < 0) { return ' <span class="rouge">' + X("expiredSince", { n: -d }) + "</span>"; }
  if (d <= 30) { return ' <span class="orange">' + (d === 0 ? X("todayWord") : X("daysN", { n: d })) + "</span>"; }
  return " <small>" + X("daysN", { n: d }) + "</small>";
}

function bar() {
  var h = "";
  BAR.forEach(function (b) {
    h += '<button type="button" data-s="nav" data-v="' + b[0] + '" class="' + (b[0] === V ? "on" : "") + '">' +
      '<span class="ic"><svg viewBox="0 0 24 24">' + b[2] + "</svg></span><span>" + X(b[1]) + "</span></button>";
  });
  $x("shopBar").innerHTML = h;
}

/* ---------- Accueil : alerte d'expiration ---------- */
function risky() {
  return P.filter(function (l) { return l.quantity > 0 && !l.alert_off && l.expiry_date && dleft(l.expiry_date) <= 30; })
    .sort(function (a, b) { return a.expiry_date < b.expiry_date ? -1 : 1; });
}
function alertBlock() {
  var r = risky();
  if (!r.length) { return '<div class="okmsg">' + X("allGood") + "</div>"; }
  var names = {}, expd = {};
  r.forEach(function (l) { var k = norm(l.name); names[k] = 1; if (dleft(l.expiry_date) <= 0) { expd[k] = 1; } });
  var n = Object.keys(names).length, k = Object.keys(expd).length;
  if (!showExp) {
    return '<div class="sirene"><span class="lamp"></span><div><b>' + X("alertTitle", { n: n }) + "</b>" +
      (k ? '<div class="hint" style="margin:2px 0 0">' + X("alertSub", { k: k }) + "</div>" : "") + "</div></div>" +
      '<button class="main danger" type="button" data-s="seeExp">' + X("seeProducts") + "</button>";
  }
  var rows = "";
  r.forEach(function (l) {
    var d = dleft(l.expiry_date);
    var days = d < 0 ? X("expiredSince", { n: -d }) : d === 0 ? X("todayWord") : X("daysN", { n: d });
    rows += '<tr class="' + (d <= 0 ? "exp" : "") + '"><td><label><input type="checkbox" data-s="dismiss" data-id="' + l.id + '">' + esc(l.name) + "</label></td>" +
      "<td>" + qtyText(l) + "</td><td>" + days + "<br><small>" + fmt(l.expiry_date) + "</small></td></tr>";
  });
  return '<div class="sirene"><span class="lamp"></span><div><b>' + X("alertTitle", { n: n }) + "</b></div></div>" +
    '<p class="hint">' + X("dismissHelp") + "</p>" +
    '<div class="tblw"><table class="tbl"><tr><th>' + X("thProd") + "</th><th>" + X("thQty") + "</th><th>" + X("thDays") + "</th></tr>" + rows + "</table></div>" +
    '<button class="link" type="button" data-s="hideExp">' + X("hide") + "</button>";
}
function firstList() {
  var r = [];
  groups().forEach(function (g) {
    var l = eligible(g).filter(function (x) { return !x.alert_off && x.expiry_date && dleft(x.expiry_date) <= 30; })[0];
    if (l) { r.push({ g: g, l: l, d: dleft(l.expiry_date) }); }
  });
  if (FKIND) { r = r.filter(function (a) { return a.g.kind === FKIND; }); }
  r.sort(function (a, b) {
    if (SORT === "qty" && a.l.quantity !== b.l.quantity) { return b.l.quantity - a.l.quantity; }
    if (SORT === "exp" && a.d !== b.d) { return a.d - b.d; }
    return a.g.key < b.g.key ? -1 : a.g.key > b.g.key ? 1 : 0;
  });
  return r;
}
function vFirst() {
  var r = firstList();
  var h = '<button class="link" type="button" data-s="nav" data-v="home">' + X("firstBack") + "</button><h3>" + X("firstTitle") + '</h3><p class="hint">' + X("firstHelp") + "</p>" + triHtml() +
    '<label class="lb" for="fKindF">' + X("fKind") + '</label><select id="fKindF" class="champ"><option value="">' + X("kAll") + "</option>" +
    kindOpts(FKIND).replace('<option value="">' + X("kNone") + "</option>", "") + "</select>";
  if (!r.length) { h += '<div class="okmsg">' + X("firstNone") + "</div>"; }
  r.forEach(function (a) {
    h += '<div class="grp"><h4><span>' + esc(a.g.name) + "</span><span class=\"" + (a.d <= 7 ? "rouge" : "orange") + "\">" + (a.d === 0 ? X("todayWord") : X("daysN", { n: a.d })) + "</span></h4>" +
      '<div class="hint">' + X("firstDate") + " <b>" + fmt(a.l.expiry_date) + "</b><br>" + X("firstQty") + " <b>" + a.l.quantity + " " + X("pcs") + "</b></div></div>";
  });
  return h + expiredHtml();
}
function vHome() {
  var gs = groups(), value = 0, low = 0, sales = 0, gain = 0, owed = 0;
  P.forEach(function (l) { if (l.quantity > 0) { value += l.quantity * Number(l.buy_price); } });
  gs.forEach(function (g) { if (g.qty <= 5) { low++; } });
  SL.forEach(function (s) { sales += Number(s.amount); gain += Number(s.amount) - Number(s.cost || 0); });
  D.forEach(function (d) { if (!d.paid) { owed += Number(d.amount); } });
  var h = '<button class="main" type="button" data-s="nav" data-v="first">' + X("firstBtn") + "</button>" + alertBlock();
  if (low) { h += '<div class="lowmsg">' + X("lowMsg", { n: low }) + "</div>"; }
  h += '<div class="stats">' + stat(gs.length, "stProd") + stat(money(value), "stValue") + stat(money(sales), "stSales") +
    stat(money(gain), "stProfit") + stat(money(owed), "stDebts") + "</div>";
  return firstCard() + h;
}

/* ---------- Produits ---------- */
function listHtml() {
  var f = $x("fProd") ? norm($x("fProd").value) : "", h = "";
  groups().forEach(function (g) {
    if (f && norm(g.name).indexOf(f) < 0) { return; }
    h += '<div class="grp"><h4><span>' + esc(g.name) + "</span><span>" + g.qty + " " + X("pcs") + '</span></h4><div class="hint">' +
      X("sellAt") + money(g.price) + " " + X("perPiece") + "</div>" +
      '<div class="hint">' + X("kindOf") + ' <select class="champ" data-kindg="' + esc(g.key) + '" style="width:auto;display:inline-block">' + kindOpts(g.kind) + "</select></div>";
    g.lots.forEach(function (l) {
      h += '<div class="lot"><span>' + qtyText(l) +
        (l.expiry_date ? "<br><small>" + fmt(l.expiry_date) + "</small>" + expTag(dleft(l.expiry_date)) + (dleft(l.expiry_date) < 0 && l.quantity > 0 ? ' <b class="rouge">⚠ ' + X("toRemove") + "</b>" : "") : "") +
        "<br><small>" + X("costPiece") + money(l.buy_price) + " " + X("perPiece") + '</small></span>' +
        '<button class="small" type="button" data-s="dellot" data-id="' + l.id + '">' + X("suppr") + "</button></div>";
    });
    h += "</div>";
  });
  return h || '<p class="hint">' + X("rien") + "</p>";
}
function resume() {
  var bx = parseInt($x("sBoites").value, 10), pc = parseInt($x("sPieces").value, 10);
  var bp = parseFloat($x("sPrixBoite").value), sp = parseFloat($x("sPrixVente").value), el = $x("sResume");
  var re = $x("sReste"), rest = re ? (parseInt(re.value, 10) || 0) : 0;
  if (re && pc >= 1 && bx >= 0) { el.textContent = PX("total") + (bx * pc + rest) + PX("pcs"); return; }
  if (!(bx >= 1) || !(pc >= 1) || isNaN(bp) || isNaN(sp)) { el.textContent = ""; return; }
  var unit = bp / pc, m = sp - unit, r = sp > 0 ? Math.round(m / sp * 100) : 0;
  el.textContent = X("sumTxt", { p: bx * pc, c: money(unit), m: money(m), r: r }) + (m < 0 ? " " + X("sumLoss") : "");
}
function vProd() {
  if (NEW || RESCUE) { return vPremiers(); }
  var dl = groups().map(function (g) { return '<option value="' + esc(g.name) + '">'; }).join("");
  return "<h3>" + X("recTitle") + '</h3><p class="hint">' + X("recHelp") + "</p>" + voiceStockHtml() +
    '<label class="lb" for="sNom">' + X("fName") + '</label><input id="sNom" list="dlNom" autocomplete="off"><datalist id="dlNom">' + dl + "</datalist>" +
    '<label class="lb" for="sType">' + X("fKind") + '</label><select id="sType" class="champ">' + kindOpts("") + "</select>" +
    '<label class="lb" for="sBoites">' + X("fBoxes") + '</label><input id="sBoites" type="number" inputmode="numeric" value="1">' +
    '<label class="lb" for="sPieces">' + X("fPieces") + '</label><input id="sPieces" type="number" inputmode="numeric" value="1">' +
    '<label class="lb" for="sPrixBoite">' + X("fBoxPrice") + '</label><input id="sPrixBoite" type="number" inputmode="decimal">' +
    '<label class="lb" for="sPrixVente">' + X("fSell") + '</label><input id="sPrixVente" type="number" inputmode="decimal">' +
    '<label class="lb" for="sDate">' + X("fDate") + '</label><input id="sDate" type="date">' +
    '<p class="hint" id="sResume"></p>' +
    '<button class="main" type="button" data-s="addlot">' + X("addStock") + "</button>" +
    '<input id="fProd" style="margin-top:18px" placeholder="' + esc(X("search")) + '"><div id="listProd">' + listHtml() + "</div>";
}
async function addLot() {
  var name = $x("sNom").value.trim();
  if (!name) { return msg(X("needName")); }
  var bx = parseInt($x("sBoites").value, 10), pc = parseInt($x("sPieces").value, 10);
  var bp = parseFloat($x("sPrixBoite").value), sp = parseFloat($x("sPrixVente").value);
  var re = $x("sReste"), rest = re ? Number(re.value || 0) : 0;
  if (!(bx >= 0) || !(pc >= 1) || !(bp >= 0) || !(sp >= 0) || !(rest >= 0) || rest % 1 !== 0 || bx * pc + rest < 1) { return msg(X("badNum")); }
  if (re && rest > 0 && rest >= pc) { return msg(PX("badRest")); }
  var unit = bp / pc, qty = bx * pc + rest, date = $x("sDate").value || null, kind = $x("sType").value || null;
  if (sp < unit && !confirm(X("confLoss"))) { return; }
  var k = norm(name), same = P.filter(function (l) { return norm(l.name) === k; });
  if (same.length) { name = same[0].name; }
  var twin = same.filter(function (l) {
    return (l.expiry_date || null) === date && Math.abs(Number(l.buy_price) - unit) < 0.005 && (l.pieces_per_box || 1) === pc;
  })[0];
  var r;
  if (twin) { var up = { quantity: twin.quantity + qty, sell_price: sp }; if (kind) { up.kind = kind; }
    r = await db.from("products").update(up).eq("id", twin.id); }
  else { r = await db.from("products").insert({ shop_id: shopId, name: name, quantity: qty, expiry_date: date, buy_price: unit, sell_price: sp, pieces_per_box: pc, kind: kind }); }
  if (r.error) { return msg(r.error.message); }
  await reload();
}

/* ---------- Ventes ---------- */
function vSel() {
  var k = $x("vProd") && $x("vProd").value;
  return groups().filter(function (g) { return g.key === k; })[0];
}
function vTotal() {
  var q = parseInt($x("vQte").value, 10) || 0, p = parseFloat($x("vPrix").value) || 0;
  $x("vTotal").textContent = X("sTotal") + money(q * p);
}
function vOpts(ty, q) {
  ty = ty || ""; q = norm(q || "");
  var gs = groups().filter(function (x) {
    return sellable(x) > 0 && (!ty || x.kind === ty) && (!q || (q.length === 1 ? norm(x.name).indexOf(q) === 0 : norm(x.name).indexOf(q) >= 0));
  });
  if (q.length > 1) { gs.sort(function (a, b) { return (norm(a.name).indexOf(q) === 0 ? 0 : 1) - (norm(b.name).indexOf(q) === 0 ? 0 : 1); }); }
  if (!gs.length) { return '<option value="" disabled>' + X("noMatch") + "</option>"; }
  return gs.map(function (x, i) { return '<option value="' + esc(x.key) + '"' + (i === 0 && !(q.length === 1 && gs.length > 1) ? " selected" : "") + ">" + esc(x.name) + " (" + sellable(x) + ")</option>"; }).join("");
}
function vFill() {
  $x("vProd").innerHTML = vOpts($x("vType").value, $x("vRech").value);
  var g = vSel();
  if (g) { $x("vPrix").value = g.price; }
  else if (norm($x("vRech").value).length === 1) { $x("vPrix").value = ""; }
  vTotal();
}
function expiredHtml() {
  var r = "";
  groups().forEach(function (g) {
    var n = 0;
    g.lots.forEach(function (l) { var d = dleft(l.expiry_date); if (d !== null && d < 0 && l.quantity > 0) { n += l.quantity; } });
    if (n) { r += "<div>" + esc(g.name) + " : " + n + " " + X("pcs") + "</div>"; }
  });
  return r ? '<div class="grp"><h4><span class="rouge">' + X("removeTitle") + "</span></h4>" + r + "</div>" : "";
}
function vVen() {
  var gs = groups().filter(function (x) { return sellable(x) > 0; });
  var tot = 0, gain = 0, rows = "";
  voiceTotal = null; voiceKey = null;
  SL.forEach(function (s) {
    tot += Number(s.amount); gain += Number(s.amount) - Number(s.cost || 0);
    rows += '<div class="ligne"><span>' + esc(s.product_name) + " × " + (s.qty || 1) + " : " + money(s.amount) + "</span>" +
      '<button class="small" type="button" data-s="cancel" data-id="' + s.id + '">' + X("cancelSale") + "</button></div>";
  });
  var h = "<h3>" + X("bVen") + "</h3>";
  if (!gs.length) { h += '<p class="hint">' + X("noSellable") + "</p>"; }
  else {
    h += expiredHtml() + voiceHtml() + lettersHtml(gs) +
      '<label class="lb" for="vType">' + X("fKind") + '</label><select id="vType" class="champ"><option value="">' + X("kAll") + "</option>" +
      kindOpts("").replace('<option value="">' + X("kNone") + "</option>", "") + "</select>" +
      '<label class="lb" for="vRech">' + X("sProd") + '</label><input id="vRech" placeholder="' + esc(X("vSearch")) + '" autocomplete="off">' +
      '<select id="vProd" class="champ" size="5">' + vOpts() + "</select>" +
      '<label class="lb" for="vQte">' + X("sQty") + '</label><input id="vQte" type="number" inputmode="numeric" value="1">' +
      '<label class="lb" for="vPrix">' + X("sPrice") + '</label><input id="vPrix" type="number" inputmode="decimal" value="' + gs[0].price + '">' +
      '<p class="hint" id="vTotal"></p><button class="main" type="button" data-s="sell">' + X("sellBtn") + "</button>";
  }
  h += "<h3>" + X("todayTitle") + "</h3>";
  h += '<div class="stats"><div class="stat"><strong>' + money(tot) + "</strong><span>" + X("stSales") + '</span></div><div class="stat"><strong>' + money(gain) + "</strong><span>" + X("stProfit") + "</span></div></div>";
  return h + (rows || '<p class="hint">' + X("rien") + "</p>");
}
async function sell() {
  var g = vSel();
  if (!g) { return msg(X("chooseP")); }
  var q = parseInt($x("vQte").value, 10), p = parseFloat($x("vPrix").value);
  if (!(q >= 1) || isNaN(p) || p < 0) { return msg(X("badQty")); }
  var lots = eligible(g);
  if (lots.reduce(function (a, l) { return a + l.quantity; }, 0) < q) { return msg(X("noStock")); }
  var left = q;
  for (var i = 0; i < lots.length && left > 0; i++) {
    var l = lots[i], n = Math.min(left, l.quantity);
    var r = await db.from("sales").insert({ shop_id: shopId, product_id: l.id, product_name: g.name, qty: n, amount: p * n, cost: Number(l.buy_price) * n });
    if (r.error) { msg(r.error.message); break; }
    var u = await db.from("products").update({ quantity: l.quantity - n }).eq("id", l.id);
    if (u.error) { msg(u.error.message); break; }
    left -= n;
  }
  await reload();
}
async function cancelSale(id) {
  var s = SL.filter(function (x) { return x.id === id; })[0];
  if (!s || !confirm(X("confCancel"))) { return; }
  var lot = P.filter(function (l) { return l.id === s.product_id; })[0];
  if (lot && !lot.by_measure) {
    var u = await db.from("products").update({ quantity: lot.quantity + (s.qty || 1) }).eq("id", lot.id);
    if (u.error) { return msg(u.error.message); }
  }
  var d = await db.from("sales").delete().eq("id", id);
  if (d.error) { return msg(d.error.message); }
  await reload();
}

/* ---------- Vente vocale ---------- */
var SR = window.SpeechRecognition || window.webkitSpeechRecognition, REC = null, voiceTotal = null, voiceKey = null;

/* Nom : refuse seulement un nom fait uniquement de chiffres. « Coca 33 » ou « 10% » passent. */
function checkName(s) {
  var t = String(s).replace(/[.,;:!?¿¡]+$/, "").trim();
  if (!t || /^[\d\s.,]+$/.test(t)) { return { ok: false, txt: t, err: "micNameDigits" }; }
  return { ok: true, txt: t };
}
/* Prix : chiffres seulement (espaces et séparateurs de milliers 1.500 / 1,500 tolérés). null si refusé. */
function parsePrice(s) {
  var t = String(s).replace(/[\s\u00a0\u202f]/g, "");
  if (/^\d{1,3}([.,]\d{3})+$/.test(t)) { t = t.replace(/[.,]/g, ""); }
  if (!/^\d+$/.test(t)) { return null; }
  var n = Number(t);
  return n > 0 ? n : null;
}
/* Quantité = total ÷ prix d’une pièce. null si pas un entier ≥ 1. */
function qtyFromTotal(total, unit) {
  if (!(unit > 0) || !(total > 0)) { return null; }
  var q = total / unit;
  return (Math.abs(q - Math.round(q)) > 1e-6 || Math.round(q) < 1) ? null : Math.round(q);
}
function voiceHtml() {
  if (!SR) { return '<p class="hint">' + X("micNone") + "</p>"; }
  return '<div class="vrow"><button class="main" type="button" data-s="micName">' + X("micName") + "</button>" +
    '<button class="main" type="button" data-s="micPrice">' + X("micPrice") + "</button></div>" +
    '<p class="hint" id="vVoiceMsg"></p>';
}
function voiceSay(t) { var b = $x("vVoiceMsg"); if (b) { b.textContent = t; } }

function listen(kind) {
  if (!SR) { return; }
  if (REC) { try { REC.stop(); } catch (e0) { REC = null; } return; }
  var act = kind === "name" ? "micName" : "micPrice", btn = document.querySelector('[data-s="' + act + '"]');
  var r = new SR(), got = false, heardAudio = false;
  REC = r; r.lang = "fr-FR"; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
  function reset() { REC = null; if (btn && btn.isConnected) { btn.textContent = X(act); btn.classList.remove("on"); } }
  r.onresult = function (ev) {
    got = true;
    var alts = [];
    for (var i = 0; i < ev.results[0].length; i++) { alts.push(ev.results[0][i].transcript); }
    if (kind === "name") { voiceName(alts); } else { voicePrice(alts); }
  };
  r.onaudiostart = function () { heardAudio = true; };
  r.onerror = function (ev) {
    got = true;
    var er = ev.error;
    if (er === "aborted") { return; }
    voiceSay(
      er === "not-allowed" || er === "service-not-allowed" ? X("micDenied") :
      er === "no-speech" ? X("micNoSpeech") :
      er === "network" ? X("micNet") :
      er === "audio-capture" ? X(heardAudio ? "micBusy" : "micNoMic") :
      er === "language-not-supported" ? X("micLang") :
      X("micErr", { e: er }));
  };
  r.onend = function () {
    reset();
    if (!got) { voiceSay(X("micNoSpeech")); }
  };
  function go() {
    if (btn) { btn.textContent = X("micListen"); btn.classList.add("on"); }
    try { r.start(); } catch (e1) { reset(); voiceSay(X("micErr", { e: String(e1.name || e1) })); }
  }
  /* Demande d’abord l’accès au micro (certains téléphones / applications installées ne l’ouvrent pas sinon),
     puis libère le micro tout de suite pour que la reconnaissance vocale puisse l’utiliser. */
  var md = navigator.mediaDevices;
  if (md && md.getUserMedia) {
    md.getUserMedia({ audio: true }).then(function (st) {
      st.getTracks().forEach(function (t) { t.stop(); });
      go();
    }).catch(function (err) {
      reset();
      var n = err && err.name;
      voiceSay(n === "NotFoundError" || n === "OverconstrainedError" ? X("micNoMic") : n === "NotReadableError" ? X("micBusy") : X("micDenied"));
    });
  } else { go(); }
}

function pickProduct(x) {
  $x("vType").value = ""; $x("vRech").value = x.name; vFill();
  $x("vProd").value = x.key; $x("vPrix").value = x.price; vTotal();
  voiceKey = x.key;
}
/* Distance entre deux textes (nombre de lettres à changer) : tolère les petites erreurs de reconnaissance. */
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
  var exact = gs.filter(function (x) { return norm(x.name) === k; });
  var part = gs.filter(function (x) { return norm(x.name).indexOf(k) >= 0; });
  var cont = gs.filter(function (x) { return norm(x.name) && k.indexOf(norm(x.name)) >= 0; });
  var one = exact.length === 1 ? exact[0] : part.length === 1 ? part[0] : (!part.length && cont.length === 1) ? cont[0] : null;
  return { one: one, part: part, cont: cont };
}
/* Produit le plus proche (à 1-2 lettres près) parmi toutes les phrases entendues. null si doute. */
function fuzzyName(cands, gs) {
  var best = null, bestD = 99, tie = false;
  cands.forEach(function (c) {
    var k = norm(c.txt);
    gs.forEach(function (g) {
      var nm = norm(g.name), d = lev(k, nm), lim = Math.max(1, Math.floor(nm.length * 0.3));
      if (d > lim) { return; }
      if (d < bestD) { best = g; bestD = d; tie = false; }
      else if (d === bestD && best && best.key !== g.key) { tie = true; }
    });
  });
  return tie ? null : best;
}
/* Une seule lettre dite (« bé », « cé », « B »…) : on affiche les produits qui commencent par cette lettre. */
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
/* Mot très court (« bé », « bais », « bébé »…) : on prend sa première lettre. Sinon null. */
function guessLetter(txts) {
  var l = spokenLetter(txts);
  if (l) { return l; }
  var t = norm(txts[0] || "").replace(/[^a-z ]/g, "").trim();
  return (t && t.indexOf(" ") < 0 && t.length <= 3) ? t.charAt(0) : null;
}
function shortLetter(txts) {
  var t = norm(txts[0] || "").replace(/[^a-z ]/g, "").trim();
  return (t && t.indexOf(" ") < 0 && t.length <= 6) ? t.charAt(0) : null;
}
/* Rangée de lettres : on touche la lettre, la liste des produits qui commencent par elle s’affiche. */
function lettersHtml(gs) {
  var seen = {}, ls = [];
  gs.forEach(function (x) { var c = norm(x.name).charAt(0); if (/[a-z]/.test(c) && !seen[c]) { seen[c] = 1; ls.push(c); } });
  ls.sort();
  if (ls.length < 2) { return ""; }
  var st = ' style="min-width:42px;margin:0"';
  return '<div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">' +
    '<button class="small" type="button" data-s="vLetter" data-id=""' + st + ">" + X("lAll") + "</button>" +
    ls.map(function (c) { return '<button class="small" type="button" data-s="vLetter" data-id="' + c + '"' + st + ">" + c.toUpperCase() + "</button>"; }).join("") + "</div>";
}
function vLetterTap(l) {
  if (!l) { $x("vType").value = ""; $x("vRech").value = ""; voiceKey = null; vFill(); voiceSay(""); return; }
  voiceLetter(l, groups().filter(function (x) { return sellable(x) > 0; }));
}
function voiceLetter(l, gs) {
  var list = gs.filter(function (x) { return norm(x.name).indexOf(l) === 0; });
  if (!list.length) { return voiceSay(X("micNoLetter", { t: l.toUpperCase() })); }
  $x("vType").value = ""; $x("vRech").value = l; vFill();
  if (list.length === 1) {
    pickProduct(list[0]);
    voiceSay(X("micHeard", { t: list[0].name }));
    if (voiceTotal != null) { openConfirm(); }
  } else {
    $x("vProd").selectedIndex = -1; $x("vPrix").value = ""; vTotal(); voiceKey = null;
    voiceSay(X("micLetter", { t: l.toUpperCase() }));
  }
}
function voiceName(alts) {
  var cands = [], first = null, i;
  for (i = 0; i < alts.length; i++) {
    var ck = checkName(alts[i]);
    if (!first) { first = ck; }
    if (ck.ok) { cands.push(ck); }
  }
  if (!cands.length) { return voiceSay(X(first.err, { t: first.txt })); }
  var c = cands[0], gs = groups().filter(function (x) { return sellable(x) > 0; });
  var lt = guessLetter(cands.map(function (z) { return z.txt; }));
  if (lt && !cands.some(function (z) { return gs.some(function (x) { return norm(x.name) === norm(z.txt); }); })) { return voiceLetter(lt, gs); }
  var one = null, many = null;
  for (i = 0; i < cands.length && !one; i++) {
    var m = matchName(cands[i].txt, gs);
    if (m.one) { one = m.one; }
    else if (!many && (m.part.length || m.cont.length)) { many = { c: cands[i], m: m }; }
  }
  if (!one && !many) { one = fuzzyName(cands, gs); }
  if (one) {
    pickProduct(one);
    voiceSay(X("micHeard", { t: one.name }));
    if (voiceTotal != null) { openConfirm(); }
  } else if (many) {
    $x("vType").value = ""; $x("vRech").value = many.m.part.length ? many.c.txt : ""; vFill();
    $x("vProd").selectedIndex = -1; $x("vPrix").value = ""; vTotal(); voiceKey = null;
    voiceSay(X("micMany", { t: many.c.txt }));
  } else {
    var fl = shortLetter(cands.map(function (z) { return z.txt; }));
    if (fl) { return voiceLetter(fl, gs); }
    voiceSay(X("micNoProd", { t: c.txt }));
  }
}

/* Prix dit en français : « 1500 », « 1 500 », « 1500 francs », « mille cinq cents », « deux mille 500 »… */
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
function parseSpokenPrice(s) {
  var t = norm(s).replace(/francs? congolais|francs?|\bfc\b|\bcdf\b/g, " ").replace(/\s+/g, " ").trim();
  var m = t.match(/^(\d+) cents?$/);
  if (m && Number(m[1]) > 0) { return Number(m[1]) * 100; }
  var n = parsePrice(t);
  return n !== null ? n : wordsToNumber(t);
}
function voicePrice(alts) {
  var n = null, i;
  for (i = 0; i < alts.length && n === null; i++) { n = parseSpokenPrice(alts[i]); }
  if (n === null) { return voiceSay(X("micPriceBad", { t: alts[0] || "" })); }
  voiceTotal = n;
  openConfirm();
}
/* Ouvre la confirmation seulement si un produit a été choisi (voix ou liste) ET qu’un prix total est noté. */
function openConfirm() {
  var g = vSel(), total = voiceTotal;
  if (total == null) { return; }
  if (!g || g.key !== voiceKey) { return voiceSay(X("micPickFirst", { p: money(total) })); }
  var u = Number(g.price);
  if (!(u > 0)) { voiceTotal = null; return voiceSay(X("micNoPrice")); }
  var q = qtyFromTotal(total, u);
  if (q === null) { voiceTotal = null; return voiceSay(X("micNotExact", { p: money(total), u: money(u) })); }
  if (q > sellable(g)) { voiceTotal = null; return voiceSay(X("noStock")); }
  showConfirm(g, q, total);
}
function closeConfirm() { var m = $x("vConfirm"); if (m) { m.remove(); } }
function showConfirm(g, q, total) {
  closeConfirm();
  var m = document.createElement("div");
  m.className = "vmodal"; m.id = "vConfirm";
  m.innerHTML = '<div class="vbox"><h3>' + X("cfTitle") + "</h3>" +
    '<div class="evrow"><span>' + X("cfProd") + "</span><strong>" + esc(g.name) + "</strong></div>" +
    '<div class="evrow"><span>' + X("cfUnit") + "</span><strong>" + money(g.price) + "</strong></div>" +
    '<div class="evrow"><span>' + X("cfQty") + "</span><strong>" + q + " " + X("pcs") + "</strong></div>" +
    '<div class="evrow"><span>' + X("cfTotal") + "</span><strong>" + money(total) + "</strong></div>" +
    '<button class="main" type="button" id="vConfirmOk">' + X("cfBtn") + "</button></div>";
  document.body.appendChild(m);
  m.addEventListener("click", function (e) { if (e.target === m) { closeConfirm(); } });
  $x("vConfirmOk").onclick = async function () {
    this.disabled = true;
    var cur = vSel();
    closeConfirm(); voiceTotal = null;
    if (!cur || cur.key !== g.key) { return msg(X("chooseP")); }
    $x("vQte").value = q; $x("vPrix").value = g.price;
    await sell();
  };
}

/* ---------- Ajout de stock à la voix ---------- */
var GREC = null, gIdx = -1, gTry = 0, gOnly = false;
var GSTEPS = [
  { id: "sNom", q: "gName", kind: "name" }, { id: "sBoites", q: "gBoxes", kind: "int" }, { id: "sPieces", q: "gPieces", kind: "int" },
  { id: "sPrixBoite", q: "gBoxPrice", kind: "price" }, { id: "sPrixVente", q: "gSell", kind: "price" }, { id: "sDate", q: "gDate", kind: "date" }
];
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
/* Date dite : « 15 mars 2027 », « 15/03/2027 », « quinze mars deux mille vingt-sept », « mars 2027 » (= fin du mois). */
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
function gNameFix(t) {
  var k = norm(t), g = groups().filter(function (x) { return norm(x.name) === k; })[0];
  return g ? g.name : t.charAt(0).toUpperCase() + t.slice(1);
}
function voiceStockHtml() {
  if (!SR) { return ""; }
  return '<div class="vrow"><button class="main" type="button" data-s="micStock">' + X("gBtn") + "</button>" +
    '<button class="main" type="button" data-s="micDate">' + X("gBtnDate") + "</button></div>" +
    '<p class="hint" id="sVoiceMsg"></p>';
}
function gSay(t) { var b = $x("sVoiceMsg"); if (b) { b.textContent = t; } }
function gReset() {
  GREC = null; gIdx = -1; gTry = 0;
  var b1 = document.querySelector('[data-s="micStock"]'), b2 = document.querySelector('[data-s="micDate"]');
  if (b1) { b1.textContent = X("gBtn"); b1.classList.remove("on"); }
  if (b2) { b2.textContent = X("gBtnDate"); b2.classList.remove("on"); }
}
function gStop() { var r = GREC; gReset(); gSay(""); if (r) { try { r.abort(); } catch (e0) {} } }
function gErrText(er) {
  return er === "not-allowed" || er === "service-not-allowed" ? X("micDenied") : er === "network" ? X("micNet") :
    er === "audio-capture" ? X("micNoMic") : er === "busy" ? X("micBusy") : er === "language-not-supported" ? X("micLang") : X("micErr", { e: er });
}
/* Une écoute : rappelle cb(erreur, phrases). Toujours en français (les noms de produits sont en français, même en swahili). */
function hearOnce(cb) {
  var r = new SR(), done = false, heardAudio = false;
  function fin(err, alts) { if (done) { return; } done = true; cb(err, alts); }
  r.lang = "fr-FR"; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
  r.onaudiostart = function () { heardAudio = true; };
  r.onresult = function (ev) {
    var alts = [];
    for (var i = 0; i < ev.results[0].length; i++) { alts.push(ev.results[0][i].transcript); }
    fin(null, alts);
  };
  r.onerror = function (ev) { fin(ev.error === "audio-capture" && heardAudio ? "busy" : ev.error); };
  r.onend = function () { fin("no-speech"); };
  try { r.start(); } catch (e1) { fin(String(e1.name || e1)); }
  return r;
}
function guided(from, only) {
  if (!SR) { return; }
  if (GREC || gIdx >= 0) { return gStop(); }
  if (REC) { try { REC.abort(); } catch (e0) {} REC = null; }
  gOnly = !!only; gIdx = from; gTry = 0;
  var md = navigator.mediaDevices;
  if (md && md.getUserMedia) {
    md.getUserMedia({ audio: true }).then(function (st) {
      st.getTracks().forEach(function (t) { t.stop(); });
      gAsk("");
    }).catch(function (err) {
      var n = err && err.name;
      gReset();
      gSay(n === "NotFoundError" || n === "OverconstrainedError" ? X("micNoMic") : n === "NotReadableError" ? X("micBusy") : X("micDenied"));
    });
  } else { gAsk(""); }
}
function gAsk(pre) {
  if (gIdx < 0) { return; }
  var st = GSTEPS[gIdx];
  if (!st) { return gFinish(); }
  if (!$x(st.id)) { return gReset(); }
  var btn = document.querySelector('[data-s="' + (gOnly ? "micDate" : "micStock") + '"]');
  if (btn) { btn.textContent = X("gListen"); btn.classList.add("on"); }
  gSay((pre ? pre + " " : "") + X(st.q));
  GREC = hearOnce(function (err, alts) { GREC = null; gGot(st, err, alts); });
}
function gRetry(pre) {
  gTry++;
  if (gTry >= 3) { gReset(); return gSay(pre + " " + X("gStopped")); }
  setTimeout(function () { gAsk(pre); }, 300);
}
function gParse(st, alts) {
  var i, n, d, ck;
  for (i = 0; i < alts.length; i++) {
    if (st.kind === "name") {
      ck = checkName(alts[i]);
      if (ck.ok) { n = gNameFix(ck.txt); return { val: n, shown: n }; }
    } else if (st.kind === "int") {
      n = spokenInt(alts[i]);
      if (n !== null) { return { val: String(n), shown: String(n) }; }
    } else if (st.kind === "price") {
      n = parseSpokenPrice(alts[i]);
      if (n !== null) { return { val: String(n), shown: money(n) }; }
    } else {
      if (/\b(pas|non|aucun|aucune|rien|passer|sans|hakuna|hapana|neant)\b/.test(norm(alts[i]))) { return { val: "", shown: X("gNoDate") }; }
      d = parseSpokenDate(alts[i]);
      if (d) { return { val: d, shown: fmt(d) }; }
    }
  }
  return null;
}
function gGot(st, err, alts) {
  if (gIdx < 0) { return; }
  if (err) {
    if (err === "aborted") { return; }
    if (err !== "no-speech") { gReset(); return gSay(gErrText(err)); }
    return gRetry(X("gNothing"));
  }
  var v = gParse(st, alts), el = $x(st.id);
  if (!el) { return gReset(); }
  if (v === null) { return gRetry(X("gBad", { t: alts[0] || "" })); }
  el.value = v.val;
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  gSay(X("gOk", { t: v.shown }));
  gTry = 0;
  if (gOnly) { return gReset(); }
  gIdx++;
  setTimeout(function () { gAsk(X("gOk", { t: v.shown })); }, 700);
}
function gFinish() {
  gReset();
  if ($x("sResume")) { resume(); }
  gSay(X("gDone"));
}

/* ---------- Dettes ---------- */
function vDet() {
  var owed = 0;
  D.forEach(function (d) { if (!d.paid) { owed += Number(d.amount); } });
  var list = D.slice().sort(function (a, b) { return (a.paid ? 1 : 0) - (b.paid ? 1 : 0); });
  var h = "<h3>" + X("bDet") + "</h3>" +
    '<label class="lb" for="kNom">' + X("fClient") + '</label><input id="kNom">' +
    '<label class="lb" for="kMont">' + X("fAmount") + '</label><input id="kMont" type="number" inputmode="decimal">' +
    '<button class="main" type="button" data-s="adddebt">' + X("addDebt") + "</button>" +
    "<h3>" + X("debtTotal") + money(owed) + "</h3>";
  list.forEach(function (d) {
    h += '<div class="ligne"><span class="' + (d.paid ? "vert" : "") + '">' + esc(d.customer_name) + " : " + money(d.amount) + "</span><span>" +
      (d.paid ? "✔" : '<button class="small" type="button" data-s="paydebt" data-id="' + d.id + '">' + X("dPaid") + "</button>") +
      '<button class="small" type="button" data-s="deldebt" data-id="' + d.id + '">' + X("suppr") + "</button></span></div>";
  });
  return h;
}

/* ---------- Statistiques : graphiques ---------- */
async function loadRows() {
  var all = [], from = new Date();
  from.setMonth(from.getMonth() - 12); from.setHours(0, 0, 0, 0);
  for (var p = 0; p < 10; p++) {
    var r = await db.from("sales").select("created_at,amount,cost,qty,product_name")
      .eq("shop_id", shopId).gte("created_at", from.toISOString()).order("created_at").range(p * 1000, p * 1000 + 999);
    if (r.error) { break; }
    all = all.concat(r.data || []);
    if (!r.data || r.data.length < 1000) { break; }
  }
  return all;
}
function build(m) {
  var n = m === "day" ? 7 : m === "week" ? 8 : 6, out = [], t = new Date();
  t.setHours(0, 0, 0, 0);
  for (var i = n - 1; i >= 0; i--) {
    var s, e, lab;
    if (m === "day") {
      s = new Date(t); s.setDate(t.getDate() - i);
      e = new Date(s); e.setDate(s.getDate() + 1);
      lab = s.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" }).replace(".", "");
    } else if (m === "week") {
      s = new Date(t); s.setDate(t.getDate() - ((t.getDay() + 6) % 7) - 7 * i);
      e = new Date(s); e.setDate(s.getDate() + 7);
      lab = ("0" + s.getDate()).slice(-2) + "/" + ("0" + (s.getMonth() + 1)).slice(-2);
    } else {
      s = new Date(t.getFullYear(), t.getMonth() - i, 1);
      e = new Date(t.getFullYear(), t.getMonth() - i + 1, 1);
      lab = s.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "");
    }
    out.push({ s: s, e: e, lab: lab, sales: 0, profit: 0 });
  }
  return out;
}
function pct(cur, prev) {
  if (!(prev > 0)) { return ""; }
  var p = Math.round((cur - prev) / prev * 100);
  return ' <span class="' + (p >= 0 ? "vert" : "rouge") + '">' + (p >= 0 ? "+" : "") + p + " %</span>";
}
function chart(ps) {
  var W = 320, n = ps.length, gw = W / n, bw = gw * 0.3, max = 1;
  ps.forEach(function (p) { if (p.sales > max) { max = p.sales; } });
  var g = '<line x1="0" y1="130" x2="' + W + '" y2="130" style="stroke:var(--border)"/>';
  ps.forEach(function (p, i) {
    var h1 = Math.max(0, p.sales) / max * 110, h2 = Math.max(0, p.profit) / max * 110, x = i * gw + gw * 0.18;
    g += '<rect x="' + x + '" y="' + (130 - h1) + '" width="' + bw + '" height="' + h1 + '" rx="3" style="fill:var(--accent)"/>';
    g += '<rect x="' + (x + bw + 2) + '" y="' + (130 - h2) + '" width="' + bw + '" height="' + h2 + '" rx="3" style="fill:#1f9d6b"/>';
    g += '<text x="' + (i * gw + gw / 2) + '" y="146" text-anchor="middle" font-size="9" style="fill:var(--muted)">' + p.lab + "</text>";
  });
  return '<svg class="evsvg" viewBox="0 0 ' + W + ' 150" role="img">' + g + "</svg>";
}
function evoHtml() {
  if (!srows.length) { return '<h3>' + X("evo") + '</h3><p class="hint">' + X("eNone") + "</p>"; }
  var ps = build(mode);
  srows.forEach(function (r) {
    var d = new Date(r.created_at);
    for (var i = 0; i < ps.length; i++) {
      if (d >= ps[i].s && d < ps[i].e) { ps[i].sales += Number(r.amount); ps[i].profit += Number(r.amount) - Number(r.cost || 0); break; }
    }
  });
  var cur = ps[ps.length - 1], prev = ps[ps.length - 2];
  var now = mode === "day" ? X("eNowDay") : mode === "week" ? X("eNowWeek") : X("eNowMonth");
  var marge = cur.sales > 0 ? Math.round(cur.profit / cur.sales * 100) : 0;
  var h = "<h3>" + X("evo") + '</h3><div class="evt">';
  [["day", "eDay"], ["week", "eWeek"], ["month", "eMonth"]].forEach(function (b) {
    h += '<button type="button" class="tab ' + (mode === b[0] ? "on" : "") + '" data-e2="' + b[0] + '">' + X(b[1]) + "</button>";
  });
  h += '</div><div class="leg"><span><i style="background:var(--accent)"></i>' + X("eSales") +
    '</span><span><i style="background:#1f9d6b"></i>' + X("eProfit") + "</span></div>" + chart(ps);
  h += '<div class="evrow"><b>' + now + '</b><span class="hint" style="margin:0">' + X("eVs") + "</span></div>" +
    '<div class="evrow"><span>' + X("eSales") + "</span><span>" + money(cur.sales) + pct(cur.sales, prev.sales) + "</span></div>" +
    '<div class="evrow"><span>' + X("eProfit") + "</span><span>" + money(cur.profit) + pct(cur.profit, prev.profit) + "</span></div>" +
    '<div class="evrow"><span>' + X("eMargin") + "</span><span>" + marge + " %</span></div>";
  h += "<h3>" + X("eList") + "</h3>";
  ps.slice().reverse().forEach(function (p) {
    h += '<div class="evrow"><span>' + p.lab + "</span><span>" + money(p.sales) + ' · <span class="' + (p.profit >= 0 ? "vert" : "rouge") + '">' + money(p.profit) + "</span></span></div>";
  });
  var from30 = new Date(); from30.setDate(from30.getDate() - 30); from30.setHours(0, 0, 0, 0);
  var m = {}, keys = [];
  srows.forEach(function (r) {
    if (new Date(r.created_at) < from30) { return; }
    var k = norm(r.product_name);
    if (!m[k]) { m[k] = { name: r.product_name, qty: 0, profit: 0 }; keys.push(k); }
    m[k].qty += Number(r.qty || 1);
    m[k].profit += Number(r.amount) - Number(r.cost || 0);
  });
  keys.sort(function (a, b) { return m[b].profit - m[a].profit; });
  if (keys.length) {
    h += "<h3>" + X("eTop") + "</h3>";
    keys.slice(0, 5).forEach(function (k) {
      h += '<div class="evrow"><span>' + esc(m[k].name) + " (" + m[k].qty + " " + X("pcs") + ")</span><span>" + money(m[k].profit) + "</span></div>";
    });
  }
  return h;
}
function vStat() { return '<div id="evoBox"><p class="hint">…</p></div>'; }
async function paintEvo() {
  srows = await loadRows();
  if (V === "stat" && $x("evoBox")) { $x("evoBox").innerHTML = evoHtml(); }
}

/* ---------- Affichage ---------- */
function render() {
  var views = { home: vHome, prod: vProd, ven: vVen, det: vDet, stat: vStat, first: vFirst };
  if (V === "abo") {
    $x("shopView").classList.add("hidden");
    if (typeof onglet === "function") { onglet("pAbo"); }
  } else {
    $x("pAbo").classList.add("hidden");
    $x("shopView").classList.remove("hidden");
    $x("shopView").innerHTML = views[V]();
    if (V === "ven" && $x("vTotal")) { vTotal(); }
    if (V === "stat") { paintEvo(); }
  }
  bar();
}
window.dukyoShopGo = function (v) { V = v; render(); window.scrollTo(0, 0); };

var prevAff = afficher;
afficher = async function () {
  $x("shopBar").classList.add("hidden");
  document.body.classList.remove("hasbar2");
  await prevAff();
  var app = $x("app");
  if (app && !app.classList.contains("hidden")) {
    await load();
    $x("shopBar").classList.remove("hidden");
    document.body.classList.add("hasbar2");
    if (location.hash === "#vendre") { V = "first"; history.replaceState(null, "", location.pathname + location.search); }
    render();
  }
};
var oldBienvenue = ouvrirBienvenue;
ouvrirBienvenue = function () {
  oldBienvenue();
  $x("shopBar").classList.add("hidden");
  document.body.classList.remove("hasbar2");
};

document.addEventListener("input", function (e) {
  var id = e.target.id;
  if (id === "sBoites" || id === "sReste" || id === "sPieces" || id === "sPrixBoite" || id === "sPrixVente") { resume(); }
  else if (id === "fProd") { $x("listProd").innerHTML = listHtml(); }
  else if (id === "vQte" || id === "vPrix") { vTotal(); }
  else if (id === "vRech") { vFill(); }
});
document.addEventListener("change", async function (e) {
  var t = e.target;
  if (t.dataset && t.dataset.s === "dismiss") {
    if (!confirm(X("confDismiss"))) { t.checked = false; return; }
    var r = await db.from("products").update({ alert_off: true }).eq("id", t.dataset.id);
    if (r.error) { t.checked = false; return msg(r.error.message); }
    await reload();
  } else if (t.dataset && t.dataset.kindg !== undefined) {
    var ids = P.filter(function (l) { return norm(l.name) === t.dataset.kindg; }).map(function (l) { return l.id; });
    var rk = await db.from("products").update({ kind: t.value || null }).in("id", ids);
    if (rk.error) { return msg(rk.error.message); }
    await reload();
  } else if (t.id === "tri") {
    SORT = t.value; localStorage.setItem("dukyoSort", SORT);
    render();
  } else if (t.id === "fKindF") {
    FKIND = t.value; render();
  } else if (t.id === "vType") {
    vFill();
  } else if (t.id === "vProd") {
    var g = vSel();
    if (g) { $x("vPrix").value = g.price; vTotal(); voiceKey = g.key; if (voiceTotal != null) { openConfirm(); } }
  } else if (t.id === "sNom") {
    var k = norm(t.value), m = groups().filter(function (x) { return x.key === k; })[0];
    if (m && !$x("sPrixVente").value) { $x("sPrixVente").value = m.price; resume(); }
  }
});
document.addEventListener("click", async function (e) {
  var e2 = e.target.closest("[data-e2]");
  if (e2) {
    mode = e2.dataset.e2;
    localStorage.setItem("evoMode", mode);
    if ($x("evoBox")) { $x("evoBox").innerHTML = evoHtml(); }
    return;
  }
  var b = e.target.closest("[data-s]");
  if (!b || b.tagName === "INPUT") { return; }
  var a = b.dataset.s, id = b.dataset.id;
  msg("");
  if (a === "nav") { V = b.dataset.v; render(); window.scrollTo(0, 0); }
  else if (a === "seeExp") { showExp = true; render(); }
  else if (a === "hideExp") { showExp = false; render(); }
  else if (a === "addlot") { await addLot(); }
  else if (a === "fini") {
    if (confirm(PX("ask"))) {
      var rf = await db.rpc("finish_setup", { p_shop: shopId });
      if (rf.error || rf.data !== true) { return alert("Erreur, rien n'est enregistré : " + (rf.error ? rf.error.message : "boutique non autorisée")); }
      NEW = false; RESCUE = false; V = "prod"; render(); window.scrollTo(0, 0);
    }
  }
  else if (a === "fermer") { RESCUE = false; render(); }
  else if (a === "dellot") {
    if (confirm(X("confDelLot"))) {
      var r = await db.from("products").delete().eq("id", id);
      if (r.error) { return msg(r.error.message); }
      await reload();
    }
  }
  else if (a === "sell") { await sell(); }
  else if (a === "micName") { listen("name"); }
  else if (a === "micPrice") { listen("price"); }
  else if (a === "vLetter") { vLetterTap(b.dataset.id); }
  else if (a === "micStock") { guided(0, false); }
  else if (a === "micDate") { guided(5, true); }
  else if (a === "cancel") { await cancelSale(id); }
  else if (a === "adddebt") {
    var c = $x("kNom").value.trim(), m = parseFloat($x("kMont").value);
    if (!c || isNaN(m) || m <= 0) { return msg(X("badNum")); }
    var r2 = await db.from("debts").insert({ shop_id: shopId, customer_name: c, amount: m });
    if (r2.error) { return msg(r2.error.message); }
    await reload();
  }
  else if (a === "paydebt") {
    var r3 = await db.from("debts").update({ paid: true }).eq("id", id);
    if (r3.error) { return msg(r3.error.message); }
    await reload();
  }
  else if (a === "deldebt") {
    if (confirm(X("confDelDebt"))) {
      var r4 = await db.from("debts").delete().eq("id", id);
      if (r4.error) { return msg(r4.error.message); }
      await reload();
    }
  }
});

langue(L);
afficher();
})();
