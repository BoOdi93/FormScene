/* =====================================================================
   FormaElec — Schémas techniques (partie 1 : dangers & habilitations)
   ===================================================================== */

const DIAGRAMS = {

  "ef-corps": {
    caption: "Effets du courant sur le corps humain : tout se joue en milliampères",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="30" y="40" width="120" height="220" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <circle cx="90" cy="85" r="22" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="72" y="115" width="36" height="90" rx="10" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="60" y="210" width="24" height="45" rx="8" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="96" y="210" width="24" height="45" rx="8" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <text x="90" y="285" text-anchor="middle" font-size="12" fill="#9aa2b5">CORPS : R ≈ 1000 Ω</text>
  <g font-size="12">
    <rect x="250" y="45" width="360" height="40" rx="6" fill="#181c26" stroke="#2a3040"/>
    <text x="265" y="70" fill="#9aa2b5">0,5 mA</text>
    <text x="360" y="70" fill="#e8eaf0">seuil de perception — picotements</text>
    <rect x="250" y="95" width="360" height="40" rx="6" fill="#181c26" stroke="#f59e0b"/>
    <text x="265" y="120" fill="#f59e0b">10 mA</text>
    <text x="360" y="120" fill="#e8eaf0">tétanisation : on ne peut plus lâcher</text>
    <rect x="250" y="145" width="360" height="40" rx="6" fill="#181c26" stroke="#ef4444"/>
    <text x="265" y="170" fill="#ef4444">30 mA</text>
    <text x="360" y="170" fill="#e8eaf0">paralysie respiratoire</text>
  <text x="360" y="186" fill="#e8eaf0">— seuil du différentiel</text>
    <rect x="250" y="195" width="360" height="40" rx="6" fill="#181c26" stroke="#ef4444" stroke-width="2"/>
    <text x="265" y="220" fill="#ef4444">75 mA</text>
    <text x="360" y="220" fill="#e8eaf0">fibrillation ventriculaire</text>
  <text x="360" y="236" fill="#e8eaf0">: risque de mort</text>
  </g>
  <rect x="250" y="250" width="360" height="36" rx="6" fill="#14532d" stroke="#22c55e"/>
  <text x="430" y="273" text-anchor="middle" font-size="12" fill="#22c55e">Le différentiel 30 mA coupe avant la fibrillation</text>
</svg>`
  },

  "ef-arc": {
    caption: "L'arc électrique : brûlures graves, projection de matière en fusion, surpression",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="70" width="180" height="180" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="150" y="100" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">TABLEAU BT</text>
  <rect x="100" y="130" width="100" height="26" rx="5" fill="#141824" stroke="#9aa2b5"/>
  <text x="150" y="148" text-anchor="middle" font-size="11" fill="#e8eaf0">bornes</text>
  <path d="M 150 156 L 143 185 L 152 183 L 144 218 L 158 180 L 149 183 Z" fill="#f59e0b" stroke="#facc15"/>
  <circle cx="150" cy="187" r="34" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 5"/>
  <text x="150" y="272" text-anchor="middle" font-size="11" fill="#ef4444">arc : T° ≈ 20 000 °C</text>
  <g font-size="12">
    <rect x="330" y="60" width="270" height="46" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="345" y="80" fill="#f59e0b">🔥 Brûlures</text>
    <text x="345" y="97" fill="#9aa2b5">peau, yeux, voies respiratoires</text>
    <rect x="330" y="116" width="270" height="46" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="345" y="136" fill="#f59e0b">💥 Projection</text>
    <text x="345" y="153" fill="#9aa2b5">métal en fusion, éclats (arc blast)</text>
    <rect x="330" y="172" width="270" height="46" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="345" y="192" fill="#f59e0b">🔊 Surpression</text>
    <text x="345" y="209" fill="#9aa2b5">projection de la personne en arrière</text>
    <rect x="330" y="228" width="270" height="46" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="345" y="248" fill="#ef4444">⚠ Déclenchement involontaire</text>
    <text x="345" y="265" fill="#9aa2b5">jamais manœuvrer sous charge sans EPI</text>
  </g>
</svg>`
  },

  "ef-contacts": {
    caption: "Contact direct (partie active sous tension) et contact indirect (masse devenue défectueuse)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g>
    <rect x="60" y="60" width="230" height="160" rx="10" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
    <text x="175" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">CONTACT DIRECT</text>
    <line x1="110" y1="120" x2="240" y2="120" stroke="#ef4444" stroke-width="4"/>
    <text x="175" y="110" text-anchor="middle" font-size="11" fill="#9aa2b5">partie active sous tension</text>
    <circle cx="175" cy="180" r="14" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
    <line x1="175" y1="120" x2="175" y2="166" stroke="#ef4444" stroke-width="3" stroke-dasharray="4 3"/>
    <text x="175" y="248" text-anchor="middle" font-size="11" fill="#ef4444">doigt sur conducteur nu</text>
    <text x="175" y="266" text-anchor="middle" font-size="11" fill="#9aa2b5">protection : isolation, barrières, 30 mA</text>
  </g>
  <g>
    <rect x="350" y="60" width="230" height="160" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="465" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">CONTACT INDIRECT</text>
    <rect x="400" y="120" width="130" height="60" rx="8" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
    <text x="465" y="155" text-anchor="middle" font-size="11" fill="#e8eaf0">machine ⚙ (masse)</text>
    <path d="M 430 120 Q 465 90 500 120" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="465" y="108" text-anchor="middle" font-size="10" fill="#f59e0b">défaut d'isolement</text>
    <text x="465" y="248" text-anchor="middle" font-size="11" fill="#f59e0b">carcasse métallique devenue dangereuse</text>
    <text x="465" y="266" text-anchor="middle" font-size="11" fill="#9aa2b5">protection : mise à la terre + différentiel</text>
  </g>
</svg>`
  },

  "ef-incendie": {
    caption: "Le feu d'origine électrique : échauffement, mauvais contacts, extinction adaptée",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="70" y="70" width="160" height="180" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="150" y="100" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">GAINE / COFFRET</text>
  <path d="M 150 220 Q 138 195 150 175 Q 162 195 150 220" fill="#ef4444"/>
  <path d="M 150 220 Q 143 202 150 190 Q 157 202 150 220" fill="#facc15"/>
  <line x1="110" y1="130" x2="190" y2="130" stroke="#9aa2b5" stroke-width="5"/>
  <line x1="110" y1="150" x2="190" y2="150" stroke="#9aa2b5" stroke-width="5"/>
  <circle cx="150" cy="150" r="6" fill="#ef4444"/>
  <text x="150" y="272" text-anchor="middle" font-size="11" fill="#ef4444">mauvais contact = échauffement</text>
  <g font-size="12">
    <rect x="320" y="60" width="280" height="40" rx="6" fill="#181c26" stroke="#2a3040"/>
    <text x="335" y="85" fill="#e8eaf0">Causes : surcharge,</text>
  <text x="335" y="101" fill="#e8eaf0">oxydation, serrage desserré</text>
    <rect x="320" y="110" width="280" height="40" rx="6" fill="#181c26" stroke="#22c55e"/>
    <text x="335" y="135" fill="#22c55e">✔ Extincteur CO₂ ou poudre</text>
  <text x="335" y="151" fill="#22c55e">(classe de feux B/C)</text>
    <rect x="320" y="160" width="280" height="40" rx="6" fill="#181c26" stroke="#ef4444"/>
    <text x="335" y="185" fill="#ef4444">✘ JAMAIS d'eau sur installation sous tension</text>
    <rect x="320" y="210" width="280" height="40" rx="6" fill="#181c26" stroke="#f59e0b"/>
    <text x="335" y="235" fill="#f59e0b">⚠ Couper l'alimentation avant toute reprise</text>
  </g>
</svg>`
  },

  "hb-cadre": {
    caption: "Qui fait quoi : le Code du travail fixe l'obligation, la NF C 18-510 fixe les règles",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="200" y="30" width="240" height="56" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="54" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">CODE DU TRAVAIL</text>
  <text x="320" y="72" text-anchor="middle" font-size="11" fill="#9aa2b5">art. R. 4544-9 et suivants</text>
  <rect x="200" y="120" width="240" height="56" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="144" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">NF C 18-510</text>
  <text x="320" y="162" text-anchor="middle" font-size="11" fill="#9aa2b5">règles techniques : zones, indices, consignation</text>
  <line x1="320" y1="86" x2="320" y2="120" stroke="#38bdf8" stroke-width="2"/>
  <g font-size="12">
    <rect x="60" y="210" width="240" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="180" y="236" text-anchor="middle" font-weight="bold" fill="#e8eaf0">L'EMPLOYEUR</text>
    <text x="180" y="256" text-anchor="middle" font-size="11" fill="#9aa2b5">forme, évalue, délivre le titre d'habilitation</text>
    <rect x="340" y="210" width="240" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="460" y="236" text-anchor="middle" font-weight="bold" fill="#e8eaf0">LE TRAVAILLEUR</text>
    <text x="460" y="256" text-anchor="middle" font-size="11" fill="#9aa2b5">suit la formation, applique les règles</text>
  </g>
  <line x1="250" y1="176" x2="180" y2="210" stroke="#9aa2b5" stroke-width="1.5"/>
  <line x1="390" y1="176" x2="460" y2="210" stroke="#9aa2b5" stroke-width="1.5"/>
</svg>`
  },

  "hb-zones": {
    caption: "Zones d'environnement : plus on approche des parties actives, plus l'accès est réglementé",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <circle cx="200" cy="170" r="120" fill="#1f2432" stroke="#2a3040"/>
  <circle cx="200" cy="170" r="80" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <circle cx="200" cy="170" r="38" fill="#141824" stroke="#ef4444" stroke-width="2"/>
  <text x="200" y="175" text-anchor="middle" font-size="12" font-weight="bold" fill="#ef4444">PARTIES ACTIVES</text>
  <text x="200" y="105" text-anchor="middle" font-size="11" fill="#f59e0b">ZONE 4</text>
  <text x="200" y="63" text-anchor="middle" font-size="11" fill="#9aa2b5">ZONE 3</text>
  <text x="200" y="305" text-anchor="middle" font-size="12" fill="#e8eaf0">BT : la zone 4 = voisinage renforcé (ZVR)</text>
  <g font-size="12">
    <rect x="400" y="55" width="210" height="66" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="505" y="80" text-anchor="middle" font-weight="bold" fill="#f59e0b">ZONE 4 (ZVR)</text>
    <text x="505" y="100" text-anchor="middle" font-size="11" fill="#9aa2b5">accès : B1V, B2V, BR, BC…</text>
    <rect x="400" y="135" width="210" height="66" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="505" y="160" text-anchor="middle" font-weight="bold" fill="#9aa2b5">ZONE 3</text>
    <text x="505" y="180" text-anchor="middle" font-size="11" fill="#9aa2b5">voisinage non renforcé : B0V, H0V</text>
    <rect x="400" y="215" width="210" height="66" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="505" y="240" text-anchor="middle" font-weight="bold" fill="#9aa2b5">ZONE 2</text>
    <text x="505" y="260" text-anchor="middle" font-size="11" fill="#9aa2b5">voisinage HT : habilitations H</text>
  </g>
</svg>`
  },

  "hb-indices": {
    caption: "Les indices d'habilitation basse tension : chaque symbole correspond à un périmètre précis",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="40" y="40" width="180" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="130" y="66" text-anchor="middle" font-weight="bold" fill="#9aa2b5">B0 / H0</text>
    <text x="130" y="86" text-anchor="middle" font-size="11" fill="#e8eaf0">non électricien, hors zone</text>
    <rect x="230" y="40" width="180" height="70" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="320" y="66" text-anchor="middle" font-weight="bold" fill="#22c55e">B1V</text>
    <text x="320" y="86" text-anchor="middle" font-size="11" fill="#e8eaf0">exécutant électricien (travaux)</text>
    <rect x="420" y="40" width="180" height="70" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="510" y="66" text-anchor="middle" font-weight="bold" fill="#22c55e">B2V</text>
    <text x="510" y="86" text-anchor="middle" font-size="11" fill="#e8eaf0">chargé de travaux (prépare, balise)</text>
    <rect x="135" y="140" width="180" height="70" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="225" y="166" text-anchor="middle" font-weight="bold" fill="#f59e0b">BR</text>
    <text x="225" y="186" text-anchor="middle" font-size="11" fill="#e8eaf0">chargé d'intervention (dépannage)</text>
    <rect x="325" y="140" width="180" height="70" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="415" y="166" text-anchor="middle" font-weight="bold" fill="#ef4444">BC</text>
    <text x="415" y="186" text-anchor="middle" font-size="11" fill="#e8eaf0">chargé de consignation</text>
    <rect x="230" y="240" width="180" height="60" rx="8" fill="#181c26" stroke="#38bdf8"/>
    <text x="320" y="264" text-anchor="middle" font-weight="bold" fill="#38bdf8">BE</text>
    <text x="320" y="284" text-anchor="middle" font-size="11" fill="#e8eaf0">essais, mesurages, vérifications</text>
  </g>
</svg>`
  },

  "hb-titre": {
    caption: "Le titre d'habilitation : délivré par l'employeur, jamais par le formateur",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="100" y="60" width="300" height="180" rx="12" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="250" y="95" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">TITRE D'HABILITATION</text>
  <line x1="130" y1="110" x2="370" y2="110" stroke="#2a3040" stroke-width="2"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="130" y="135">Nom, fonction, indice(s) : B1V, BR…</text>
    <text x="130" y="158">Domaines et limites (BT / HT, ZVR)</text>
    <text x="130" y="181">Formations suivies, date de délivrance</text>
    <text x="130" y="204">Visa de l'employeur</text>
  </g>
  <g font-size="12">
    <rect x="450" y="60" width="160" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="530" y="88" text-anchor="middle" font-weight="bold" fill="#e8eaf0">FORMATION</text>
    <text x="530" y="108" text-anchor="middle" font-size="11" fill="#9aa2b5">théorie + pratique</text>
    <rect x="450" y="170" width="160" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="530" y="198" text-anchor="middle" font-weight="bold" fill="#e8eaf0">AVIS FORMATEUR</text>
    <text x="530" y="218" text-anchor="middle" font-size="11" fill="#9aa2b5">évaluation des acquis</text>
  </g>
  <line x1="400" y1="95" x2="450" y2="95" stroke="#9aa2b5" stroke-width="1.5"/>
  <line x1="450" y1="205" x2="400" y2="170" stroke="#9aa2b5" stroke-width="1.5"/>
  <rect x="100" y="260" width="510" height="36" rx="6" fill="#181c26" stroke="#f59e0b"/>
  <text x="355" y="283" text-anchor="middle" font-size="12" fill="#f59e0b">⚠ Ce n'est pas un diplôme : c'est une reconnaissance de capacité liée à l'entreprise</text>
</svg>`
  }
};
