/* =====================================================================
   PROGRAMME OFFICIEL : TOUS LES TEXTES SONT DANS CE BLOC
   Les mots entre <em>…</em> s'affichent en doré italique.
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
    surtitre: "Rendez-vous romantique n°3",
    titre: "Programme officiel",
    tampon: "Urgent",
    salut: "Chère Klara,",
    paragraphes: [
      "Pour ne plus rater l'organisation et pouvoir se concentrer sur ce qui importe (toi).",
      "Notre prochain rendez-vous sera rythmé par un programme précis, qu'on devra respecter sous peine de sanctions."
    ],
    objet: "PS : choisir ton créneau, valider le programme, signer le règlement.",
    signature: "Thomas",
    fonction: "Le Grisson",
    bouton: "Ouvrir le dossier"
  },
  retour: "← Retour",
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
  choix: { surtitre: "Étape 2 · L'activité", bouton: "Valider ce choix" },
  programme: {
    surtitre: "Étape 3 · L'organisation",
    titre: "Ta feuille de <em>route</em>",
    transport: "🛵 Scooter",
    bouton: "Lire le règlement"
  },
  reglement: {
    surtitre: "Étape 4 · Le règlement",
    titre: "Paraphe chaque <em>règle</em>",
    paraphe: "K.",
    bouton: "Parapher",
    articles: [
      "Tout retard de plus d'1 minute est puni d'une sanction tirée au hasard.",
      "Il est formellement interdit d'aller au bar « L'Avant-Comptoir de la Terre ».",
      "Le casque est obligatoirement mis par le chauffeur. La passagère est chargée de bien s'accrocher.",
      "Les horaires ne peuvent être modifiés que si les deux amoureux se sont mis d'accord."
    ]
  },
  signature: {
    surtitre: "Étape 5 · La signature",
    titre: "Signe <em>ici</em>",
    mention: "Lu et approuvé,",
    effacer: "Effacer",
    ligne: "Signature de Klara",
    bouton: "Signer et valider",
    manque: "Il manque ta signature."
  },
  billet: {
    entete: "Carte d'embarquement",
    code: "RDV-003",
    passagere: "Klara", passagereRole: "Passagère",
    pilote: "Thomas", piloteRole: "Pilote",
    siegePilote: "PILOTE · 1A",
    siegePassagere: "KLARA · 1B",
    taPlace: "ta place",
    tampon: "Validé",
    compte: "Décollage dans",
    boutonSuivi: "Ouvrir le suivi du jour J",
    boutonAgenda: "Ajouter à mon agenda",
    modifier: "Modifier mon choix",
    titreAgenda: "Rendez-vous romantique avec Thomas"
  },
  suivi: {
    surtitre: "Jour J",
    etape: "Étape {n} / {t}",
    bouton: "C'est fait ✓",
    annuler: "Annuler la dernière étape",
    retour: "Retour au billet",
    prevu: "Prévu le {jour}",
    avant: "À valider avant {h}",
    reste: "Il reste {m}",
    limite: "Dernières minutes !",
    retard: "En retard de {m} min",
    finTitre: "Mission <em>accomplie</em>",
    finAlheure: "Étapes à l'heure",
    finSanctions: "Sanctions",
    finParfait: "Organisation parfaite. Aucune errance, aucun bar introuvable. La direction est fière.",
    finAvecRetard: "Sanctions appliquées pendant la soirée :",
    finBouton: "Revoir le programme"
  },
  sanction: {
    surtitre: "Article 1 · Sanction",
    titre: "Retard de <em>{m} min</em>",
    texte: "Posez chacun un doigt sur l'écran et ne bougez plus. Le hasard désigne le perdant.",
    attente: "Deux doigts, deux personnes",
    compte: "Ne bougez plus…",
    perdant: "Perdant",
    qui: "C'était le doigt de qui ?",
    solo: "Pas possible ? Tirage au sort",
    tirage: "Le hasard désigne…",
    roue: "Sanction tirée au sort",
    accepter: "Sanction acceptée",
    noms: ["Klara", "Thomas"],
    liste: [
      "Un shot 🥃",
      "Croquer dans un morceau de gingembre 🫚",
      "Parler à un inconnu dans la rue pendant 1 minute 🗣️",
      "Faire un compliment à un inconnu 💐",
      "Un shot, mais c'est le gagnant qui choisit lequel 🥃"
    ]
  }
};

/* Les 2 activités possibles, proposées pour chaque créneau */
const ACTIVITES = {
  tennis: { ico: "🎾", t: "Tennis", d: "Grand terrain, longs échanges, excuses faciles en cas de défaite." },
  marche: { ico: "🥨", t: "Un marché de Noël", d: "Chalets, bretzels, guirlandes. Le vin chaud attendra l'étape suivante." }
};
const RECUP = (h) => ({ h, titre: "Récupération chez toi", lieu: "Scooter · casque à mettre par le pilote", note: "Le pilote est déjà garé. Il connaît l'itinéraire." });
const TENNIS = (h) => ({ h, titre: "Match de tennis", lieu: "Court couvert réservé", note: "1 h de jeu." });
const MARCHE = (h) => ({ h, titre: "Marché de Noël", lieu: "Marché repéré à l'avance", note: "Balade, chalets et bretzels. Pas une minute d'errance." });
/* Le marché dure 1 h, sauf le samedi (1 h 30). Le trajet entre deux lieux compte environ 25 min. */
const VINCHAUD = (h) => ({ h, titre: "Vin chaud vs Ricard", lieu: "Bar repéré, testé et validé", note: "Nom révélé sur place. Le lieu a été inspecté en amont." });

