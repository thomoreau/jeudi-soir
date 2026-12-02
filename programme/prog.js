/* =====================================================================
   PROGRAMME OFFICIEL : TOUS LES TEXTES SONT DANS CE BLOC
   Une valeur écrite { lumieres: "…", sapin: "…" } change selon l'activité choisie.
   ===================================================================== */
const TEXTES = {
  enveloppe: {
    surtitre: "Courrier officiel",
    titre: "Une lettre pour <em>toi</em>",
    destinataire: "Pour Klara",
    mention: "Confidentiel",
    sceau: "K",
    aide: "Touche le sceau pour ouvrir"
  },
  lettre: {
    monogramme: "T ✦ K",
    ref: "Réf. RDV-003",
    surtitre: "Ordre de mission n°3",
    titre: "Programme officiel",
    tampon: "Urgent",
    salut: "Chère Klara,",
    paragraphes: [
      "Suite aux incidents logistiques constatés lors de la dernière recherche de vin chaud (plusieurs bars visités, aucun retenu, un pilote de scooter à court d'idées), la direction a pris ses responsabilités.",
      "Désormais, chaque rendez-vous suivra un programme précis : horaires fixes, lieux repérés à l'avance, aucune errance tolérée."
    ],
    objet: "Objet : choisir ton créneau, valider le programme, signer le règlement.",
    signature: "Thomas",
    fonction: "Directeur de l'organisation",
    bouton: "Ouvrir le dossier"
  },
  depart: {
    surtitre: "Étape 1 · Le créneau",
    titre: "Choisis ton <em>départ</em>",
    texte: "Le programme s'adapte au jour que tu choisis.",
    tableau: "Départs",
    direct: "EN DIRECT",
    libre: "À L'HEURE",
    choisi: "EMBARQUE",
    bouton: "Embarquer sur ce créneau"
  },
  choix: { surtitre: "Étape 2 · L'activité", bouton: "Valider ce choix", retour: "Changer de jour" },
  programme: {
    surtitre: "Étape 3 · La feuille de route",
    titre: "Ta feuille de <em>route</em>",
    transport: "🛵 Scooter",
    bouton: "Lire le règlement"
  },
  reglement: {
    surtitre: "Étape 4 · Le règlement",
    titre: "Paraphe chaque <em>article</em>",
    paraphe: "K.",
    bouton: "Parapher",
    boutonFin: "Passer à la signature",
    articles: [
      "Tout retard de plus de 5 minutes est puni d'un vin chaud offert par le retardataire.",
      "Il est formellement interdit de prononcer la phrase « on improvise ».",
      "Le casque est obligatoire. La coiffure, elle, n'est pas garantie.",
      "Les horaires ne peuvent être modifiés que d'un commun accord, ou en cas de neige.",
      "Le mot « bootycall » est réservé à un usage strictement linguistique."
    ]
  },
  signature: {
    surtitre: "Étape 5 · La signature",
    titre: "Signe <em>ici</em>",
    mention: "Lu et approuvé,",
    effacer: "Effacer",
    ligne: "Signature de Klara",
    autres: "Un autre créneau te va aussi ? (facultatif)",
    bouton: "Signer et valider",
    manque: "Il manque ta signature."
  },
  billet: {
    entete: "Carte d'embarquement",
    code: "RDV-003",
    passagere: "Klara", passagereRole: "Passagère",
    pilote: "Thomas", piloteRole: "Pilote",
    tampon: "Validé",
    compte: "Décollage dans",
    boutonSuivi: "Ouvrir le suivi du jour J",
    boutonAgenda: "Ajouter à mon agenda",
    modifier: "Modifier mon choix",
    titreAgenda: "Programme officiel avec Thomas"
  },
  suivi: {
    surtitre: "Jour J",
    etape: "Étape {n} / {t}",
    bouton: "C'est fait ✓",
    annuler: "Annuler la dernière étape",
    retour: "Retour au billet",
    prevu: "Prévu le {jour}",
    dans: "Dans {m}",
    alheure: "Pile à l'heure",
    retard: "En retard de {m} min",
    fait: "fait à {h}",
    finTitre: "Mission <em>accomplie</em>",
    finAlheure: "Étapes à l'heure",
    finRetard: "Minutes de retard",
    finParfait: "Organisation parfaite. Aucune errance, aucun bar introuvable. La direction est fière.",
    finAvecRetard: "Retard constaté à l'étape « {etape} ». Article 1 appliqué : un vin chaud est dû.",
    finBouton: "Revoir le programme"
  }
};

