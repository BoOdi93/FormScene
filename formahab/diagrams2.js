/* =====================================================================
   FormaHab — Figures SVG complementaires
   ===================================================================== */
Object.assign(DIAGRAMS, {
  "b0-prises": {
    caption: "Interdits pour le B0 : armoires et tableaux",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Interdits pour le B0 : armoires et tableaux</text>
  <rect x="60" y="60" width="220" height="180" rx="10" fill="#1f2432" stroke="#ef4444"/>
  <rect x="80" y="80" width="180" height="140" rx="6" fill="#141824" stroke="#2a3040"/>
  <rect x="95" y="100" width="40" height="60" fill="#2a3040"/>
  <rect x="150" y="100" width="40" height="60" fill="#2a3040"/>
  <rect x="205" y="100" width="40" height="60" fill="#2a3040"/>
  <text x="170" y="195" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="bold">TABLEAU INTERDIT</text>
  <text x="170" y="258" text-anchor="middle" fill="#9aa2b5" font-size="11">disjoncteurs, porte-fusibles, differentiels :</text>
  <text x="170" y="274" text-anchor="middle" fill="#9aa2b5" font-size="11">réservés au B2V / BR</text>
  <rect x="360" y="60" width="220" height="180" rx="10" fill="#1f2432" stroke="#22c55e"/>
  <circle cx="440" cy="120" r="30" fill="none" stroke="#22c55e" stroke-width="2"/>
  <circle cx="440" cy="120" r="8" fill="#22c55e"/>
  <circle cx="520" cy="120" r="30" fill="none" stroke="#22c55e" stroke-width="2"/>
  <circle cx="520" cy="120" r="8" fill="#22c55e"/>
  <text x="470" y="195" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">PRISES AUTORISEES</text>
  <text x="470" y="258" text-anchor="middle" fill="#9aa2b5" font-size="11">brancher / debrancher une fiche sous tension</text>
  <text x="470" y="274" text-anchor="middle" fill="#9aa2b5" font-size="11">si materiel en bon etat</text>
</svg>`,
  },
  "b0-voisinage": {
    caption: "B0V : travail au voisinage",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">B0V : travail au voisinage</text>
  <rect x="60" y="70" width="180" height="90" rx="10" fill="#0c2d3d" stroke="#38bdf8"/>
  <text x="150" y="100" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">PIECE NUE</text>
  <text x="150" y="122" text-anchor="middle" fill="#9aa2b5" font-size="10">parties actives accessibles</text>
  <line x1="270" y1="60" x2="270" y2="160" stroke="#f59e0b" stroke-width="2" stroke-dasharray="8 4"/>
  <text x="280" y="60" fill="#f59e0b" font-size="11">ZVR (zone de voisinage)</text>
  <text x="280" y="150" fill="#f59e0b" font-size="11">0,50 m autour des parties actives</text>
  <rect x="360" y="70" width="220" height="90" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="380" y="100" fill="#e8eaf0" font-size="12" font-weight="bold">Travailler SANS entrer</text>
  <text x="380" y="122" fill="#9aa2b5" font-size="11">ou avec protection / VAT</text>
  <text x="380" y="142" fill="#9aa2b5" font-size="11">si on doit franchir la limite</text>
  <text x="320" y="220" text-anchor="middle" fill="#e8eaf0" font-size="12">B0V = B0 + consignes de voisinage (distances, protections)</text>
  <text x="320" y="245" text-anchor="middle" fill="#9aa2b5" font-size="11">habilitation denotifie, delivree par l'employeur apres formation NF C 18-510</text>
</svg>`,
  },
  "bs-limites": {
    caption: "Delimitation de la zone de travaux",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Delimitation de la zone de travaux</text>
  <line x1="40" y1="60" x2="600" y2="60" stroke="#ef4444" stroke-width="3"/>
  <text x="50" y="50" fill="#ef4444" font-size="11">ligne aerienne</text>
  <line x1="40" y1="120" x2="600" y2="120" stroke="#f59e0b" stroke-width="2" stroke-dasharray="10 5"/>
  <text x="50" y="140" fill="#f59e0b" font-size="11">limite de proximite</text>
  <rect x="120" y="160" width="400" height="100" rx="10" fill="#14532d" stroke="#22c55e" stroke-dasharray="6 4"/>
  <text x="320" y="200" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">ZONE DE TRAVAUX BALISEE</text>
  <text x="320" y="225" text-anchor="middle" fill="#9aa2b5" font-size="11">acces aux seuls intervenants autorises</text>
  <text x="320" y="245" text-anchor="middle" fill="#9aa2b5" font-size="11">matériel et charges limités dans la zone</text>
  <text x="320" y="290" text-anchor="middle" fill="#9aa2b5" font-size="11">balisage materiel, panneaux, plan de balisage affiche au chantier</text>
</svg>`,
  },
  "bs-urgence": {
    caption: "Accident : contact d'un engin avec une ligne",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Accident : contact d'un engin avec une ligne</text>
  <rect x="200" y="60" width="240" height="70" rx="10" fill="#1f2432" stroke="#ef4444"/>
  <text x="320" y="90" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="bold">CONDUCTEUR SUR LE SIEGE</text>
  <text x="320" y="112" text-anchor="middle" fill="#e8eaf0" font-size="11">rester a l'interieur, ne rien toucher</text>
  <line x1="320" y1="130" x2="320" y2="160" stroke="#2a3040" stroke-width="2"/>
  <rect x="200" y="160" width="240" height="70" rx="10" fill="#1f2432" stroke="#f59e0b"/>
  <text x="320" y="188" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">SI INCENDIE / DANGER</text>
  <text x="320" y="210" text-anchor="middle" fill="#e8eaf0" font-size="11">sauter loin, pieds joints, sans toucher le sol et l'engin</text>
  <text x="320" y="270" text-anchor="middle" fill="#9aa2b5" font-size="11">tension de pas : s'eloigner par petits pas joints (shuffling) ou en sautant</text>
  <text x="320" y="292" text-anchor="middle" fill="#9aa2b5" font-size="11">alerter immediatement : 18 / 112, ne pas reprendre les travaux</text>
</svg>`,
  },
  "atex-risques": {
    caption: "Le triangle du feu et les sources d'inflammation",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Le triangle du feu et les sources d'inflammation</text>
  <circle cx="200" cy="140" r="70" fill="none" stroke="#ef4444" stroke-width="3"/>
  <text x="200" y="115" text-anchor="middle" fill="#e8eaf0" font-size="11" font-weight="bold">COMBUSTIBLE</text>
  <text x="200" y="140" text-anchor="middle" fill="#e8eaf0" font-size="11" font-weight="bold">COMBURANT</text>
  <text x="200" y="165" text-anchor="middle" fill="#e8eaf0" font-size="11" font-weight="bold">ENERGIE</text>
  <text x="200" y="235" text-anchor="middle" fill="#9aa2b5" font-size="11">atmosphere explosive = melange air + gaz / vapeurs / poussieres</text>
  <rect x="360" y="60" width="250" height="220" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="375" y="88" fill="#f59e0b" font-size="12" font-weight="bold">SOURCES D'INFLAMMATION</text>
  <text x="375" y="115" fill="#e8eaf0" font-size="11">- etincelle (circuit, frottement)</text>
  <text x="375" y="140" fill="#e8eaf0" font-size="11">- surface chaude (spot, gradateur)</text>
  <text x="375" y="165" fill="#e8eaf0" font-size="11">- flamme nue, cigarette</text>
  <text x="375" y="190" fill="#e8eaf0" font-size="11">- decharge electrostatique</text>
  <text x="375" y="215" fill="#e8eaf0" font-size="11">- telephone / batterie</text>
  <text x="375" y="250" fill="#9aa2b5" font-size="11">en zone : materiel certifie Ex obligatoire</text>
</svg>`,
  },
  "atex-comportement": {
    caption: "Comportement en zone ATEX",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Comportement en zone ATEX</text>
  <rect x="40" y="60" width="270" height="220" rx="10" fill="#1f2432" stroke="#22c55e"/>
  <text x="55" y="88" fill="#22c55e" font-size="12" font-weight="bold">A FAIRE</text>
  <text x="55" y="115" fill="#e8eaf0" font-size="11">- consulter le DRPCE avant travaux</text>
  <text x="55" y="140" fill="#e8eaf0" font-size="11">- materiel certifie Ex adapte a la zone</text>
  <text x="55" y="165" fill="#e8eaf0" font-size="11">- mise a la terre et liaison equipotentielle</text>
  <text x="55" y="190" fill="#e8eaf0" font-size="11">- outillage anti-etincelles (bronze)</text>
  <text x="55" y="215" fill="#e8eaf0" font-size="11">- suivre les consignes du permis de travail</text>
  <rect x="350" y="60" width="250" height="220" rx="10" fill="#1f2432" stroke="#ef4444"/>
  <text x="365" y="88" fill="#ef4444" font-size="12" font-weight="bold">A NE PAS FAIRE</text>
  <text x="365" y="115" fill="#e8eaf0" font-size="11">- telephone non ATEX en zone 0/1</text>
  <text x="365" y="140" fill="#e8eaf0" font-size="11">- ouvrir un materiel Ex sous tension</text>
  <text x="365" y="165" fill="#e8eaf0" font-size="11">- generer des poussieres par brossage sec</text>
  <text x="365" y="190" fill="#e8eaf0" font-size="11">- retirer un capot protecteur Ex</text>
  <text x="365" y="215" fill="#e8eaf0" font-size="11">- fumer / flamme nue</text>
</svg>`,
  },
  "aipr-dtdict": {
    caption: "DT-DICT : la declaration obligatoire",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">DT-DICT : la declaration obligatoire</text>
  <rect x="60" y="70" width="180" height="100" rx="10" fill="#1f2432" stroke="#38bdf8"/>
  <text x="150" y="100" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">MAITRE D'OEUVRE</text>
  <text x="150" y="122" text-anchor="middle" fill="#9aa2b5" font-size="11">declaration du projet</text>
  <text x="150" y="142" text-anchor="middle" fill="#9aa2b5" font-size="11">via le guichet unique</text>
  <line x1="240" y1="120" x2="290" y2="120" stroke="#2a3040" stroke-width="2" marker-end="url(#a)"/>
  <rect x="290" y="70" width="140" height="100" rx="10" fill="#1f2432" stroke="#f59e0b"/>
  <text x="360" y="100" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">GUICHET UNIQUE</text>
  <text x="360" y="122" text-anchor="middle" fill="#9aa2b5" font-size="11">distribue aux</text>
  <text x="360" y="142" text-anchor="middle" fill="#9aa2b5" font-size="11">exploitants de reseaux</text>
  <line x1="430" y1="120" x2="480" y2="120" stroke="#2a3040" stroke-width="2"/>
  <rect x="480" y="70" width="120" height="100" rx="10" fill="#1f2432" stroke="#22c55e"/>
  <text x="540" y="100" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">DICT</text>
  <text x="540" y="122" text-anchor="middle" fill="#9aa2b5" font-size="11">renseignements</text>
  <text x="540" y="142" text-anchor="middle" fill="#9aa2b5" font-size="11">des reseaux</text>
  <text x="320" y="215" text-anchor="middle" fill="#e8eaf0" font-size="12">DT : 10 jours avant travaux - DICT : 5 jours avant travaux</text>
  <text x="320" y="240" text-anchor="middle" fill="#9aa2b5" font-size="11">document consultable au chantier, rappelle les contraintes par reseau</text>
  <text x="320" y="265" text-anchor="middle" fill="#9aa2b5" font-size="11">dossier de consultation des entreprises (DCE) pour l'encadrement</text>
</svg>`,
  },
  "aipr-accident": {
    caption: "Reseau endommage : conduite a tenir",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Reseau endommage : conduite a tenir</text>
  <circle cx="320" cy="130" r="60" fill="#1f2432" stroke="#ef4444" stroke-width="3"/>
  <text x="320" y="125" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">RESEAU TOUCHE</text>
  <text x="320" y="150" text-anchor="middle" fill="#9aa2b5" font-size="11">gaz / electricite / fibre</text>
  <text x="140" y="230" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">1. ARRETER</text>
  <text x="140" y="252" text-anchor="middle" fill="#9aa2b5" font-size="10">toute activite, eviter les etincelles</text>
  <text x="320" y="230" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">2. ALERTER</text>
  <text x="320" y="252" text-anchor="middle" fill="#9aa2b5" font-size="10">exploitant + responsable chantier</text>
  <text x="500" y="230" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">3. PROTEGER</text>
  <text x="500" y="252" text-anchor="middle" fill="#9aa2b5" font-size="10">baliser, eloigner le public</text>
  <text x="320" y="295" text-anchor="middle" fill="#9aa2b5" font-size="11">ne jamais reboucher avant autorisation de l'exploitant — completer le rapport d'incident</text>
</svg>`,
  },
});