const JOURS = {
  ven: {
    tableau: "VEN 04", long: "Vendredi 4 décembre", date: "2026-12-04", plage: "18:00–20:00",
    titre: "Tennis ou marché de Noël", question: "Ton activité de <em>18h</em>", intro: "Deux options, toutes repérées à l'avance.",
    programmes: {
      tennis: [RECUP("17:30"), TENNIS("18:00"), VINCHAUD("19:25"), { h: "20:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "Évaluation du programme à faire oralement sur le trajet." }],
      marche: [RECUP("17:30"), MARCHE("18:00"), VINCHAUD("19:25"), { h: "20:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "Évaluation du programme à faire oralement sur le trajet." }]
    }
  },
  sam: {
    tableau: "SAM 05", long: "Samedi 5 décembre", date: "2026-12-05", plage: "14:00–17:00",
    titre: "Tennis ou marché de Noël", question: "Ton activité de <em>14h</em>", intro: "Deux options, toutes repérées à l'avance.",
    programmes: {
      tennis: [RECUP("13:30"), TENNIS("14:00"), { h: "15:25", titre: "Chocolat chaud de récupération", lieu: "Salon de thé sélectionné", note: "Pas un verre : une boisson chaude, comme convenu." }, { h: "17:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "Ce soir, il y a un anniversaire. Mais c'est un autre dossier." }],
      marche: [RECUP("13:30"), MARCHE("14:00"), VINCHAUD("15:55"), { h: "17:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "Ce soir, il y a un anniversaire. Mais c'est un autre dossier." }]
    }
  },
  dim: {
    tableau: "DIM 06", long: "Dimanche 6 décembre", date: "2026-12-06", plage: "11:00–13:00",
    titre: "Tennis ou marché de Noël", question: "Ton activité de <em>11h</em>", intro: "Deux options, toutes repérées à l'avance.",
    programmes: {
      tennis: [RECUP("10:30"), TENNIS("11:00"), { h: "12:25", titre: "Brunch express", lieu: "Adresse sélectionnée à proximité", note: "Le perdant paie. Le gagnant reste humble, dans la mesure du possible." }, { h: "13:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "" }],
      marche: [RECUP("10:30"), MARCHE("11:00"), { h: "12:25", titre: "Brunch express", lieu: "Adresse sélectionnée à proximité", note: "Le café est prévu. Le réveil, avant." }, { h: "13:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "" }]
    }
  },
  lun: {
    tableau: "LUN 07", long: "Lundi 7 décembre", date: "2026-12-07", plage: "19:00–22:00",
    titre: "Tennis ou marché de Noël", question: "Ton activité de <em>19h</em>", intro: "Deux options, toutes repérées à l'avance. Le dîner suit.",
    programmes: {
      tennis: [RECUP("18:30"), TENNIS("19:00"), { h: "20:25", titre: "Dîner", lieu: "Table réservée", note: "Le perdant du match choisit le dessert. C'est le minimum." }, { h: "22:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "" }],
      marche: [RECUP("18:30"), MARCHE("19:00"), { h: "20:25", titre: "Dîner", lieu: "Table réservée", note: "Au chaud, après le froid." }, { h: "22:00", titre: "Fin de mission", lieu: "Retour en scooter", note: "" }]
    }
  }
};
const TOLERANCE = 1; // minutes de retard tolérées avant sanction
/* =========================== FIN DES TEXTES =========================== */

const W3F_KEY = "891a4803-9d12-4b21-8b51-e94873bcd39b";
/* Mode test : ?test dans l'adresse. Le programme démarre aujourd'hui, la 1re étape est déjà en retard. */
const TEST = new URLSearchParams(location.search).has("test");
const CLE = TEST ? "programme-test" : "programme-rdv3b";
if (TEST) try { localStorage.removeItem(CLE); } catch (e) {}
const T0 = Date.now();
let decalage = 0;
const maintenant = () => Date.now() + decalage;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $("#stage");
const T = TEXTES;
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const hm = d => d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

/* ---------- État (gardé sur le téléphone) ---------- */
const neuf = () => ({ debut: Date.now(), jour: null, choix: null, resume: "", sig: null, signe: false, faits: [], journal: {} });
let S;
try { S = JSON.parse(localStorage.getItem(CLE)) || neuf(); } catch (e) { S = neuf(); }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} };
function note(titre, txt) {
  const n = Object.keys(S.journal).length + 1;
  S.journal[String(n).padStart(3, "0") + " · " + titre] = txt + "  [" + new Date().toLocaleTimeString("fr-FR") + "]";
  garder();
}
const depuis = t => { const s = Math.round((Date.now() - t) / 1000); return (s >= 60 ? Math.floor(s / 60) + " min " : "") + (s % 60) + " s"; };
const etapes = () => {
  const brut = JOURS[S.jour].programmes[S.choix];
  if (!TEST) return brut;
  // Mode test : on décale tout le programme pour que la 1re étape soit déjà en retard de 3 min
  const m = h => +h.slice(0, 2) * 60 + +h.slice(3), base = m(brut[0].h) + 3;
  return brut.map(x => ({ ...x, h: hm(new Date(T0 + (m(x.h) - base) * 60000)) }));
};
const minutes = h => +h.slice(0, 2) * 60 + +h.slice(3);
const quand = h => {
  if (TEST) { const d = new Date(T0); d.setHours(+h.slice(0, 2), +h.slice(3), 0, 0); if (d - T0 < -12 * 3600000) d.setDate(d.getDate() + 1); if (d - T0 > 12 * 3600000) d.setDate(d.getDate() - 1); return d; }
  const [y, m, d] = JOURS[S.jour].date.split("-"); return new Date(+y, m - 1, +d, +h.slice(0, 2), +h.slice(3));
};
/* Heure limite d'une étape : sa propre heure + la tolérance (ex. récupération 13:30 → valider avant 13:31). */
const limite = k => { const d = quand(etapes()[k].h); return hm(new Date(d.getTime() + TOLERANCE * 60000)); };

/* ---------- Horloge ---------- */
const tickClock = () => { $("#clock").textContent = new Date().toLocaleTimeString("fr-FR"); };
tickClock(); setInterval(tickClock, 1000);

/* ---------- Changement d'écran ---------- */
let timers = [];
const NOMS = ["Enveloppe", "Lettre", "Choix du créneau", "Choix de l'activité", "Feuille de route", "Règlement", "Signature", "Billet", "Suivi du jour J"];
let ecranNom = null, ecranDepuis = Date.now();
function ecran(niveau, html, init, retour) {
  timers.forEach(clearInterval); timers = [];
  const nom = NOMS[niveau] + (niveau === 8 && S.jour && S.choix && S.faits.length >= etapes().length ? " (fin)" : "");
  if (nom !== ecranNom) {
    note("Écran", nom + (ecranNom ? "  ← après " + depuis(ecranDepuis) + " sur « " + ecranNom + " »" : ""));
    ecranNom = nom; ecranDepuis = Date.now();
  }
  $("#flow").style.width = Math.min(100, niveau / 8 * 100) + "%";
  CIEL.cam = niveau;
  const pose = () => {
    stage.innerHTML = `<section class="screen">${retour ? `<button class="back" id="retour">${T.retour}</button>` : ""}${html}</section>`;
    if (retour) $("#retour").onclick = () => { vib(8); note("Retour", "Bouton ← Retour depuis « " + ecranNom + " »"); retour(); };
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
  CIEL.scooterVite();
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
    </div>`, () => {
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
  }, enveloppe);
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
    <div class="actions"><button class="btn" id="ok" ${S.jour ? "" : "disabled"}>${D.bouton}</button></div>`, s => {
    Object.entries(JOURS).forEach(([k, j], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "row" + (S.jour === k ? " sel" : "");
      b.innerHTML = `<span class="d"><span class="tiles"></span><small>${j.plage}</small></span><span class="w"><b>${j.titre}</b><small>${j.long}</small></span><span class="s">${S.jour === k ? D.choisi : D.libre}</span>`;
      b.onclick = () => {
        $$(".row", s).forEach(r => { r.classList.toggle("sel", r === b); $(".s", r).textContent = r === b ? D.choisi : D.libre; });
        if (S.jour !== k) S.choix = null;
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
  }, lettre);
}

/* ============ 3. Choix de l'activité ============ */
function choix() {
  const j = JOURS[S.jour], essais = [];
  ecran(3, `
    <div class="body">
      ${entete(T.choix.surtitre + " · " + j.long, j.question, j.intro)}
      <div style="display:flex;flex-direction:column;gap:10px" id="opts"></div>
    </div>
    <div class="actions"><button class="btn" id="ok" ${S.choix ? "" : "disabled"}>${T.choix.bouton}</button></div>`, s => {
    Object.entries(ACTIVITES).forEach(([id, o], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "opt" + (S.choix === id ? " sel" : ""); b.style.animation = `stopin .6s ${.15 + i * .1}s both`;
      b.innerHTML = `<span class="med">${o.ico}</span><span><b>${o.t}</b><span class="t">${o.d}</span></span>`;
      b.onclick = () => {
        $$(".opt", s).forEach(x => x.classList.toggle("sel", x === b));
        S.choix = id; S.resume = o.t; essais.push(o.t); $("#ok").disabled = false; vib(12);
      };
      $("#opts").appendChild(b);
    });
    $("#ok").onclick = () => { note("Activité", S.resume + (essais.length > 1 ? " · a hésité : " + essais.join(" → ") : "")); programme(); };
  }, depart);
}

/* ============ 4. Feuille de route ============ */
function programme(depuisFin) {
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
    <div class="actions">${depuisFin ? "" : `<button class="btn" id="ok">${P.bouton}</button>`}</div>`, () => {
    if (!depuisFin) $("#ok").onclick = () => { vib(12); note("Programme", "Feuille de route consultée"); reglement(); };
  }, depuisFin ? mission : choix);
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
    const ranger = () => cartes.forEach((c, k) => { c.classList.toggle("b1", k === i + 1); c.classList.toggle("b2", k === i + 2); c.style.opacity = k > i + 2 ? 0 : ""; });
    ranger();
    let occupe = false;
    $("#ok").onclick = () => {
      if (occupe || i >= A.length) return; occupe = true;
      $(".par i", cartes[i]).classList.add("w"); dots[i].classList.add("on"); vib(15);
      setTimeout(() => {
        cartes[i].classList.add("gone"); i++; ranger(); occupe = false;
        if (i >= A.length) {
          $("#ok").disabled = true; CIEL.scintille(2500);
          note("Règlement", "Les " + A.length + " règles ont été paraphées");
          setTimeout(signature, 700);
        }
      }, 650);
    };
  }, programme);
}

/* ============ 6. Signature ============ */
function signature() {
  const G = T.signature;
  ecran(6, `
    <div class="body">
      ${entete(G.surtitre, G.titre, "")}
      <div class="sheet2">
        <div class="top2"><span>${G.mention}</span><button type="button" id="clr">${G.effacer}</button></div>
        <canvas id="sig"></canvas>
        <div class="base">✕ ${G.ligne}</div>
      </div>
    </div>
    <div class="actions"><p class="hint" id="w"></p><button class="btn" id="ok">${G.bouton}</button></div>`, () => {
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
      S.sig = cv.toDataURL("image/png"); S.signe = true; S.faits = [];
      note("Signature", "Programme signé");
      FX.pluie(); CIEL.scintille(6000); vib([30, 50, 30]);
      envoyer("📋 Klara a signé le programme : " + JOURS[S.jour].long + " · " + S.resume);
      billet();
    };
  }, reglement);
}

/* ============ 7. Billet ============ */
const scooterSVG = B => `
<svg viewBox="0 0 320 150" class="seatmap" aria-label="Plan du scooter : ta place est la place passagère">
  <defs>
    <linearGradient id="nardo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4c8cd"/><stop offset="1" stop-color="#6d7279"/></linearGradient>
    <linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e3a8"/><stop offset="1" stop-color="#c99a4a"/></linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <radialGradient id="phare"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".7"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="160" cy="138" rx="132" ry="6" fill="#000" opacity=".5"/>
  <circle cx="290" cy="70" r="34" fill="url(#phare)"/>
  <circle cx="74" cy="114" r="23" fill="#0b0c10" stroke="#3a3f4a" stroke-width="5"/><circle cx="74" cy="114" r="9" fill="#9aa0a8"/>
  <circle cx="252" cy="114" r="23" fill="#0b0c10" stroke="#3a3f4a" stroke-width="5"/><circle cx="252" cy="114" r="9" fill="#9aa0a8"/>
  <path d="M28 104 C28 82 46 72 70 72 L170 78 L196 92 L206 102 L120 108 Q80 112 28 104 Z" fill="url(#nardo)"/>
  <path d="M120 98 L214 98 L214 108 L120 108 Z" fill="#2a2d36"/>
  <path d="M196 96 L214 46 L232 40 L244 66 L272 98 L262 110 L222 110 Z" fill="url(#nardo)"/>
  <path d="M222 44 L232 12 L246 14 L238 44 Z" fill="#9fb6c8" opacity=".45"/>
  <path d="M206 40 L222 38" stroke="#1d1f26" stroke-width="5" stroke-linecap="round"/>
  <circle cx="250" cy="62" r="5" fill="#ffe9b0"/>
  <rect x="24" y="86" width="7" height="6" rx="1" fill="#ff3b30"/>
  <path d="M40 92 L180 94" stroke="#ffffff" stroke-opacity=".25" stroke-width="1.5"/>
  <rect x="134" y="66" width="52" height="12" rx="6" fill="#2b2e38" stroke="#5a606c" stroke-width="1.5"/>
  <text x="160" y="56" text-anchor="middle" font-family="JetBrains Mono" font-size="9" font-weight="700" fill="#8f96a3" letter-spacing="1">${B.siegePilote}</text>
  <rect x="78" y="58" width="54" height="14" rx="7" fill="url(#or)" filter="url(#glow)"/>
  <rect x="62" y="18" width="86" height="20" rx="10" fill="url(#or)"/>
  <text x="105" y="32" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#2a1c06" letter-spacing="1">${B.siegePassagere}</text>
  <path d="M105 38 L105 52" stroke="#e9c77b" stroke-width="2" stroke-dasharray="3 3"/>
  <text x="36" y="58" font-family="Caveat" font-size="20" font-weight="700" fill="#f7e3a8" transform="rotate(-8 36 58)">${B.taPlace}</text>
</svg>`;

function billet() {
  const B = T.billet, j = JOURS[S.jour], p = etapes();
  const barres = Array.from({ length: 30 }, () => `<i style="width:${1 + Math.random() * 3 | 0}px"></i>`).join("");
  ecran(7, `
    <div class="body">
      <div class="pass">
        <div class="ph"><b>${B.entete}</b><span>${B.code}</span></div>
        <div class="route2"><div>${B.passagere}<small>${B.passagereRole}</small></div><span class="mid"></span><div class="r">${B.pilote}<small>${B.piloteRole}</small></div></div>
        ${scooterSVG(B)}
        <div class="day">${j.long}</div>
        <div class="grid">
          <div><small>Récupération</small>${p[0].h} chez toi</div>
          <div><small>Fin de mission</small>${p[p.length - 1].h}</div>
          <div><small>Programme</small>${S.resume}</div>
          <div><small>Siège</small>1B · Passagère</div>
        </div>
        <div class="perf"></div>
        <div class="foot">${S.sig ? `<img src="${S.sig}" alt="Signature">` : ""}<div class="bar">${barres}</div></div>
        <div class="stamp">${B.tampon}</div>
      </div>
      <div><div class="cdl">${B.compte}</div><div class="cd" id="cd"></div></div>
    </div>
    <div class="actions">
      <button class="btn" id="suivi">${B.boutonSuivi}</button>
      <div style="display:flex;justify-content:space-between"><button class="link" id="cal">${B.boutonAgenda}</button><button class="link" id="mod">${B.modifier}</button></div>
    </div>`, () => {
    const cible = quand(p[0].h);
    const tick = () => {
      const s = Math.max(0, Math.round((cible - maintenant()) / 1000));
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
function statut(k) {
  const U = T.suivi, ms = maintenant() - quand(etapes()[k].h), avantLimite = TOLERANCE * 60000 - ms;
  if (ms < -12 * 3600000) return { c: "wait", txt: fill(U.prevu, { jour: JOURS[S.jour].long.split(" ").slice(0, 2).join(" ") }), diff: 0 };
  if (ms < 0) { const m = Math.ceil(-ms / 60000); return { c: "soon", txt: fill(U.reste, { m: m >= 60 ? Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") : m + " min" }), diff: 0 }; }
  if (avantLimite > 0) return { c: "ok", txt: U.limite, diff: 0 };
  const m = Math.max(1, Math.floor(ms / 60000));
  return { c: "late", txt: fill(U.retard, { m }), diff: m, retard: true };
}
function suivi() {
  const U = T.suivi, p = etapes(), n = S.faits.length, total = p.length;
  if (n >= total) return mission();
  const e = p[n], st = statut(n), pc = Math.round(n / total * 100), C = 2 * Math.PI * 52;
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
        <time>${e.h}</time><b>${e.titre}</b><div class="l">${e.lieu}</div>
        <div class="lim">${fill(U.avant, { h: limite(n) })}</div>
      </div>
      <div class="panel list">
        ${p.map((x, k) => { const f = S.faits[k]; return `<div class="li ${f ? "done" : k === n ? "cur" : ""}"><span class="c">${f ? (f.sanction ? "!" : "✓") : ""}</span><time>${x.h}</time><span>${x.titre}</span>${f ? `<em class="${f.retard ? "late" : ""}">${f.h}</em>` : "<em></em>"}</div>`; }).join("")}
      </div>
    </div>
    <div class="actions">
      <button class="btn" id="ok">${U.bouton}</button>
      <div style="display:flex;justify-content:space-between">${n ? `<button class="link" id="undo">${U.annuler}</button>` : "<span></span>"}<button class="link" id="back">${U.retour}</button></div>
    </div>`, () => {
    requestAnimationFrame(() => setTimeout(() => { $("#fg").style.strokeDashoffset = C * (1 - pc / 100); compteur($("#pc"), Math.max(0, pc - 25), pc); }, 60));
    timers.push(setInterval(() => { const s2 = statut(n); $("#badge").className = "badge " + s2.c; $("#badge").textContent = s2.txt; }, 15000));
    $("#ok").onclick = () => {
      const st2 = statut(n), ecart = st2.diff, enRetard = !!st2.retard;
      const f = { h: hm(new Date()), ecart, retard: enRetard };
      S.faits.push(f); garder();
      note("Jour J · " + e.titre, "validée à " + f.h + (enRetard ? " (" + ecart + " min de retard)" : " (dans les temps)"));
      if (enRetard) { vib([80, 60, 80]); return tribunal(ecart, e.titre, f); }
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

/* ============ Le tribunal du hasard (sanction) ============ */
function tribunal(retard, etape, fait) {
  const X = T.sanction;
  const ov = document.createElement("div");
  ov.className = "trib";
  ov.innerHTML = `
    <div class="trib-h"><div class="kicker">${X.surtitre}</div><h2 class="title">${fill(X.titre, { m: retard })}</h2><p class="lead" style="display:block">${X.texte}</p></div>
    <div class="zone" id="zone"><div class="zhint" id="zh">👆 👆<br>${X.attente}</div></div>
    <div class="trib-b" id="tb"><button class="link" id="solo">${X.solo}</button></div>`;
  document.body.appendChild(ov);
  requestAnimationFrame(() => ov.classList.add("on"));
  const zone = $("#zone", ov), zh = $("#zh", ov), tb = $("#tb", ov);
  const pts = new Map(); let timer = null, fini = false;
  const place = (p, e) => { const r = zone.getBoundingClientRect(); p.el.style.left = (e.clientX - r.left) + "px"; p.el.style.top = (e.clientY - r.top) + "px"; };
  const arm = () => {
    clearTimeout(timer);
    const ok = pts.size >= 2;
    zone.classList.toggle("arming", ok);
    zh.style.opacity = pts.size ? 0 : 1;
    if (ok) { vib(10); timer = setTimeout(choisir, 2600); }
  };
  zone.onpointerdown = e => {
    if (fini) return; e.preventDefault();
    const el = document.createElement("i"); el.className = "finger"; zone.appendChild(el);
    const p = { el }; pts.set(e.pointerId, p); place(p, e); arm();
  };
  zone.onpointermove = e => { const p = pts.get(e.pointerId); if (p && !fini) place(p, e); };
  zone.onpointerup = zone.onpointercancel = zone.onpointerleave = e => {
    if (fini) return; const p = pts.get(e.pointerId); if (!p) return;
    p.el.remove(); pts.delete(e.pointerId); arm();
  };
  function choisir() {
    fini = true; zone.classList.remove("arming");
    const arr = [...pts.values()], perdu = arr[Math.random() * arr.length | 0];
    arr.forEach(p => p.el.classList.add(p === perdu ? "lose" : "safe"));
    perdu.el.dataset.t = X.perdant;
    vib([100, 50, 200]); CIEL.flash();
    setTimeout(() => {
      tb.innerHTML = `<p class="qui">${X.qui}</p><div class="duo">${X.noms.map(nm => `<button class="btn ghost" data-n="${nm}">${nm}</button>`).join("")}</div>`;
      $$("[data-n]", tb).forEach(b => b.onclick = () => roue(b.dataset.n));
    }, 1300);
  }
  $("#solo", ov).onclick = () => {
    fini = true; clearTimeout(timer);
    zone.innerHTML = `<div class="reel"><small>${X.tirage}</small><b id="nm">…</b></div>`;
    tb.innerHTML = "";
    defile($("#nm", ov), X.noms, 2200, nm => { vib([100, 50, 200]); CIEL.flash(); setTimeout(() => roue(nm), 900); });
  };
  function roue(perdant) {
    zone.innerHTML = `<div class="reel big"><small>${X.roue} · ${perdant}</small><b id="sc">…</b></div>`;
    tb.innerHTML = "";
    const dejaTirees = S.faits.map(f => f.sanction).filter(Boolean);
    let restantes = X.liste.filter(x => !dejaTirees.includes(x));
    if (!restantes.length) restantes = X.liste.slice(); // toutes tirées : on repart de la liste complète
    defile($("#sc", ov), restantes, 3200, s => {
      vib([60, 40, 60]); FX.burst(innerWidth / 2, innerHeight / 2, 50);
      fait.sanction = s; fait.perdant = perdant; garder();
      note("Sanction", perdant + " · " + s + " (retard de " + retard + " min à « " + etape + " »)");
      tb.innerHTML = `<button class="btn" id="acc">${X.accepter}</button>`;
      $("#acc", ov).onclick = () => { ov.classList.remove("on"); setTimeout(() => ov.remove(), 350); suivi(); };
    });
  }
}
function defile(el, items, duree, fin) {
  const t0 = performance.now(); let last = -1, delai = 40;
  const choisi = items[Math.random() * items.length | 0];
  (function step() {
    const k = (performance.now() - t0) / duree;
    if (k >= 1) { el.textContent = choisi; el.classList.add("pop"); return fin(choisi); }
    let i; do { i = Math.random() * items.length | 0; } while (items.length > 1 && i === last);
    last = i; el.textContent = items[i]; el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); vib(5);
    delai = 40 + Math.pow(k, 2.2) * 380;
    setTimeout(step, delai);
  })();
}

function mission() {
  const U = T.suivi, p = etapes(), ok = S.faits.filter(f => !f.retard).length;
  const sanctions = S.faits.map((f, k) => f.sanction ? { ...f, etape: p[k].titre } : null).filter(Boolean);
  ecran(8, `
    <div class="body fin">
      <div class="trophy">🏆</div>
      <div><div class="kicker" style="justify-content:center">${JOURS[S.jour].long} · 100%</div><h2 class="title">${U.finTitre}</h2></div>
      <div class="panel">
        <div class="score"><div><b>${ok} / ${p.length}</b><small>${U.finAlheure}</small></div><div><b>${sanctions.length}</b><small>${U.finSanctions}</small></div></div>
        <p class="verdict">${sanctions.length ? U.finAvecRetard : U.finParfait}</p>
        ${sanctions.map(s => `<p class="sanc"><b>${s.perdant}</b> · ${s.sanction}<small>${s.etape}, ${s.ecart} min de retard</small></p>`).join("")}
      </div>
    </div>
    <div class="actions"><button class="btn ghost" id="back">${U.finBouton}</button><button class="link" id="undo">${U.annuler}</button></div>`, () => {
    FX.pluie(); CIEL.scintille(8000);
    $("#back").onclick = () => programme(true);
    $("#undo").onclick = () => { S.faits.pop(); garder(); suivi(); };
    if (!S.finEnvoye) { S.finEnvoye = true; garder(); envoyer("🏁 Mission accomplie : " + JOURS[S.jour].long + (sanctions.length ? " · " + sanctions.length + " sanction(s)" : "")); }
  });
}

/* ---------- Mail récap (uniquement depuis le site en ligne) ---------- */
let dernierEnvoi = 0;
let envoyeA = 0;
function envoyer(sujet, force) {
  if (!location.hostname.endsWith("github.io") || (!force && Date.now() - dernierEnvoi < 15000)) return;
  dernierEnvoi = Date.now(); envoyeA = Object.keys(S.journal).length;
  const pret = S.jour && S.choix, p = pret ? etapes() : [], j = JOURS[S.jour] || {};
  const corps = {
    access_key: W3F_KEY, subject: (TEST ? "🧪 TEST · " : "") + sujet, from_name: "Programme officiel",
    "Où elle en est": (S.signe ? "Programme signé" : "Pas encore signé") + " · dernier écran : " + (ecranNom || "?"),
    "RÉSUMÉ": !pret ? "Pas encore de créneau et d'activité choisis." : `${j.long} · ${S.resume}\n` + p.map((x, k) => { const f = S.faits[k]; return x.h + "  " + x.titre + " — " + x.lieu + (f ? "  ✓ " + f.h + (f.sanction ? "  ⚠ " + f.perdant + " : " + f.sanction : "") : ""); }).join("\n"),
    "Ton lien de suivi (pour ton téléphone)": pret ? location.origin + location.pathname + "?suivi=" + S.jour + "-" + S.choix : "—",
    ...S.journal, "Durée du parcours": depuis(S.debut)
  };
  const poster = reste => fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(corps), keepalive: true })
    .then(r => { if (!r.ok) throw new Error(); })
    .catch(() => { if (reste) setTimeout(() => poster(reste - 1), 2500); else dernierEnvoi = 0; });
  poster(2);
  // Copie par le script Google de Thomas (mail envoyé depuis son propre Gmail)
  if (GOOGLE_URL) fetch(GOOGLE_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(corps), keepalive: true }).catch(() => {});
}
const GOOGLE_URL = "https://script.google.com/macros/s/AKfycbxh4XbAd3nw0_rHK7UtyXRdzj1rOW7QGU9uxSC7x-cDyAkgBjExObRRkK8fE6IQ75-2tw/exec";

/* =====================================================================
   DÉCOR : Paris la nuit (tour Eiffel, immeubles haussmanniens, scooter, neige)
   ===================================================================== */
const CIEL = (() => {
  const c = $("#sky"), x = c.getContext("2d");
  let W, H, dpr, hz, etoiles, loin, imm, flocons, lampes, cam = 0, scint = 0, scoot = -260, sparks = [], flashT = 0;
  const api = { cam: 0, scintille(ms) { scint = Math.max(scint, performance.now() + ms); }, scooterVite() { scoot = -200; }, place(v) { scoot = v; }, flash() { flashT = performance.now() + 500; } };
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
    x.strokeStyle = "#3d2a1d"; x.lineWidth = 3.2; x.lineCap = "round"; x.beginPath(); x.moveTo(-12, -36); x.quadraticCurveTo(-2, -30, 6, -31); x.stroke();
    const hb = (t / 1400) % 1;
    x.globalAlpha = 1 - hb; x.fillStyle = "#ff5a6e"; x.font = "12px serif"; x.fillText("❤", -10 + Math.sin(t / 300) * 3, -62 - hb * 26); x.globalAlpha = 1;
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
    scoot += 2.1; if (scoot > W + 520) scoot = -260;
    const sy = hz + (H - hz) * .32, k = Math.min(2, W / 210);
    const halo = x.createRadialGradient(scoot, sy - 30 * k, 0, scoot, sy - 30 * k, 90 * k);
    halo.addColorStop(0, "#ffd48a30"); halo.addColorStop(1, "#ffd48a00");
    x.fillStyle = halo; x.fillRect(scoot - 90 * k, sy - 120 * k, 180 * k, 180 * k);
    x.save(); x.translate(scoot, sy); x.scale(k, k); scooter(0, 0, t); x.restore();
    // neige
    flocons.forEach(f => {
      f.y += .4 + f.z * 1.1; f.x += Math.sin((f.y + f.o * 60) / 50) * .5 * f.z;
      if (f.y > H) { f.y = -4; f.x = R(0, W); }
      x.globalAlpha = .25 + f.z * .6; x.fillStyle = "#fff"; x.beginPath(); x.arc(f.x, f.y, .5 + f.z * 1.8, 0, 7); x.fill();
    });
    x.globalAlpha = 1;
    if (performance.now() < flashT) { x.fillStyle = `rgba(200,30,30,${(flashT - performance.now()) / 1400})`; x.fillRect(0, 0, W, H); }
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

/* ---------- Barre du mode test ---------- */
if (TEST) {
  const bar = document.createElement("div");
  bar.className = "testbar"; document.body.classList.add("test");
  bar.innerHTML = `<span>🧪 Mode test</span><button type="button" id="plus">⏩ +10 min</button><span id="dec">+0 min</span>`;
  document.body.appendChild(bar);
  $("#plus").onclick = () => { decalage += 600000; $("#dec").textContent = "+" + decalage / 60000 + " min"; if ($(".now")) suivi(); };
}

/* ---------- Mail de visite : envoyé quand elle quitte ou ferme le site ---------- */
(function visite() {
  const ua = navigator.userAgent, appareil = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "PC Windows" : "Autre";
  S.visites = (S.visites || 0) + 1; garder();
  note("Nouvelle visite", "Visite n°" + S.visites + " · " + appareil + " · " + new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }));
  envoyeA = 0;
  const debutVisite = Date.now();
  const partir = raison => {
    if (Object.keys(S.journal).length <= envoyeA) return; // rien de neuf depuis le dernier mail
    note("Départ", raison + " après " + depuis(debutVisite) + " · dernier écran : « " + ecranNom + " »");
    envoyer("👀 Visite de Klara n°" + S.visites + " : " + (S.signe ? "programme signé" : "arrêtée à « " + ecranNom + " »"), true);
  };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") partir("A quitté la page"); });
  addEventListener("pagehide", () => partir("A fermé la page"));
})();

/* ---------- Démarrage ---------- */
(function start() {
  const q = new URLSearchParams(location.search).get("suivi");
  if (q) {
    const [jour, ch] = q.split("-");
    if (JOURS[jour] && ACTIVITES[ch]) {
      if (S.jour !== jour || S.choix !== ch) { S.jour = jour; S.choix = ch; S.faits = []; }
      S.resume = ACTIVITES[ch].t; S.signe = true; garder();
      return suivi();
    }
  }
  if (S.signe && S.jour && S.choix) return billet();
  S.debut = Date.now();
  enveloppe();
})();