const JOURS = {
  ven: {
    tableau: "VEN 04", long: "Vendredi 4 décembre", date: "2026-12-04", plage: "18:00–20:00",
    titre: "Verre + activité", sous: "Le vin chaud prend sa revanche",
    question: "Ton activité de <em>18h</em>",
    intro: "Trois options, toutes repérées à l'avance.",
    options: [
      { id: "lumieres", ico: "🎄", t: "Tour des illuminations", d: "En scooter : Concorde, Champs-Élysées, Trocadéro. Paris version Noël." },
      { id: "sapin", ico: "✨", t: "Le sapin des Galeries Lafayette", d: "Le grand sapin sous la coupole, puis la terrasse pour voir Paris d'en haut." },
      { id: "marche", ico: "🥨", t: "Un marché de Noël", d: "Chalets, bretzels, guirlandes. Le vin chaud attendra l'étape suivante." }
    ],
    etapes: [
      { h: "17:45", titre: "Récupération chez toi", lieu: "Scooter Xmax 125 · casque passager fourni", note: "Le pilote est déjà garé. Il connaît l'itinéraire." },
      { h: "18:00", titre: { lumieres: "Tour des illuminations", sapin: "Sapin des Galeries Lafayette", marche: "Marché de Noël" },
        lieu: { lumieres: "Concorde → Champs-Élysées → Trocadéro", sapin: "Galeries Lafayette Haussmann, 9e", marche: "Lieu repéré à l'avance" },
        note: "Durée prévue : 1 h. Pas une minute d'errance." },
      { h: "19:05", titre: "La revanche du vin chaud", lieu: "Bar repéré, testé et validé", note: "Nom révélé sur place. Le lieu a été inspecté en amont." },
      { h: "20:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "Évaluation du programme à faire oralement sur le trajet." }
    ]
  },
  sam: {
    tableau: "SAM 05", long: "Samedi 5 décembre", date: "2026-12-05", plage: "14:00–17:00",
    titre: "Tennis ou squash", sous: "Le perdant paie le chocolat chaud",
    question: "Samedi : quel <em>sport</em> ?",
    intro: "Le court est réservé dès que tu choisis. Le perdant paie la suite.",
    options: [
      { id: "tennis", ico: "🎾", t: "Tennis", d: "Grand terrain, longs échanges, excuses faciles en cas de défaite." },
      { id: "squash", ico: "🟢", t: "Squash", d: "Petite salle, rythme intense, aucune excuse possible." }
    ],
    etapes: [
      { h: "13:40", titre: "Récupération chez toi", lieu: "Scooter Xmax 125 · raquettes à bord", note: "Tenue de sport conseillée." },
      { h: "14:00", titre: { tennis: "Match de tennis", squash: "Match de squash" }, lieu: { tennis: "Court couvert réservé", squash: "Court de squash réservé" }, note: "1 h 30 de jeu. Le score sera noté au procès-verbal." },
      { h: "15:45", titre: "Chocolat chaud de récupération", lieu: "Salon de thé sélectionné", note: "Pas un verre : une boisson chaude, comme convenu." },
      { h: "17:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "Ce soir, il y a un anniversaire. Mais c'est un autre dossier." }
    ]
  },
  dim: {
    tableau: "DIM 06", long: "Dimanche 6 décembre", date: "2026-12-06", plage: "11:00–13:00",
    titre: "Tennis ou squash", sous: "Suivi d'un brunch express",
    question: "Dimanche : quel <em>sport</em> ?",
    intro: "Le court est réservé dès que tu choisis. Le perdant paie le brunch.",
    options: [
      { id: "tennis", ico: "🎾", t: "Tennis", d: "Grand terrain, longs échanges, excuses faciles en cas de défaite." },
      { id: "squash", ico: "🟢", t: "Squash", d: "Petite salle, rythme intense, aucune excuse possible." }
    ],
    etapes: [
      { h: "10:40", titre: "Récupération chez toi", lieu: "Scooter Xmax 125 · raquettes à bord", note: "Le café est prévu après. Le réveil, avant." },
      { h: "11:00", titre: { tennis: "Match de tennis", squash: "Match de squash" }, lieu: { tennis: "Court réservé", squash: "Court de squash réservé" }, note: "1 h de jeu. Le score sera noté au procès-verbal." },
      { h: "12:10", titre: "Brunch express", lieu: "Adresse sélectionnée à proximité", note: "Le perdant paie. Le gagnant reste humble, dans la mesure du possible." },
      { h: "13:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "" }
    ]
  },
  lun: {
    tableau: "LUN 07", long: "Lundi 7 décembre", date: "2026-12-07", plage: "19:00–22:30",
    titre: "Tennis + dîner", sous: "La soirée complète",
    question: "Après le tennis : quel <em>dîner</em> ?",
    intro: "Trois cuisines, trois projets de voyage. Le court est déjà réservé.",
    options: [
      { id: "savoyard", ico: "🎿", t: "Savoyard", d: "Raclette ou fondue. Entraînement officiel pour le séjour au ski.", resume: "Tennis + dîner savoyard" },
      { id: "corse", ico: "🏝️", t: "Corse", d: "Charcuterie et fromages. Repérage pour les vacances en Corse.", resume: "Tennis + dîner corse" },
      { id: "nicois", ico: "☀️", t: "Niçois", d: "Socca et pissaladière. Révision avant Nice.", resume: "Tennis + dîner niçois" }
    ],
    etapes: [
      { h: "18:40", titre: "Récupération chez toi", lieu: "Scooter Xmax 125 · raquettes à bord", note: "" },
      { h: "19:00", titre: "Match de tennis", lieu: "Court couvert et éclairé", note: "1 h 30. Le score sera noté au procès-verbal." },
      { h: "20:45", titre: { savoyard: "Dîner savoyard", corse: "Dîner corse", nicois: "Dîner niçois" }, lieu: "Table réservée",
        note: { savoyard: "Séance de préparation au ski. Obligatoire.", corse: "Réunion préparatoire des vacances en Corse.", nicois: "Réunion préparatoire pour Nice." } },
      { h: "22:30", titre: "Fin de mission", lieu: "Retour en scooter", note: "" }
    ]
  }
};
/* =========================== FIN DES TEXTES =========================== */

const W3F_KEY = "891a4803-9d12-4b21-8b51-e94873bcd39b";
const CLE = "programme-rdv3";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $("#stage");
const T = TEXTES;
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const hm = d => d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

/* ---------- État (gardé sur le téléphone) ---------- */
const neuf = () => ({ debut: Date.now(), jour: null, choix: null, resume: "", autres: [], sig: null, signe: false, faits: [], journal: {} });
let S;
try { S = JSON.parse(localStorage.getItem(CLE)) || neuf(); } catch (e) { S = neuf(); }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} };
function note(titre, txt) {
  const n = Object.keys(S.journal).length + 1;
  S.journal[String(n).padStart(2, "0") + " · " + titre] = txt + "  [" + new Date().toLocaleTimeString("fr-FR") + "]";
  garder();
}
const depuis = t => { const s = Math.round((Date.now() - t) / 1000); return (s >= 60 ? Math.floor(s / 60) + " min " : "") + (s % 60) + " s"; };
const pick = v => (v && typeof v === "object") ? v[S.choix] : v;
const etapes = () => JOURS[S.jour].etapes.map(e => ({ h: e.h, titre: pick(e.titre), lieu: pick(e.lieu), note: pick(e.note) }));
const quand = h => { const [y, m, d] = JOURS[S.jour].date.split("-"); return new Date(+y, m - 1, +d, +h.slice(0, 2), +h.slice(3)); };

/* ---------- Horloge ---------- */
const tickClock = () => { $("#clock").textContent = new Date().toLocaleTimeString("fr-FR"); };
tickClock(); setInterval(tickClock, 1000);

/* ---------- Changement d'écran ---------- */
let timers = [];
function ecran(niveau, html, init) {
  timers.forEach(clearInterval); timers = [];
  $("#flow").style.width = Math.min(100, niveau / 8 * 100) + "%";
  CIEL.cam = niveau;
  const pose = () => {
    stage.innerHTML = `<section class="screen">${html}</section>`;
    init && init(stage.firstElementChild);
  };
  const vieux = stage.firstElementChild;
  if (vieux) { vieux.classList.add("out"); setTimeout(pose, 250); } else pose();
}
const entete = (sur, titre, texte) => `<div><div class="kicker">${sur}</div><h2 class="title">${titre}</h2>${texte ? `<p class="lead">${texte}</p>` : ""}</div>`;

/* ---------- Palettes de gare ---------- */
const GLYPH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function palettes(el, txt, delai = 0) {
  el.innerHTML = txt.split("").map(c => `<span class="tile${c === " " ? " sp" : ""}"></span>`).join("");
  [...el.children].forEach((t, i) => {
    const c = txt[i]; if (c === " ") return;
    let n = 0; const fin = 5 + i * 2 + Math.random() * 3;
    setTimeout(function f() {
      t.classList.remove("flip"); void t.offsetWidth; t.classList.add("flip");
      t.textContent = ++n >= fin ? c : GLYPH[Math.random() * GLYPH.length | 0];
      if (n < fin) setTimeout(f, 70);
    }, delai);
  });
}

/* ============ 0. Enveloppe ============ */
function enveloppe() {
  const E = T.enveloppe;
  ecran(0, `
    <div class="envstage">
      <div class="envtitle"><small>${E.surtitre}</small><h1>${E.titre}</h1></div>
      <div class="env" id="env">
        <div class="back"></div>
        <div class="sheet"><small>${T.lettre.surtitre}</small><b>${T.lettre.titre}</b></div>
        <div class="front"></div><div class="flap"></div>
        <div class="to">${E.destinataire}</div><div class="conf">${E.mention}</div>
        <button class="seal" id="seal" aria-label="Ouvrir l'enveloppe">${E.sceau}</button>
      </div>
      <div class="envhint">${E.aide}</div>
    </div>`, s => {
    $("#seal").onclick = () => {
      $("#env").classList.add("open"); vib([20, 40, 20]); CIEL.scintille(4000);
      const r = $("#seal").getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 60);
      note("Enveloppe", "Klara a ouvert l'enveloppe");
      setTimeout(lettre, 1700);
    };
  });
}

