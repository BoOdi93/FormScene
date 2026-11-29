/* =====================================================================
   FormaHab — Figures SVG (schémas interactifs)
   ===================================================================== */
const DIAGRAMS = {
  "b0-def": {
    caption: "B0 : executant non electricien",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">B0 : executant non electricien</text>
  <rect x="40" y="60" width="170" height="120" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="125" y="85" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="bold">AUTORISE</text>
  <text x="55" y="110" fill="#22c55e" font-size="11">- brancher / debrancher</text>
  <text x="55" y="130" fill="#22c55e" font-size="11">- utiliser du materiel</text>
  <text x="55" y="150" fill="#22c55e" font-size="11">- alimenter une scene</text>
  <rect x="430" y="60" width="170" height="120" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="515" y="85" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">INTERDIT</text>
  <text x="445" y="110" fill="#ef4444" font-size="11">- ouvrir un coffret</text>
  <text x="445" y="130" fill="#ef4444" font-size="11">- demonter un tabouret</text>
  <text x="445" y="150" fill="#ef4444" font-size="11">- consigner un circuit</text>
  <rect x="255" y="200" width="130" height="60" rx="10" fill="#14532d" stroke="#22c55e"/>
  <text x="320" y="225" text-anchor="middle" fill="#e8eaf0" font-size="12">habilitation</text>
  <text x="320" y="245" text-anchor="middle" fill="#e8eaf0" font-size="12">delivree par employeur</text>
  <line x1="210" y1="120" x2="430" y2="120" stroke="#2a3040" stroke-dasharray="6 4"/>
  <text x="320" y="112" text-anchor="middle" fill="#9aa2b5" font-size="11">B0 = taches elementaires</text>
</svg>`,
  },
  "b0-regles": {
    caption: "Regles d'or du B0",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Regles d'or du B0</text>
  <rect x="40" y="60" width="270" height="230" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="55" y="88" fill="#f59e0b" font-size="12" font-weight="bold">AVANT TOUTE TACHE</text>
  <text x="55" y="115" fill="#e8eaf0" font-size="11">1. verifier la puissance du circuit</text>
  <text x="55" y="140" fill="#e8eaf0" font-size="11">2. verifier l'etat des cables et fiches</text>
  <text x="55" y="165" fill="#e8eaf0" font-size="11">3. ne jamais toucher une partie active</text>
  <text x="55" y="190" fill="#e8eaf0" font-size="11">4. signaler tout defaut au charge</text>
  <text x="55" y="215" fill="#e8eaf0" font-size="11">5. respecter les instructions locales</text>
  <rect x="350" y="60" width="250" height="230" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="365" y="88" fill="#f59e0b" font-size="12" font-weight="bold">EN CAS DE DOUTE</text>
  <text x="365" y="115" fill="#ef4444" font-size="11">ne pas intervenir</text>
  <text x="365" y="140" fill="#e8eaf0" font-size="11">alerter le charge de travaux</text>
  <text x="365" y="165" fill="#e8eaf0" font-size="11">attendre une consigne ecrite</text>
  <text x="365" y="200" fill="#9aa2b5" font-size="11">le B0 ne modifie jamais</text>
  <text x="365" y="220" fill="#9aa2b5" font-size="11">une installation</text>
</svg>`,
  },
  "bs-distances": {
    caption: "BS : lignes aeriennes et distance de securite",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">BS : lignes aeriennes et distance de securite</text>
  <line x1="40" y1="70" x2="600" y2="70" stroke="#ef4444" stroke-width="3"/>
  <text x="60" y="60" fill="#ef4444" font-size="12">ligne aerienne (HTA / BT)</text>
  <line x1="40" y1="170" x2="600" y2="170" stroke="#f59e0b" stroke-width="2" stroke-dasharray="10 5"/>
  <text x="60" y="190" fill="#f59e0b" font-size="12">limite de proximite</text>
  <rect x="470" y="200" width="90" height="80" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="515" y="245" text-anchor="middle" fill="#38bdf8" font-size="20">🚜</text>
  <text x="515" y="268" text-anchor="middle" fill="#e8eaf0" font-size="11">engin / PEMP</text>
  <line x1="90" y1="70" x2="90" y2="170" stroke="#9aa2b5" stroke-width="1.5"/>
  <text x="100" y="125" fill="#9aa2b5" font-size="11">distance minimale</text>
  <text x="320" y="240" text-anchor="middle" fill="#e8eaf0" font-size="12">zone de travail interdite au-dela de la limite</text>
  <text x="320" y="262" text-anchor="middle" fill="#9aa2b5" font-size="11">sans mesures preventives : ecran, filet, guidage, signaleur</text>
</svg>`,
  },
  "bs-materiel": {
    caption: "Mesures preventives pres d'une ligne",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Mesures preventives pres d'une ligne</text>
  <rect x="40" y="60" width="170" height="110" rx="10" fill="#1f2432" stroke="#38bdf8"/>
  <text x="125" y="90" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">ECRAN RIGIDE</text>
  <text x="55" y="115" fill="#e8eaf0" font-size="11">protection isolante</text>
  <text x="55" y="135" fill="#e8eaf0" font-size="11">posee par le B2V/BR</text>
  <rect x="235" y="60" width="170" height="110" rx="10" fill="#1f2432" stroke="#22c55e"/>
  <text x="320" y="90" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">FILET / CONE</text>
  <text x="250" y="115" fill="#e8eaf0" font-size="11">protection souple</text>
  <text x="250" y="135" fill="#e8eaf0" font-size="11">contre contact accidentel</text>
  <rect x="430" y="60" width="170" height="110" rx="10" fill="#1f2432" stroke="#f59e0b"/>
  <text x="515" y="90" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">GUIDAGE</text>
  <text x="445" y="115" fill="#e8eaf0" font-size="11">intervenant guide</text>
  <text x="445" y="135" fill="#e8eaf0" font-size="11">par une personne au sol</text>
  <rect x="160" y="200" width="320" height="80" rx="10" fill="#14532d" stroke="#22c55e"/>
  <text x="320" y="232" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">SIGNALEUR + BALISAGE</text>
  <text x="320" y="256" text-anchor="middle" fill="#9aa2b5" font-size="11">une personne alerte en permanence sur la proximite de la ligne</text>
</svg>`,
  },
  "atex-zones": {
    caption: "Zonage ATEX : gaz et poussieres",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Zonage ATEX : gaz et poussieres</text>
  <rect x="250" y="70" width="140" height="80" rx="70" fill="#ef4444" opacity="0.85"/>
  <text x="320" y="105" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">ZONE 0</text>
  <text x="320" y="125" text-anchor="middle" fill="#fff" font-size="10">atmosphere explosive permanente</text>
  <rect x="180" y="50" width="280" height="120" rx="20" fill="#f59e0b" opacity="0.5"/>
  <text x="320" y="160" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">ZONE 1 : occurrence probable</text>
  <rect x="110" y="30" width="420" height="160" rx="30" fill="#9aa2b5" opacity="0.25"/>
  <text x="320" y="182" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">ZONE 2 : occurrence rare et breve</text>
  <text x="320" y="225" text-anchor="middle" fill="#e8eaf0" font-size="12">Poussieres : zones 20 / 21 / 22 (meme logique)</text>
  <text x="320" y="250" text-anchor="middle" fill="#9aa2b5" font-size="11">materiel autorise : categorie 1 (zone 0) / 2 (zone 1) / 3 (zone 2)</text>
</svg>`,
  },
  "atex-egal": {
    caption: "Marquage du materiel ATEX",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Marquage du materiel ATEX</text>
  <circle cx="180" cy="140" r="85" fill="none" stroke="#e8eaf0" stroke-width="4"/>
  <text x="180" y="152" text-anchor="middle" fill="#e8eaf0" font-size="26" font-weight="bold">CE</text>
  <circle cx="320" cy="140" r="85" fill="none" stroke="#f59e0b" stroke-width="4"/>
  <text x="320" y="152" text-anchor="middle" fill="#f59e0b" font-size="26" font-weight="bold">Ex</text>
  <text x="320" y="180" text-anchor="middle" fill="#9aa2b5" font-size="11">II 2 G Ex ib IIB T4 Gb</text>
  <rect x="440" y="60" width="170" height="200" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="455" y="88" fill="#38bdf8" font-size="12" font-weight="bold">CLASSES T1 - T6</text>
  <text x="455" y="112" fill="#e8eaf0" font-size="11">T1 : 450 degC</text>
  <text x="455" y="134" fill="#e8eaf0" font-size="11">T2 : 300 degC</text>
  <text x="455" y="156" fill="#e8eaf0" font-size="11">T3 : 200 degC</text>
  <text x="455" y="178" fill="#e8eaf0" font-size="11">T4 : 135 degC</text>
  <text x="455" y="200" fill="#e8eaf0" font-size="11">T5 : 100 degC</text>
  <text x="455" y="222" fill="#e8eaf0" font-size="11">T6 : 85 degC</text>
  <text x="320" y="290" text-anchor="middle" fill="#9aa2b5" font-size="11">classe sous la temperature d'auto-inflammation du gaz present</text>
</svg>`,
  },
  "aipr-cats": {
    caption: "AIPR : les 3 categories",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">AIPR : les 3 categories</text>
  <rect x="40" y="60" width="170" height="180" rx="10" fill="#1f2432" stroke="#22c55e"/>
  <circle cx="125" cy="110" r="30" fill="#14532d" stroke="#22c55e"/>
  <text x="125" y="118" text-anchor="middle" fill="#22c55e" font-size="20" font-weight="bold">A</text>
  <text x="125" y="160" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">Concepteur</text>
  <text x="55" y="185" fill="#9aa2b5" font-size="11">etablit le DICT / DCE,</text>
  <text x="55" y="205" fill="#9aa2b5" font-size="11">encadre les travaux</text>
  <rect x="235" y="60" width="170" height="180" rx="10" fill="#1f2432" stroke="#38bdf8"/>
  <circle cx="320" cy="110" r="30" fill="#0c2d3d" stroke="#38bdf8"/>
  <text x="320" y="118" text-anchor="middle" fill="#38bdf8" font-size="20" font-weight="bold">B</text>
  <text x="320" y="160" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">Executant</text>
  <text x="250" y="185" fill="#9aa2b5" font-size="11">realise les travaux</text>
  <text x="250" y="205" fill="#9aa2b5" font-size="11">a proximite des reseaux</text>
  <rect x="430" y="60" width="170" height="180" rx="10" fill="#1f2432" stroke="#f59e0b"/>
  <circle cx="515" cy="110" r="30" fill="#3d2a0c" stroke="#f59e0b"/>
  <text x="515" y="118" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">C</text>
  <text x="515" y="160" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">Autres intervenants</text>
  <text x="445" y="185" fill="#9aa2b5" font-size="11">surveillance, vente,</text>
  <text x="445" y="205" fill="#9aa2b5" font-size="11">controle, hotline</text>
  <text x="320" y="280" text-anchor="middle" fill="#9aa2b5" font-size="11">autorisation delivree par l'employeur apres formation</text>
</svg>`,
  },
  "aipr-travaux": {
    caption: "Avant de creuser : detection et prevention",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Avant de creuser : detection et prevention</text>
  <rect x="40" y="60" width="170" height="100" rx="10" fill="#1f2432" stroke="#38bdf8"/>
  <text x="125" y="90" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">1. DT-DICT</text>
  <text x="55" y="115" fill="#e8eaf0" font-size="11">declaration de projet</text>
  <text x="55" y="135" fill="#9aa2b5" font-size="11">au guichet unique</text>
  <rect x="235" y="60" width="170" height="100" rx="10" fill="#1f2432" stroke="#22c55e"/>
  <text x="320" y="90" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">2. DETECTION</text>
  <text x="250" y="115" fill="#e8eaf0" font-size="11">georadar, sondage,</text>
  <text x="250" y="135" fill="#9aa2b5" font-size="11">plans des reseaux</text>
  <rect x="430" y="60" width="170" height="100" rx="10" fill="#1f2432" stroke="#f59e0b"/>
  <text x="515" y="90" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">3. FOUILLE</text>
  <text x="445" y="115" fill="#e8eaf0" font-size="11">sondage a la main</text>
  <text x="445" y="135" fill="#9aa2b5" font-size="11">proche du reseau</text>
  <text x="320" y="200" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">Degagements mechaniques</text>
  <text x="320" y="225" text-anchor="middle" fill="#9aa2b5" font-size="11">aucun degagement a moins de 0,50 m d'un reseau</text>
  <text x="320" y="245" text-anchor="middle" fill="#9aa2b5" font-size="11">executes a la pelle, a la barre a mine ou a l'aspirateur</text>
  <text x="320" y="280" text-anchor="middle" fill="#9aa2b5" font-size="11">techniques preventives : derogation, protection rigide, mise en hysteria</text>
</svg>`,
  },
};
