/* ============ PROGRAMME OFFICIEL — tout le texte modifiable est ici ============ */
const W3F_KEY = "891a4803-9d12-4b21-8b51-e94873bcd39b";
const $ = (s, r = document) => r.querySelector(s);
const stage = $("#stage");

const JOURS = {
  ven: {
    court: "VEN 04", long: "Vendredi 4 décembre", debut: "18:00", fin: "20:00", date: "20261204",
    titre: "Verre + activité", sous: "Le vin chaud prend sa revanche",
    choix: {
      q: "Activité de 18h : choisis.",
      p: "Trois options, toutes repérées à l'avance. Aucune errance n'est prévue.",
      o: [
        { id: "lumieres", ico: "🎄", t: "Tour des illuminations en scooter", d: "Concorde, Champs-Élysées, Trocadéro. Paris en version Noël, sans chercher où se garer." },
        { id: "sapin", ico: "✨", t: "Le sapin des Galeries Lafayette", d: "Le grand sapin sous la coupole, puis la terrasse pour voir Paris d'en haut." },
        { id: "marche", ico: "🥨", t: "Un marché de Noël", d: "Chalets, bretzels, guirlandes. Le vin chaud attendra l'étape suivante, par principe." }
      ]
    },
    prog: c => [
      { h: "17:45", t: "Récupération chez toi", l: "Scooter Xmax 125 · casque passager fourni", n: "Le chauffeur est déjà garé. Il connaît l'itinéraire." },
      { h: "18:00", t: ({ lumieres: "Tour des illuminations", sapin: "Sapin des Galeries Lafayette", marche: "Marché de Noël" })[c], l: ({ lumieres: "Concorde → Champs-Élysées → Trocadéro", sapin: "Galeries Lafayette Haussmann, 9e", marche: "Lieu repéré à l'avance" })[c], n: "Durée prévue : 1 h. Pas une minute d'errance." },
      { h: "19:05", t: "La revanche du vin chaud", l: "Bar repéré, testé et validé", n: "Nom du lieu révélé sur place. Il a été visité en amont par un inspecteur très sérieux." },
      { h: "20:00", t: "Fin de mission", l: "Retour en scooter", n: "Évaluation du programme à remplir oralement sur le trajet." }
    ]
  },
  sam: {
    court: "SAM 05", long: "Samedi 5 décembre", debut: "14:00", fin: "17:00", date: "20261205",
    titre: "Tennis ou squash", sous: "Le perdant paie le chocolat chaud",
    choix: sport("Samedi après-midi"),
    prog: c => [
      { h: "13:40", t: "Récupération chez toi", l: "Scooter Xmax 125 · raquettes à bord", n: "Tenue de sport conseillée. Le chauffeur ne garantit pas la coiffure." },
      { h: "14:00", t: c === "squash" ? "Match de squash" : "Match de tennis", l: c === "squash" ? "Court de squash réservé" : "Court couvert réservé", n: "1 h 30 de jeu. Les règles officielles s'appliquent, sauf quand elles m'arrangent." },
      { h: "15:45", t: "Chocolat chaud de récupération", l: "Salon de thé sélectionné", n: "Pas un verre. Une boisson chaude, comme convenu au dernier conseil." },
      { h: "17:00", t: "Fin de mission", l: "Retour en scooter", n: "Ce soir il y a un anniversaire. Mais c'est un autre dossier." }
    ]
  },
  dim: {
    court: "DIM 06", long: "Dimanche 6 décembre", debut: "11:00", fin: "13:00", date: "20261206",
    titre: "Tennis ou squash", sous: "Suivi d'un brunch express",
    choix: sport("Dimanche matin"),
    prog: c => [
      { h: "10:40", t: "Récupération chez toi", l: "Scooter Xmax 125 · raquettes à bord", n: "Le café est prévu après. Prévois de te réveiller avant." },
      { h: "11:00", t: c === "squash" ? "Match de squash" : "Match de tennis", l: c === "squash" ? "Court de squash réservé" : "Court réservé", n: "1 h de jeu. Le score sera noté au procès-verbal." },
      { h: "12:10", t: "Brunch express", l: "Adresse sélectionnée à proximité", n: "Le perdant paie. Le gagnant reste humble, dans la mesure du possible." },
      { h: "13:00", t: "Fin de mission", l: "Retour en scooter", n: "" }
    ]
  },
  lun: {
    court: "LUN 07", long: "Lundi 7 décembre", debut: "19:00", fin: "22:30", date: "20261207",
    titre: "Tennis + dîner", sous: "La soirée complète",
    choix: {
      q: "Après le tennis : quel dîner ?",
      p: "Trois cuisines, trois projets de voyage. Le tennis est déjà réservé.",
      o: [
        { id: "savoyard", ico: "🎿", t: "Savoyard", d: "Raclette ou fondue. Entraînement officiel pour le séjour au ski." },
        { id: "corse", ico: "🏝️", t: "Corse", d: "Charcuterie, fromages, repérage pour les vacances en Corse." },
        { id: "nicois", ico: "☀️", t: "Niçois", d: "Socca, pissaladière. Révision avant Nice." }
      ]
    },
    prog: c => [
      { h: "18:40", t: "Récupération chez toi", l: "Scooter Xmax 125 · raquettes à bord", n: "" },
      { h: "19:00", t: "Match de tennis", l: "Court couvert et éclairé", n: "1 h 30. Le score sera noté au procès-verbal." },
      { h: "20:45", t: "Dîner " + ({ savoyard: "savoyard", corse: "corse", nicois: "niçois" })[c], l: "Table réservée", n: ({ savoyard: "Séance de préparation au ski. Obligatoire.", corse: "Réunion préparatoire des vacances en Corse.", nicois: "Réunion préparatoire pour Nice." })[c] },
      { h: "22:30", t: "Fin de mission", l: "Retour en scooter", n: "" }
    ]
  }
};