/* ============ 1. Lettre ============ */
function lettre() {
  const L = T.lettre;
  ecran(1, `
    <div class="body">
      <article class="letter">
        <div class="mono">${L.monogramme}</div>
        <div class="ref">${L.ref}</div>
        <div class="stamp">${L.tampon}</div>
        <h1><small>${L.surtitre}</small>${L.titre}</h1>
        <p><b>${L.salut}</b></p>
        ${L.paragraphes.map(p => `<p>${p}</p>`).join("")}
        <div class="obj">${L.objet}</div>
        <div class="sign">${L.signature}<small>${L.fonction}</small></div>
      </article>
    </div>
    <div class="actions"><button class="btn" id="ok">${L.bouton}</button></div>`, () => {
    $("#ok").onclick = () => { vib(15); note("Lettre", "Lue en " + depuis(S.debut)); depart(); };
  });
}

/* ============ 2. Panneau des départs ============ */
function depart() {
  const D = T.depart, essais = [];
  ecran(2, `
    <div class="body">
      ${entete(D.surtitre, D.titre, D.texte)}
      <div class="board">
        <div class="bh"><b>${D.tableau}</b><span>${D.direct}</span></div>
        <div id="rows"></div>
      </div>
    </div>
    <div class="actions"><button class="btn" id="ok" disabled>${D.bouton}</button></div>`, s => {
    Object.entries(JOURS).forEach(([k, j], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "row";
      b.innerHTML = `<span class="d"><span class="tiles"></span><small>${j.plage}</small></span><span class="w"><b>${j.titre}</b><small>${j.sous}</small></span><span class="s">${D.libre}</span>`;
      b.onclick = () => {
        $$(".row", s).forEach(r => { r.classList.toggle("sel", r === b); $(".s", r).textContent = r === b ? D.choisi : D.libre; });
        S.jour = k; essais.push(j.long); $("#ok").disabled = false; vib(12);
        palettes($(".tiles", b), j.tableau);
      };
      $("#rows").appendChild(b);
      palettes($(".tiles", b), j.tableau, 200 + i * 220);
    });
    $("#ok").onclick = () => {
      const j = JOURS[S.jour];
      note("Créneau", j.long + " (" + j.plage + ")" + (essais.length > 1 ? " · a hésité : " + essais.join(" → ") : ""));
      choix();
    };
  });
}

/* ============ 3. Choix de l'activité ============ */
function choix() {
  const j = JOURS[S.jour], essais = [];
  ecran(3, `
    <div class="body">
      ${entete(T.choix.surtitre + " · " + j.long, j.question, j.intro)}
      <div style="display:flex;flex-direction:column;gap:10px" id="opts"></div>
    </div>
    <div class="actions"><button class="btn" id="ok" disabled>${T.choix.bouton}</button><button class="link" id="back">${T.choix.retour}</button></div>`, s => {
    j.options.forEach((o, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.style.animation = `stopin .6s ${.15 + i * .1}s both`;
      b.innerHTML = `<span class="med">${o.ico}</span><span><b>${o.t}</b><span class="t">${o.d}</span></span>`;
      b.onclick = () => {
        $$(".opt", s).forEach(x => x.classList.toggle("sel", x === b));
        S.choix = o.id; S.resume = o.resume || o.t; essais.push(o.t); $("#ok").disabled = false; vib(12);
      };
      $("#opts").appendChild(b);
    });
    $("#back").onclick = () => { note("Retour", "A voulu changer de jour (était sur " + j.long + ")"); depart(); };
    $("#ok").onclick = () => { note("Activité", S.resume + (essais.length > 1 ? " · a hésité : " + essais.join(" → ") : "")); programme(); };
  });
}

/* ============ 4. Feuille de route ============ */
function programme() {
  const j = JOURS[S.jour], p = etapes(), P = T.programme;
  ecran(4, `
    <div class="body">
      <div>
        <div class="kicker">${P.surtitre}</div>
        <h2 class="title">${P.titre}</h2>
        <div class="meta"><span class="chip">${j.long}</span><span class="chip">${p[0].h} → ${p[p.length - 1].h}</span><span class="chip">${P.transport}</span></div>
      </div>
      <div class="panel route">
        ${p.map((x, i) => `<div class="stop" style="animation-delay:${.3 + i * .25}s"><time>${x.h}</time><div><b>${x.titre}</b><div class="l">${x.lieu}</div>${x.note ? `<div class="n">${x.note}</div>` : ""}</div></div>`).join("")}
      </div>
    </div>
    <div class="actions"><button class="btn" id="ok">${P.bouton}</button></div>`, () => {
    $("#ok").onclick = () => { vib(12); note("Programme", "Feuille de route consultée"); reglement(); };
  });
}

/* ============ 5. Règlement (cartes) ============ */
function reglement() {
  const R = T.reglement, A = R.articles;
  let i = 0;
  ecran(5, `
    <div class="body">
      ${entete(R.surtitre, R.titre, "")}
      <div class="deck" id="deck">${A.map((a, k) => `<article class="art" style="z-index:${A.length - k}"><span class="n">Article ${k + 1} / ${A.length}</span><p>${a}</p><div class="par"><span>Paraphe</span><i>${R.paraphe}</i></div></article>`).join("")}</div>
      <div class="dots">${A.map(() => "<i></i>").join("")}</div>
    </div>
    <div class="actions"><button class="btn" id="ok">${R.bouton}</button></div>`, s => {
    const cartes = $$(".art", s), dots = $$(".dots i", s);
    const ranger = () => cartes.forEach((c, k) => { c.classList.toggle("b1", k === i + 1); c.classList.toggle("b2", k === i + 2); if (k > i + 2) c.style.opacity = 0; else if (k > i) c.style.opacity = ""; });
    ranger();
    let occupe = false;
    $("#ok").onclick = () => {
      if (i >= A.length) { note("Règlement", "Les " + A.length + " articles ont été paraphés"); return signature(); }
      if (occupe) return; occupe = true;
      $(".par i", cartes[i]).classList.add("w"); dots[i].classList.add("on"); vib(15);
      setTimeout(() => {
        cartes[i].classList.add("gone"); i++; ranger(); occupe = false;
        if (i >= A.length) { $("#ok").textContent = R.boutonFin; CIEL.scintille(2500); }
      }, 650);
    };
  });
}

/* ============ 6. Signature ============ */
function signature() {
  const G = T.signature, autres = Object.entries(JOURS).filter(([k]) => k !== S.jour);
  ecran(6, `
    <div class="body">
      ${entete(G.surtitre, G.titre, "")}
      <div class="sheet2">
        <div class="top2"><span>${G.mention}</span><button type="button" id="clr">${G.effacer}</button></div>
        <canvas id="sig"></canvas>
        <div class="base">✕ ${G.ligne}</div>
      </div>
      <div class="panel extra"><b>${G.autres}</b>
        <div class="chips">${autres.map(([k, j]) => `<button type="button" data-k="${k}">${j.tableau} · ${j.plage.slice(0, 5)}</button>`).join("")}</div>
      </div>
    </div>
    <div class="actions"><p class="hint" id="w"></p><button class="btn" id="ok">${G.bouton}</button></div>`, s => {
    $$(".chips button", s).forEach(b => b.onclick = () => { b.classList.toggle("sel"); vib(8); });
    const cv = $("#sig"), x = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 3);
    const r = cv.getBoundingClientRect(); cv.width = r.width * dpr; cv.height = r.height * dpr; x.scale(dpr, dpr);
    x.lineCap = x.lineJoin = "round"; x.strokeStyle = "#1f3bb3";
    let bas = false, trace = 0, last = null;
    const pos = e => { const b = cv.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top, t: performance.now() }; };
    cv.onpointerdown = e => { bas = true; cv.setPointerCapture(e.pointerId); last = pos(e); };
    cv.onpointermove = e => {
      if (!bas) return; const p = pos(e);
      const v = Math.hypot(p.x - last.x, p.y - last.y) / Math.max(1, p.t - last.t);
      x.lineWidth = Math.max(1.4, 3.4 - v * 1.2);
      x.beginPath(); x.moveTo(last.x, last.y); x.lineTo(p.x, p.y); x.stroke(); last = p; trace++;
    };
    cv.onpointerup = cv.onpointercancel = () => { bas = false; };
    $("#clr").onclick = () => { x.clearRect(0, 0, cv.width, cv.height); trace = 0; };
    $("#ok").onclick = () => {
      if (trace < 10) { $("#w").textContent = G.manque; $("#w").className = "hint warn"; const b = $("#ok"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); vib(60); return; }
      S.sig = cv.toDataURL("image/png"); S.signe = true;
      S.autres = $$(".chips button.sel", s).map(b => JOURS[b.dataset.k].long);
      note("Signature", "Signé" + (S.autres.length ? " · aussi dispo : " + S.autres.join(", ") : " · aucun autre créneau coché"));
      FX.pluie(); CIEL.scintille(6000); vib([30, 50, 30]);
      envoyer("📋 Klara a signé le programme : " + JOURS[S.jour].long);
      billet();
    };
  });
}