function sport(quand) {
  return {
    q: quand + " : quel sport ?",
    p: "Le court est réservé dès que tu choisis. Le perdant paie la suite du programme.",
    o: [
      { id: "tennis", ico: "🎾", t: "Tennis", d: "Grand terrain, longs échanges, excuses faciles en cas de défaite." },
      { id: "squash", ico: "🟢", t: "Squash", d: "Petite salle, rythme intense, aucune excuse possible." }
    ]
  };
}

const ARTICLES = [
  "Tout retard de plus de 5 minutes est puni d'un vin chaud offert par le retardataire.",
  "Il est formellement interdit de prononcer la phrase « on improvise ».",
  "Le casque est obligatoire. La coiffure n'est pas garantie.",
  "Les horaires sont fixes. Ils ne peuvent être modifiés que d'un commun accord, ou en cas de neige.",
  "Le mot « bootycall » est réservé à un usage strictement linguistique."
];

/* ============ ÉTAT + JOURNAL (envoyé par mail) ============ */
const S = { debut: Date.now(), jour: null, choix: null, essais: [], autres: [] };
const JOURNAL = {};
let etape = 0;
const maintenant = () => new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const depuis = t => { const s = Math.round((Date.now() - t) / 1000); return (s >= 60 ? Math.floor(s / 60) + " min " : "") + (s % 60) + " s"; };
function note(titre, txt) { JOURNAL[String(++etape).padStart(2, "0") + " · " + titre] = txt + "  [" + maintenant() + "]"; }

/* ============ Horloge ============ */
setInterval(() => { $("#clock").textContent = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }); }, 1000);

/* ============ Effet panneau à palettes ============ */
const GLYPH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:·";
function flap(el, txt, delay = 0) {
  el.classList.add("flap");
  const fin = txt.split("");
  let n = 0;
  setTimeout(function tick() {
    n++;
    el.textContent = fin.map((c, i) => (c === " " || n > 4 + i * 1.2) ? c : GLYPH[Math.random() * GLYPH.length | 0]).join("");
    if (n < 6 + fin.length * 1.2) setTimeout(tick, 38); else el.textContent = txt;
  }, delay);
}