/* ============ 7. Billet ============ */
function billet() {
  const B = T.billet, j = JOURS[S.jour], p = etapes();
  const barres = Array.from({ length: 34 }, () => `<i style="width:${1 + Math.random() * 3 | 0}px"></i>`).join("");
  ecran(7, `
    <div class="body">
      <div class="pass">
        <div class="ph"><b>${B.entete}</b><span>${B.code}</span></div>
        <div class="route2"><div>${B.passagere}<small>${B.passagereRole}</small></div><span class="mid"></span><div class="r">${B.pilote}<small>${B.piloteRole}</small></div></div>
        <div class="day">${j.long}</div>
        <div class="grid">
          <div><small>Récupération</small>${p[0].h} chez toi</div>
          <div><small>Fin de mission</small>${p[p.length - 1].h}</div>
          <div><small>Programme</small>${S.resume}</div>
          <div><small>Transport</small>Scooter Xmax 125</div>
        </div>
        <div class="stamp">${B.tampon}</div>
        <div class="perf"></div>
        <div class="foot">${S.sig ? `<img src="${S.sig}" alt="Signature">` : ""}<div class="bar">${barres}</div></div>
      </div>
      <div><div class="cdl">${B.compte}</div><div class="cd" id="cd"></div></div>
    </div>
    <div class="actions">
      <button class="btn" id="suivi">${B.boutonSuivi}</button>
      <button class="btn ghost" id="cal">${B.boutonAgenda}</button>
      <button class="link" id="mod">${B.modifier}</button>
    </div>`, () => {
    const cible = quand(p[0].h);
    const tick = () => {
      let s = Math.max(0, Math.round((cible - Date.now()) / 1000));
      const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      $("#cd").innerHTML = v.map((n, i) => `<div><b>${String(n).padStart(2, "0")}</b><small>${["jours", "heures", "min", "sec"][i]}</small></div>`).join("");
    };
    tick(); timers.push(setInterval(tick, 1000));
    $("#suivi").onclick = () => { vib(12); suivi(); };
    $("#cal").onclick = () => { agenda(); note("Agenda", "A ajouté le rendez-vous à son agenda"); };
    $("#mod").onclick = () => { note("Modification", "A rouvert le choix du créneau"); S.signe = false; S.faits = []; garder(); depart(); };
  });
}

function agenda() {
  const j = JOURS[S.jour], p = etapes();
  const t = h => j.date.replace(/-/g, "") + "T" + h.replace(":", "") + "00";
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RDV//FR", "BEGIN:VEVENT", "UID:rdv003-" + j.date + "@programme",
    "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART:" + t(p[0].h), "DTEND:" + t(p[p.length - 1].h), "SUMMARY:" + T.billet.titreAgenda,
    "DESCRIPTION:" + p.map(x => x.h + " " + x.titre + " (" + x.lieu + ")").join("\\n"), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "programme-officiel.ics"; a.click();
}

/* ============ 8. Suivi du jour J ============ */
function statut(h) {
  const t = quand(h), diff = Math.round((Date.now() - t) / 60000), U = T.suivi;
  if (diff < -1) {
    const m = -diff;
    if (m > 12 * 60) return { c: "wait", txt: fill(U.prevu, { jour: JOURS[S.jour].long.split(" ").slice(0, 2).join(" ") }), diff };
    return { c: "soon", txt: fill(U.dans, { m: m >= 60 ? Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") : m + " min" }), diff };
  }
  if (diff <= 5) return { c: "ok", txt: U.alheure, diff };
  return { c: "late", txt: fill(U.retard, { m: diff }), diff };
}
function suivi() {
  const U = T.suivi, p = etapes(), n = S.faits.length, total = p.length;
  if (n >= total) return mission();
  const e = p[n], st = statut(e.h), pc = Math.round(n / total * 100), C = 2 * Math.PI * 52;
  ecran(8, `
    <div class="body">
      <div class="track">
        <div class="ring"><svg viewBox="0 0 120 120"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e3a8"/><stop offset="1" stop-color="#b8893b"/></linearGradient></defs>
          <circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" id="fg" cx="60" cy="60" r="52" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>
          <div class="pc"><div><b id="pc">0%</b><small>accompli</small></div></div></div>
        <div><div class="kicker">${U.surtitre}</div><h2 class="title" style="font-size:clamp(1.3rem,3.2vh,1.6rem)">${JOURS[S.jour].long}</h2><p class="lead" style="display:block">${fill(U.etape, { n: n + 1, t: total })}</p></div>
      </div>
      <div class="panel now">
        <div class="k"><span class="kicker" style="flex:1">En cours</span><span class="badge ${st.c}" id="badge">${st.txt}</span></div>
        <time>${e.h}</time><b>${e.titre}</b><div class="l">${e.lieu}</div>${e.note ? `<div class="n">${e.note}</div>` : ""}
      </div>
      <div class="panel list">
        ${p.map((x, k) => { const f = S.faits[k]; return `<div class="li ${f ? "done" : k === n ? "cur" : ""}"><span class="c">${f ? "✓" : ""}</span><time>${x.h}</time><span>${x.titre}</span>${f ? `<em class="${f.ecart > 5 ? "late" : ""}">${f.h}${f.ecart > 0 ? " +" + f.ecart : ""}</em>` : "<em></em>"}</div>`; }).join("")}
      </div>
    </div>
    <div class="actions">
      <button class="btn" id="ok">${U.bouton}</button>
      <div style="display:flex;justify-content:space-between">${n ? `<button class="link" id="undo">${U.annuler}</button>` : "<span></span>"}<button class="link" id="back">${U.retour}</button></div>
    </div>`, () => {
    requestAnimationFrame(() => setTimeout(() => { $("#fg").style.strokeDashoffset = C * (1 - pc / 100); compteur($("#pc"), Math.max(0, pc - 25), pc); }, 60));
    timers.push(setInterval(() => { const s2 = statut(e.h); $("#badge").className = "badge " + s2.c; $("#badge").textContent = s2.txt; }, 20000));
    $("#ok").onclick = () => {
      const s2 = statut(e.h), ecart = Math.max(0, s2.diff);
      S.faits.push({ h: hm(new Date()), ecart }); garder();
      note("Jour J · " + e.titre, "cochée à " + hm(new Date()) + (ecart > 0 ? " (+" + ecart + " min)" : " (à l'heure)"));
      const r = $("#ok").getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top, 70); vib([20, 30, 20]);
      suivi();
    };
    $("#undo") && ($("#undo").onclick = () => { S.faits.pop(); garder(); suivi(); });
    $("#back").onclick = billet;
  });
}
function compteur(el, a, b) {
  const t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(a + (b - a) * (1 - Math.pow(1 - k, 3))) + "%"; if (k < 1) requestAnimationFrame(f); })(t0);
}
function mission() {
  const U = T.suivi, p = etapes(), ok = S.faits.filter(f => f.ecart <= 5).length;
  const retard = S.faits.reduce((a, f) => a + f.ecart, 0);
  const pire = S.faits.findIndex(f => f.ecart > 5);
  ecran(8, `
    <div class="body fin">
      <div class="trophy">🏆</div>
      <div><div class="kicker" style="justify-content:center">${JOURS[S.jour].long} · 100%</div><h2 class="title">${U.finTitre}</h2></div>
      <div class="panel">
        <div class="score"><div><b>${ok} / ${p.length}</b><small>${U.finAlheure}</small></div><div><b>${retard}</b><small>${U.finRetard}</small></div></div>
        <p class="verdict">${pire < 0 ? U.finParfait : fill(U.finAvecRetard, { etape: p[pire].titre })}</p>
      </div>
    </div>
    <div class="actions"><button class="btn ghost" id="back">${U.finBouton}</button><button class="link" id="undo">${U.annuler}</button></div>`, () => {
    FX.pluie(); CIEL.scintille(8000);
    $("#back").onclick = programme;
    $("#undo").onclick = () => { S.faits.pop(); garder(); suivi(); };
    if (!S.finEnvoye) { S.finEnvoye = true; garder(); envoyer("🏁 Mission accomplie : " + JOURS[S.jour].long); }
  });
}