function ecran(html) {
  stage.innerHTML = `<section class="screen">${html}</section>`;
  scrollTo(0, 0);
  return stage.firstElementChild;
}
function vib(p) { if (navigator.vibrate) navigator.vibrate(p); }

/* ============ 1. Convocation ============ */
function intro() {
  ecran(`
    <div class="doc">
      <div class="ref"><span>Réf. RDV-003</span><span>${new Date().toLocaleDateString("fr-FR")}</span></div>
      <div class="stamp">Urgent</div>
      <h1><small>Ordre de mission</small>Programme officiel</h1>
      <p><b>Klara,</b></p>
      <p>Suite aux incidents logistiques constatés lors de la dernière recherche de vin chaud (plusieurs bars visités, aucun retenu), la direction a tranché.</p>
      <p>Désormais, chaque rendez-vous suivra un programme précis. Horaires fixes. Lieux repérés à l'avance. Aucune errance tolérée.</p>
      <div class="obj">Objet : choisir ton créneau, valider le programme, signer le règlement.</div>
    </div>
    <button class="btn" id="go">Ouvrir le dossier</button>`);
  $("#go").onclick = () => { note("Ouverture", "Klara a ouvert le dossier après " + depuis(S.debut)); vib(20); depart(); };
}

/* ============ 2. Panneau des départs ============ */
function depart() {
  const s = ecran(`
    <div class="board">
      <h2>Départs · Créneaux disponibles</h2>
      <div class="cols"><span>Date</span><span>Programme</span><span style="text-align:right">État</span></div>
      <div id="rows"></div>
    </div>
    <p class="small">Choisis le créneau qui te convient. Le programme s'adapte au jour choisi.</p>
    <button class="btn" id="ok" disabled>Embarquer sur ce créneau</button>`);
  Object.entries(JOURS).forEach(([k, j], i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "row"; b.dataset.k = k;
    b.innerHTML = `<span class="when"><span class="f1"></span><small>${j.debut}–${j.fin}</small></span><span class="what">${j.titre}<small>${j.sous}</small></span><span class="st"><span class="f2"></span></span>`;
    b.onclick = () => {
      [...s.querySelectorAll(".row")].forEach(r => r.classList.toggle("sel", r === b));
      S.essais.push(j.long); S.jour = k; $("#ok").disabled = false; vib(15);
      flap(b.querySelector(".f2"), "CHOISI");
    };
    $("#rows").appendChild(b);
    flap(b.querySelector(".f1"), j.court, i * 160);
    flap(b.querySelector(".f2"), "À L'HEURE", 300 + i * 160);
  });
  $("#ok").onclick = () => {
    const j = JOURS[S.jour];
    note("Créneau choisi", j.long + " (" + j.debut + "–" + j.fin + ")" + (S.essais.length > 1 ? " · a hésité entre : " + S.essais.join(" → ") : ""));
    choix();
  };
}

/* ============ 3. Choix de l'activité ============ */
function choix() {
  const j = JOURS[S.jour], c = j.choix, hesite = [];
  const s = ecran(`
    <div class="head"><h2>${j.long} · ${j.debut}</h2><h3>${c.q}</h3><p>${c.p}</p></div>
    <div class="opts" id="opts"></div>
    <button class="btn" id="ok" disabled>Valider</button>
    <button class="btn ghost" id="back">Changer de jour</button>`);
  c.o.forEach(o => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "opt";
    b.innerHTML = `<span class="ico">${o.ico}</span><span><b>${o.t}</b><span>${o.d}</span></span>`;
    b.onclick = () => { [...s.querySelectorAll(".opt")].forEach(x => x.classList.toggle("sel", x === b)); S.choix = o.id; S.choixTxt = S.jour === "lun" ? "Tennis + dîner " + o.t.toLowerCase() : o.t; hesite.push(o.t); $("#ok").disabled = false; vib(15); };
    $("#opts").appendChild(b);
  });
  $("#back").onclick = () => { note("Retour", "A voulu changer de jour (était sur " + j.long + ")"); S.essais = []; depart(); };
  $("#ok").onclick = () => { note("Choix", S.choixTxt + (hesite.length > 1 ? " · a hésité : " + hesite.join(" → ") : "")); programme(); };
}