/* ---------- Mail récap (uniquement depuis le site en ligne) ---------- */
let dernierEnvoi = 0;
function envoyer(sujet) {
  if (!location.hostname.endsWith("github.io") || Date.now() - dernierEnvoi < 15000) return;
  dernierEnvoi = Date.now();
  const p = etapes(), j = JOURS[S.jour];
  const corps = {
    access_key: W3F_KEY, subject: sujet, from_name: "Programme officiel",
    "RÉSUMÉ": `${j.long} · ${S.resume}\n` + p.map((x, k) => x.h + "  " + x.titre + " — " + x.lieu + (S.faits[k] ? "  ✓ " + S.faits[k].h : "")).join("\n") + (S.autres.length ? `\nAussi dispo : ${S.autres.join(", ")}` : ""),
    "Ton lien de suivi (pour ton téléphone)": location.origin + location.pathname + "?suivi=" + S.jour + "-" + S.choix,
    ...S.journal, "Durée du parcours": depuis(S.debut)
  };
  const poster = reste => fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(corps), keepalive: true })
    .then(r => { if (!r.ok) throw new Error(); })
    .catch(() => { if (reste) setTimeout(() => poster(reste - 1), 2500); else dernierEnvoi = 0; });
  poster(2);
}

/* =====================================================================
   DÉCOR : Paris la nuit (tour Eiffel, immeubles haussmanniens, scooter, neige)
   ===================================================================== */
const CIEL = (() => {
  const c = $("#sky"), x = c.getContext("2d");
  let W, H, dpr, hz, etoiles, loin, imm, flocons, lampes, cam = 0, scint = 0, scoot = -300, sparks = [];
  const api = { cam: 0, scintille(ms) { scint = Math.max(scint, performance.now() + ms); } };
  const R = (a, b) => a + Math.random() * (b - a);
  function init() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; hz = H * .8;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    etoiles = Array.from({ length: 110 }, () => ({ x: R(0, W), y: R(0, hz * .7), r: R(.3, 1.3), p: R(0, 7) }));
    loin = []; for (let px = -120; px < W + 120; px += R(14, 30)) loin.push({ x: px, h: R(14, 46) });
    imm = []; let px = -140;
    while (px < W + 140) {
      const w = R(70, 120), h = R(H * .13, H * .22), cols = Math.max(3, w / 22 | 0), rows = Math.max(3, h / 26 | 0);
      imm.push({ x: px, w, h, cols, rows, win: Array.from({ length: cols * rows }, () => Math.random() < .42 ? R(.55, 1) : 0), chem: Array.from({ length: 2 + Math.random() * 2 | 0 }, () => R(.1, .85)) });
      px += w + R(0, 3);
    }
    lampes = []; for (let lx = 40; lx < W + 200; lx += 150) lampes.push(lx);
    flocons = Array.from({ length: Math.round(W / 4) }, () => ({ x: R(0, W), y: R(0, H), z: R(.3, 1), o: R(0, 7) }));
  }
  addEventListener("resize", init); init();

  function tour(cx, base, h, t) {
    const w = h * .36;
    x.save();
    const g = x.createLinearGradient(0, base - h, 0, base);
    g.addColorStop(0, "#f7d488"); g.addColorStop(.5, "#d99a3e"); g.addColorStop(1, "#8a5a22");
    x.fillStyle = g; x.globalAlpha = .9;
    x.beginPath();
    x.moveTo(cx - w / 2, base);
    x.quadraticCurveTo(cx - w * .34, base - h * .12, cx - w * .3, base - h * .2);
    x.lineTo(cx - w * .17, base - h * .42);
    x.quadraticCurveTo(cx - w * .06, base - h * .7, cx - w * .025, base - h * .9);
    x.lineTo(cx, base - h);
    x.lineTo(cx + w * .025, base - h * .9);
    x.quadraticCurveTo(cx + w * .06, base - h * .7, cx + w * .17, base - h * .42);
    x.lineTo(cx + w * .3, base - h * .2);
    x.quadraticCurveTo(cx + w * .34, base - h * .12, cx + w / 2, base);
    x.closePath();
    x.moveTo(cx + w * .36, base); x.quadraticCurveTo(cx, base - h * .3, cx - w * .36, base); x.closePath();
    x.fill("evenodd");
    x.globalAlpha = 1; x.fillStyle = "#3a2410";
    [[.2, .62], [.42, .36]].forEach(([k, ww]) => x.fillRect(cx - w * ww / 2, base - h * k - 2, w * ww, 3));
    // halo
    const hg = x.createRadialGradient(cx, base - h * .45, 0, cx, base - h * .45, h * .7);
    hg.addColorStop(0, "#e9a84a30"); hg.addColorStop(1, "#e9a84a00");
    x.fillStyle = hg; x.fillRect(cx - h, base - h * 1.2, h * 2, h * 1.3);
    // phare tournant
    const a = t / 2600;
    x.globalCompositeOperation = "lighter";
    [a, a + Math.PI].forEach(an => {
      const dx = Math.cos(an), len = W * .9;
      if (Math.abs(dx) < .05) return;
      const bg = x.createLinearGradient(cx, 0, cx + dx * len, 0);
      bg.addColorStop(0, "#fff1c055"); bg.addColorStop(1, "#fff1c000");
      x.fillStyle = bg; x.beginPath(); x.moveTo(cx, base - h);
      x.lineTo(cx + dx * len, base - h - 30 * Math.abs(dx)); x.lineTo(cx + dx * len, base - h + 30 * Math.abs(dx)); x.closePath(); x.fill();
    });
    // scintillement
    if (performance.now() < scint) {
      for (let i = 0; i < 9; i++) {
        const yy = R(0, .95), ww = w * (yy < .2 ? .5 - yy : yy < .42 ? .3 - (yy - .2) * .6 : .17 - (yy - .42) * .3);
        sparks.push({ x: cx + R(-ww, ww), y: base - h * yy, l: 1 });
      }
    }
    sparks = sparks.filter(s => (s.l -= .06) > 0);
    sparks.forEach(s => { x.fillStyle = `rgba(255,255,255,${s.l})`; x.beginPath(); x.arc(s.x, s.y, 1.3, 0, 7); x.fill(); });
    x.globalCompositeOperation = "source-over";
    x.fillStyle = "#fff"; x.globalAlpha = .6 + .4 * Math.sin(t / 200); x.beginPath(); x.arc(cx, base - h, 2.2, 0, 7); x.fill();
    x.restore();
  }

  function scooter(sx, y, t) {
    x.save(); x.translate(sx, y);
    // faisceau
    x.globalCompositeOperation = "lighter";
    const fg = x.createLinearGradient(30, 0, 170, 0); fg.addColorStop(0, "#ffe9b055"); fg.addColorStop(1, "#ffe9b000");
    x.fillStyle = fg; x.beginPath(); x.moveTo(30, -16); x.lineTo(170, -2); x.lineTo(170, 18); x.lineTo(30, -10); x.fill();
    x.globalCompositeOperation = "source-over";
    x.fillStyle = "#0008"; x.beginPath(); x.ellipse(0, 11, 44, 4, 0, 0, 7); x.fill();
    // roues
    x.fillStyle = "#0b0c10"; [-26, 26].forEach(w => { x.beginPath(); x.arc(w, 2, 9.5, 0, 7); x.fill(); x.strokeStyle = "#555b66"; x.lineWidth = 2; x.beginPath(); x.arc(w, 2, 5, 0, 7); x.stroke(); });
    // carrosserie gris Nardo
    const cg = x.createLinearGradient(0, -24, 0, 4); cg.addColorStop(0, "#b4b8bd"); cg.addColorStop(1, "#6c7178");
    x.fillStyle = cg; x.beginPath();
    x.moveTo(-38, -2); x.quadraticCurveTo(-36, -16, -18, -16); x.lineTo(4, -12); x.lineTo(16, -4); x.lineTo(24, -18); x.lineTo(30, -30); x.lineTo(36, -28); x.lineTo(34, -12); x.lineTo(28, 0); x.closePath(); x.fill();
    x.fillStyle = "#1a1c22"; x.fillRect(-30, -20, 30, 4);
    x.fillStyle = "#ffe9b0"; x.beginPath(); x.arc(34, -20, 2.6, 0, 7); x.fill();
    x.fillStyle = "#ff3b30"; x.fillRect(-39, -10, 3, 3);
    // pilote (cheveux bruns, barbe) et passagère (blonde)
    x.fillStyle = "#1e2230"; x.beginPath(); x.moveTo(-6, -20); x.lineTo(6, -20); x.lineTo(10, -42); x.lineTo(-2, -44); x.closePath(); x.fill();
    x.strokeStyle = "#1e2230"; x.lineWidth = 4; x.beginPath(); x.moveTo(6, -38); x.lineTo(26, -28); x.stroke();
    x.fillStyle = "#2b2f3a"; x.beginPath(); x.arc(4, -50, 8, 0, 7); x.fill();
    x.fillStyle = "#e9c77b"; x.fillRect(8, -52, 4, 3);
    x.fillStyle = "#3d2a1d"; x.beginPath(); x.moveTo(-22, -20); x.lineTo(-10, -20); x.lineTo(-8, -40); x.lineTo(-20, -40); x.closePath(); x.fill();
    x.fillStyle = "#f2ede4"; x.beginPath(); x.arc(-14, -47, 7.5, 0, 7); x.fill();
    const fl = Math.sin(t / 120) * 3;
    x.fillStyle = "#ecd08a"; x.beginPath(); x.moveTo(-20, -48); x.quadraticCurveTo(-34, -44 + fl, -42, -34 + fl); x.quadraticCurveTo(-30, -38, -20, -40); x.fill();
    x.restore();
  }

  function frame(t) {
    cam += (api.cam * 14 - cam) * .04;
    const g = x.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, "#04050b"); g.addColorStop(.55, "#0c1130"); g.addColorStop(1, "#2a1d3a");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // étoiles
    etoiles.forEach(s => { x.globalAlpha = .35 + .65 * Math.abs(Math.sin(t / 900 + s.p)); x.fillStyle = "#fff"; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill(); });
    x.globalAlpha = 1;
    // lune
    const mx = W * .9 - cam * .1, my = H * .075;
    const mg = x.createRadialGradient(mx, my, 0, mx, my, 90); mg.addColorStop(0, "#fff6dd55"); mg.addColorStop(1, "#fff6dd00");
    x.fillStyle = mg; x.fillRect(mx - 90, my - 90, 180, 180);
    x.fillStyle = "#f4ead0"; x.beginPath(); x.arc(mx, my, 18, 0, 7); x.fill();
    x.fillStyle = "#0b0f28"; x.beginPath(); x.arc(mx + 8, my - 5, 16, 0, 7); x.fill();
    // lueur de la ville
    const lg = x.createRadialGradient(W / 2, hz, 0, W / 2, hz, W);
    lg.addColorStop(0, "#d98b4a40"); lg.addColorStop(1, "#d98b4a00");
    x.fillStyle = lg; x.fillRect(0, hz - W, W, W);
    // toits lointains + tour
    x.fillStyle = "#121630";
    x.save(); x.translate(-cam * .25, 0);
    loin.forEach(b => x.fillRect(b.x, hz - H * .2 - b.h, 30, b.h + H * .2));
    x.restore();
    tour(W * .7 - cam * .35, hz - H * .19, Math.min(H * .42, 360), t);
    // immeubles haussmanniens
    x.save(); x.translate(-cam * .6, 0);
    imm.forEach(b => {
      const top = hz - b.h;
      x.fillStyle = "#0d0f1c"; x.fillRect(b.x, top, b.w, b.h);
      x.fillStyle = "#151829"; x.beginPath(); x.moveTo(b.x - 2, top); x.lineTo(b.x + 10, top - 22); x.lineTo(b.x + b.w - 10, top - 22); x.lineTo(b.x + b.w + 2, top); x.fill();
      x.fillStyle = "#0d0f1c"; b.chem.forEach(k => x.fillRect(b.x + b.w * k, top - 32, 7, 12));
      const cw = (b.w - 16) / b.cols;
      for (let r = 0; r < b.rows; r++) for (let q = 0; q < b.cols; q++) {
        const v = b.win[r * b.cols + q], wx = b.x + 8 + q * cw + cw * .25, wy = top + 10 + r * 26;
        if (wy > hz - 18) continue;
        if (v) { x.fillStyle = `rgba(255,${180 + v * 40 | 0},${110 + v * 40 | 0},${.55 + v * .4})`; x.fillRect(wx, wy, cw * .5, 14); }
        else { x.fillStyle = "#171a2c"; x.fillRect(wx, wy, cw * .5, 14); }
        if (r === 1 || r === 4) { x.fillStyle = "#06070d"; x.fillRect(b.x + 4, wy + 15, b.w - 8, 2); }
      }
    });
    x.restore();
    // rue mouillée
    const rg = x.createLinearGradient(0, hz, 0, H); rg.addColorStop(0, "#0b0c16"); rg.addColorStop(1, "#05060b");
    x.fillStyle = rg; x.fillRect(0, hz, W, H - hz);
    // lampadaires + reflets
    x.save(); x.translate(-((cam * .9) % 150), 0);
    lampes.forEach(lx => {
      x.fillStyle = "#05060b"; x.fillRect(lx, hz - 70, 3, 72);
      const lg2 = x.createRadialGradient(lx + 1, hz - 72, 0, lx + 1, hz - 72, 46); lg2.addColorStop(0, "#ffd48acc"); lg2.addColorStop(.2, "#ffd48a44"); lg2.addColorStop(1, "#ffd48a00");
      x.fillStyle = lg2; x.fillRect(lx - 46, hz - 118, 94, 92);
      const rf = x.createLinearGradient(0, hz, 0, H); rf.addColorStop(0, "#ffd48a40"); rf.addColorStop(1, "#ffd48a00");
      x.fillStyle = rf; x.fillRect(lx - 3, hz + 2, 8, H - hz);
    });
    x.restore();
    // scooter
    scoot += 1.5; if (scoot > W + 1100) scoot = -300;
    if (scoot < W + 200) scooter(scoot, hz + (H - hz) * .45, t);
    // neige
    flocons.forEach(f => {
      f.y += .4 + f.z * 1.1; f.x += Math.sin((f.y + f.o * 60) / 50) * .5 * f.z;
      if (f.y > H) { f.y = -4; f.x = R(0, W); }
      x.globalAlpha = .25 + f.z * .6; x.fillStyle = "#fff"; x.beginPath(); x.arc(f.x, f.y, .5 + f.z * 1.8, 0, 7); x.fill();
    });
    x.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return api;
})();