/* ============ 4. Programme minuté ============ */
function programme() {
  const j = JOURS[S.jour], p = j.prog(S.choix);
  ecran(`
    <div class="tl">
      <div class="meta"><span class="chip a">${j.long}</span><span class="chip">${p[0].h} → ${p[p.length - 1].h}</span><span class="chip">🛵 Scooter</span></div>
      <div id="stops">${p.map(x => `<div class="stop"><time>${x.h}</time><div class="bd"><b>${x.t}</b><div class="lieu">📍 ${x.l}</div>${x.n ? `<div class="note">${x.n}</div>` : ""}</div></div>`).join("")}</div>
    </div>
    <button class="btn" id="ok">Lire le règlement</button>`);
  [...document.querySelectorAll(".stop")].forEach((el, i) => setTimeout(() => { el.classList.add("on"); vib(8); }, 250 + i * 420));
  $("#ok").onclick = () => { note("Programme lu", "Programme consulté"); reglement(); };
}

/* ============ 5. Règlement ============ */
function reglement() {
  ecran(`
    <div class="head"><h2>Règlement intérieur</h2><h3>Paraphe chaque article.</h3><p>Touche un article pour le valider. Les cinq sont obligatoires.</p></div>
    <div class="opts" id="arts"></div>
    <p class="warn" id="w"></p>
    <button class="btn" id="ok" disabled>Passer à la signature</button>`);
  let lus = 0;
  ARTICLES.forEach((a, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "art";
    b.innerHTML = `<span class="box"></span><span><span class="n">Article ${i + 1}</span><p>${a}</p></span>`;
    b.onclick = () => {
      if (b.classList.contains("ok")) return;
      b.classList.add("ok"); lus++; vib(15);
      $("#w").textContent = lus < ARTICLES.length ? `${lus} / ${ARTICLES.length} paraphés` : "Règlement accepté.";
      $("#ok").disabled = lus < ARTICLES.length;
    };
    $("#arts").appendChild(b);
  });
  $("#ok").onclick = () => { note("Règlement", "Les 5 articles ont été paraphés"); signature(); };
}

/* ============ 6. Signature + créneaux de secours ============ */
function signature() {
  const autres = Object.entries(JOURS).filter(([k]) => k !== S.jour);
  ecran(`
    <div class="head"><h2>Validation</h2><h3>Signe ici, au doigt.</h3><p>Ta signature engage les deux parties à respecter les horaires.</p></div>
    <div class="sigwrap"><div class="lbl"><span>Signature de Klara</span><button type="button" id="clr">Effacer</button></div><canvas id="sig"></canvas></div>
    <div class="extra"><b>Un autre créneau te va aussi ? (facultatif)</b>
      <div class="chips">${autres.map(([k, j]) => `<button type="button" data-k="${k}">${j.court} · ${j.debut}</button>`).join("")}</div></div>
    <p class="warn" id="w"></p>
    <button class="btn" id="ok">Signer et valider</button>`);
  document.querySelectorAll(".chips button").forEach(b => b.onclick = () => { b.classList.toggle("sel"); vib(10); });
  const cv = $("#sig"), x = cv.getContext("2d"), r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1;
  cv.width = r.width * dpr; cv.height = r.height * dpr; x.scale(dpr, dpr);
  x.lineWidth = 2.6; x.lineCap = x.lineJoin = "round"; x.strokeStyle = "#1f3bb3";
  let down = false, trace = 0;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); x.beginPath(); x.moveTo(...pos(e)); };
  cv.onpointermove = e => { if (!down) return; x.lineTo(...pos(e)); x.stroke(); trace++; };
  cv.onpointerup = cv.onpointercancel = () => { down = false; };
  $("#clr").onclick = () => { x.clearRect(0, 0, cv.width, cv.height); trace = 0; };
  $("#ok").onclick = () => {
    if (trace < 12) { $("#w").textContent = "Il manque ta signature."; $("#ok").classList.remove("shake"); void $("#ok").offsetWidth; $("#ok").classList.add("shake"); vib(60); return; }
    S.sigImg = cv.toDataURL("image/png");
    S.autres = [...document.querySelectorAll(".chips button.sel")].map(b => JOURS[b.dataset.k].long);
    note("Signature", "Signé" + (S.autres.length ? " · aussi dispo : " + S.autres.join(", ") : " · aucun autre créneau coché"));
    billet();
  };
}