/* ---------- Confettis dorés ---------- */
const FX = (() => {
  const c = $("#fx"), x = c.getContext("2d");
  let P = [], on = false;
  const size = () => { c.width = innerWidth * Math.min(devicePixelRatio || 1, 2); c.height = innerHeight * Math.min(devicePixelRatio || 1, 2); x.setTransform(c.width / innerWidth, 0, 0, c.height / innerHeight, 0, 0); };
  addEventListener("resize", size); size();
  const cols = ["#f7e3a8", "#e9c77b", "#c99a4a", "#fff6dd", "#b8893b"];
  function loop() {
    x.clearRect(0, 0, innerWidth, innerHeight);
    P = P.filter(p => p.l > 0);
    P.forEach(p => {
      p.vy += .18; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= .008;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.min(1, p.l * 2);
      x.fillStyle = p.c; if (p.s) { x.beginPath(); x.arc(0, 0, p.w / 2, 0, 7); x.fill(); } else x.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2);
      x.restore();
    });
    if (P.length) requestAnimationFrame(loop); else { on = false; x.clearRect(0, 0, innerWidth, innerHeight); }
  }
  const go = () => { if (!on) { on = true; requestAnimationFrame(loop); } };
  return {
    burst(cx, cy, n = 60) { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 3 + Math.random() * 7; P.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 0, vr: (Math.random() - .5) * .4, w: 4 + Math.random() * 7, c: cols[Math.random() * 5 | 0], l: 1, s: Math.random() < .3 }); } go(); },
    pluie() { for (let i = 0; i < 140; i++) P.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .6, vx: (Math.random() - .5) * 2, vy: Math.random() * 2, r: 0, vr: (Math.random() - .5) * .3, w: 5 + Math.random() * 7, c: cols[Math.random() * 5 | 0], l: 1.4, s: Math.random() < .3 }); go(); }
  };
})();

/* ---------- Démarrage ---------- */
(function start() {
  const q = new URLSearchParams(location.search).get("suivi");
  if (q) {
    const [jour, ch] = q.split("-");
    if (JOURS[jour]) {
      if (S.jour !== jour || S.choix !== ch) { S.jour = jour; S.choix = ch; S.faits = []; }
      const o = JOURS[jour].options.find(o => o.id === ch);
      S.resume = o ? (o.resume || o.t) : S.resume; S.signe = true; garder();
      return suivi();
    }
  }
  if (S.signe && S.jour) return billet();
  S.debut = Date.now();
  enveloppe();
})();