/* ============ 7. Billet final + mail ============ */
function billet() {
  const j = JOURS[S.jour], p = j.prog(S.choix), rdv = p[0].h;
  ecran(`
    <div class="ticket">
      <div class="tt"><span>Billet · RDV-003</span><span>🛵</span></div>
      <div class="tb">
        <div class="big">${j.long}</div>
        <div class="grid">
          <div><small>Récupération</small>${rdv} chez toi</div>
          <div><small>Fin de mission</small>${p[p.length - 1].h}</div>
          <div><small>Programme</small>${S.choixTxt}</div>
          <div><small>Transport</small>Scooter Xmax 125</div>
        </div>
        <img src="${S.sigImg}" alt="Signature de Klara">
      </div>
      <div class="stamp">Validé</div>
      <div class="cut"></div>
      <div class="cd"><small>Départ dans</small><div id="count"></div></div>
    </div>
    <button class="btn" id="cal">Ajouter à mon agenda</button>
    <p class="small">Le programme a été transmis à l'organisateur. Il est désormais tenu de le respecter, lui aussi.</p>`);
  const cible = new Date(+j.date.slice(0, 4), +j.date.slice(4, 6) - 1, +j.date.slice(6), +rdv.slice(0, 2), +rdv.slice(3));
  const tick = () => {
    let s = Math.max(0, Math.round((cible - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const pad = n => String(n).padStart(2, "0");
    $("#count") && ($("#count").textContent = (d ? d + " j " : "") + pad(Math.floor(s / 3600)) + " h " + pad(Math.floor(s / 60) % 60) + " min " + pad(s % 60) + " s");
  };
  tick(); setInterval(tick, 1000);
  $("#cal").onclick = () => { agenda(j, p); note("Agenda", "A ajouté le rendez-vous à son agenda"); envoyerRecap(); };
  vib([30, 40, 30]);
  note("Validation finale", "Programme signé et validé");
  envoyerRecap();
}

function agenda(j, p) {
  const t = h => j.date + "T" + h.replace(":", "") + "00";
  const desc = p.map(x => x.h + " " + x.t + " (" + x.l + ")").join("\\n");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RDV//FR", "BEGIN:VEVENT", "UID:rdv003-" + j.date + "@programme", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART:" + t(p[0].h), "DTEND:" + t(p[p.length - 1].h), "SUMMARY:Programme officiel avec Thomas", "DESCRIPTION:" + desc, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "programme-officiel.ics"; a.click();
}

let dernierEnvoi = 0;
function envoyerRecap() {
  if (!location.hostname.endsWith("github.io") || Date.now() - dernierEnvoi < 20000) return; // aperçu : aucun envoi
  dernierEnvoi = Date.now();
  const j = JOURS[S.jour], p = j.prog(S.choix);
  const corps = {
    access_key: W3F_KEY, subject: `📋 Klara a signé le programme : ${j.long}`, from_name: "Programme officiel",
    "RÉSUMÉ": `${j.long} · ${S.choixTxt}\n` + p.map(x => x.h + "  " + x.t + " — " + x.l).join("\n") + (S.autres.length ? `\nAussi dispo : ${S.autres.join(", ")}` : ""),
    ...JOURNAL, "Durée totale du parcours": depuis(S.debut)
  };
  const poster = reste => fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(corps), keepalive: true })
    .then(r => { if (!r.ok) throw new Error(); })
    .catch(() => { if (reste) setTimeout(() => poster(reste - 1), 2500); else dernierEnvoi = 0; });
  poster(2);
}

/* ============ Décor : Paris la nuit, neige, scooter ============ */
(function decor() {
  const c = $("#city"), x = c.getContext("2d");
  let W, H, bats = [], flocons = [], scoot = -200, dpr;
  function taille() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    bats = []; let px = -10;
    while (px < W + 20) { const w = 30 + Math.random() * 50, h = 50 + Math.random() * H * .18; bats.push({ x: px, w, h, win: Array.from({ length: 14 }, () => Math.random() < .35) }); px += w + 2; }
    flocons = Array.from({ length: Math.round(W / 6) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.8, v: .3 + Math.random() * .8, o: Math.random() * 6 }));
  }
  addEventListener("resize", taille); taille();
  const sol = () => H - 34;
  function tour(bx, base) {
    x.fillStyle = "#151a2a";
    x.beginPath(); x.moveTo(bx - 34, base); x.quadraticCurveTo(bx - 8, base - 70, bx - 3, base - 170); x.lineTo(bx + 3, base - 170); x.quadraticCurveTo(bx + 8, base - 70, bx + 34, base); x.closePath(); x.fill();
    x.fillStyle = "#ffb020"; x.globalAlpha = .55 + .45 * Math.sin(Date.now() / 300); x.fillRect(bx - 1.5, base - 182, 3, 12); x.globalAlpha = 1;
  }
  function scooter(sx, y) {
    x.save(); x.translate(sx, y);
    x.fillStyle = "#000a"; x.beginPath(); x.ellipse(0, 12, 40, 4, 0, 0, 7); x.fill();
    x.fillStyle = "#8a8f98"; x.beginPath(); x.moveTo(-34, 0); x.lineTo(20, 0); x.lineTo(30, -16); x.lineTo(24, -22); x.lineTo(12, -6); x.lineTo(-30, -10); x.closePath(); x.fill();
    x.fillStyle = "#1a1d24"; [-24, 24].forEach(w => { x.beginPath(); x.arc(w, 3, 9, 0, 7); x.fill(); });
    x.fillStyle = "#ffd27a"; x.beginPath(); x.moveTo(30, -15); x.lineTo(90, -4); x.lineTo(90, -28); x.closePath(); x.globalAlpha = .18; x.fill(); x.globalAlpha = 1;
    x.fillStyle = "#2b2f3a"; x.fillRect(-8, -30, 10, 22); x.fillRect(-24, -30, 10, 22);
    x.fillStyle = "#3a2a1c"; x.beginPath(); x.arc(-3, -38, 7, 0, 7); x.fill();
    x.fillStyle = "#e9c46a"; x.beginPath(); x.moveTo(-24, -40); x.quadraticCurveTo(-40, -34, -44, -24); x.lineTo(-30, -32); x.fill();
    x.fillStyle = "#f4efe4"; x.beginPath(); x.arc(-19, -38, 7, 0, 7); x.fill();
    x.restore();
  }
  function frame() {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#05060d"); g.addColorStop(.7, "#111833"); g.addColorStop(1, "#1d1730");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    bats.forEach(b => {
      x.fillStyle = "#0d1120"; x.fillRect(b.x, sol() - b.h, b.w, b.h);
      x.fillStyle = "#ffcf7a"; b.win.forEach((on, i) => { if (on) x.fillRect(b.x + 6 + (i % 3) * (b.w - 12) / 3, sol() - b.h + 10 + (i / 3 | 0) * 14, 5, 7); });
    });
    tour(W * .78, sol());
    x.fillStyle = "#0a0c14"; x.fillRect(0, sol(), W, H);
    x.fillStyle = "#07090f77"; x.fillRect(0, 0, W, sol());
    x.fillStyle = "#ffb02055"; for (let i = 0; i < W; i += 40) x.fillRect((i - (Date.now() / 20) % 40), sol() + 16, 18, 2);
    scoot += 1.6; if (scoot > W + 900) scoot = -200;
    if (scoot < W + 120) scooter(scoot, sol() + 2);
    x.fillStyle = "#fff";
    flocons.forEach(f => { f.y += f.v; f.x += Math.sin((f.y + f.o * 50) / 40) * .4; if (f.y > H) { f.y = -5; f.x = Math.random() * W; } x.globalAlpha = .7; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill(); });
    x.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  frame();
})();

intro();
