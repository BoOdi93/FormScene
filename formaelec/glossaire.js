/* =====================================================================
   FormaElec — Glossaire des sous-fiches
   Chaque entrée : un terme cliquable dans les fiches, une définition
   claire et un schéma explicatif. Figures eg-* dédiées au glossaire.
   ===================================================================== */

Object.assign(DIAGRAMS, {

  "eg-ohm": {
    caption: "Tension, courant, résistance : la loi d'Ohm relie les trois (U = R × I)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="110" width="180" height="70" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="150" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">SOURCE</text>
  <text x="150" y="160" text-anchor="middle" font-size="11" fill="#9aa2b5">tension U en volts (V)</text>
  <line x1="240" y1="130" x2="400" y2="130" stroke="#e8eaf0" stroke-width="3"/>
  <text x="320" y="120" text-anchor="middle" font-size="12" fill="#38bdf8">courant I (ampères, A) →</text>
  <rect x="400" y="105" width="110" height="50" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="455" y="126" text-anchor="middle" font-size="12" font-weight="bold" fill="#22c55e">RÉSISTANCE</text>
  <text x="455" y="146" text-anchor="middle" font-size="10" fill="#9aa2b5">R en ohms (Ω)</text>
  <line x1="455" y1="155" x2="455" y2="240" stroke="#e8eaf0" stroke-width="3"/>
  <line x1="150" y1="180" x2="150" y2="240" stroke="#e8eaf0" stroke-width="3"/>
  <line x1="150" y1="240" x2="455" y2="240" stroke="#e8eaf0" stroke-width="3"/>
  <rect x="180" y="262" width="280" height="36" rx="6" fill="#181c26" stroke="#38bdf8"/>
  <text x="320" y="285" text-anchor="middle" font-size="14" font-weight="bold" fill="#38bdf8">U = R × I</text>
  <text x="560" y="130" font-size="9.2" fill="#9aa2b5">le corps humain</text>
  <text x="560" y="146" font-size="11" fill="#9aa2b5">≈ 1 000 Ω :</text>
  <text x="560" y="162" font-size="11" fill="#ef4444">230 V →</text>
  <text x="560" y="177" font-size="11" fill="#ef4444">230 mA</text>
</svg>`
  },

  "eg-diff": {
    caption: "Le différentiel 30 mA : il compare ce qui part et ce qui revient, et coupe en cas de fuite",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="70" y="90" width="150" height="120" rx="10" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="145" y="130" text-anchor="middle" font-size="12" font-weight="bold" fill="#38bdf8">DIFFÉRENTIEL</text>
  <text x="145" y="150" text-anchor="middle" font-size="11" fill="#9aa2b5">30 mA</text>
  <text x="145" y="170" text-anchor="middle" font-size="10" fill="#9aa2b5">torique de mesure</text>
  <line x1="220" y1="120" x2="440" y2="120" stroke="#22c55e" stroke-width="3"/>
  <line x1="220" y1="170" x2="440" y2="170" stroke="#e8eaf0" stroke-width="3"/>
  <text x="330" y="110" text-anchor="middle" font-size="11" fill="#22c55e">phase (aller)</text>
  <text x="330" y="192" text-anchor="middle" font-size="11" fill="#9aa2b5">neutre (retour)</text>
  <rect x="440" y="95" width="120" height="100" rx="8" fill="#141824" stroke="#2a3040"/>
  <text x="500" y="150" text-anchor="middle" font-size="12" fill="#e8eaf0">Charge ⚙</text>
  <path d="M 330 120 L 330 230 L 500 230 L 500 195" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="5 4"/>
  <circle cx="330" cy="235" r="14" fill="#141824" stroke="#ef4444" stroke-width="2"/>
  <text x="330" y="272" text-anchor="middle" font-size="11" fill="#ef4444">fuite : 30 mA qui ne reviennent pas → coupure &lt; 0,3 s</text>
</svg>`
  },

  "eg-condamn": {
    caption: "Condamnation : cadenas + béquille, une clé par intervenant, personne ne peut réalimenter",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="90" y="70" width="200" height="180" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="190" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">COFFRET</text>
  <rect x="150" y="130" width="80" height="30" rx="6" fill="#141824" stroke="#9aa2b5"/>
  <text x="190" y="150" text-anchor="middle" font-size="10" fill="#e8eaf0">sectionneur</text>
  <rect x="160" y="180" width="60" height="46" rx="6" fill="#141824" stroke="#f59e0b" stroke-width="2"/>
  <path d="M 178 180 v-14 a12 12 0 0 1 24 0 v14" fill="none" stroke="#f59e0b" stroke-width="4"/>
  <text x="190" y="208" text-anchor="middle" font-size="10" fill="#f59e0b">cadenas 🔒</text>
  <g font-size="12">
    <rect x="350" y="60" width="250" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="475" y="87" text-anchor="middle" fill="#e8eaf0">+ béquille de condamnation</text>
    <rect x="350" y="116" width="250" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="475" y="143" text-anchor="middle" fill="#e8eaf0">+ pancarte "consignation"</text>
    <rect x="350" y="172" width="250" height="44" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="475" y="199" text-anchor="middle" fill="#ef4444">1 clé = 1 intervenant</text>
    <rect x="350" y="228" width="250" height="44" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="475" y="255" text-anchor="middle" fill="#22c55e">aucune réalimentation possible</text>
  </g>
</svg>`
  },

  "eg-vat": {
    caption: "VAT : un vérificateur dédié, testé avant et après la mesure",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="60" width="240" height="160" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="180" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#22c55e">VAT</text>
  <g font-size="11" fill="#e8eaf0" text-anchor="middle">
    <text x="180" y="115">Vérification d'Absence de Tension</text>
    <text x="180" y="136">chaque conducteur actif, un par un</text>
    <text x="180" y="160" fill="#9aa2b5">VAT homologué NF EN 61243-3</text>
    <text x="180" y="180" fill="#9aa2b5">un multimètre ne suffit pas</text>
  </g>
  <g font-size="12">
    <rect x="360" y="60" width="240" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="480" y="87" text-anchor="middle" fill="#e8eaf0">1. Tester le VAT sur source connue</text>
    <rect x="360" y="118" width="240" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="480" y="145" text-anchor="middle" fill="#e8eaf0">2. Mesurer chaque conducteur</text>
    <rect x="360" y="176" width="240" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="480" y="203" text-anchor="middle" fill="#e8eaf0">3. Retester le VAT sur la source</text>
  </g>
  <rect x="60" y="250" width="540" height="40" rx="8" fill="#181c26" stroke="#ef4444"/>
  <text x="330" y="275" text-anchor="middle" font-size="12" fill="#ef4444">Un VAT non testé = une consignation potentiellement invalide</text>
</svg>`
  },

  "eg-malt": {
    caption: "Mise à la terre et en court-circuit : on évacue toute tension réapparaissant par erreur",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="80" y="60" width="480" height="40" rx="6" fill="#1f2432" stroke="#2a3040"/>
  <text x="320" y="86" text-anchor="middle" font-size="12" fill="#e8eaf0">JEU DE BARRES CONSIGNÉ (0 V vérifié)</text>
  <line x1="160" y1="100" x2="160" y2="200" stroke="#f59e0b" stroke-width="3"/>
  <line x1="320" y1="100" x2="320" y2="200" stroke="#f59e0b" stroke-width="3"/>
  <line x1="480" y1="100" x2="480" y2="200" stroke="#f59e0b" stroke-width="3"/>
  <g stroke="#f59e0b" stroke-width="3">
    <line x1="160" y1="200" x2="160" y2="235"/>
    <line x1="320" y1="200" x2="320" y2="235"/>
    <line x1="480" y1="200" x2="480" y2="235"/>
  </g>
  <g stroke="#22c55e" stroke-width="3">
    <line x1="120" y1="245" x2="200" y2="245"/>
    <line x1="135" y1="255" x2="185" y2="255"/>
    <line x1="150" y1="265" x2="170" y2="265"/>
    <line x1="280" y1="245" x2="360" y2="245"/>
    <line x1="295" y1="255" x2="345" y2="255"/>
    <line x1="310" y1="265" x2="330" y2="265"/>
    <line x1="440" y1="245" x2="520" y2="245"/>
    <line x1="455" y1="255" x2="505" y2="255"/>
    <line x1="470" y1="265" x2="490" y2="265"/>
  </g>
  <text x="320" y="300" text-anchor="middle" font-size="11" fill="#9aa2b5">piquets de terre reliés entre eux : court-circuit franc en cas de réalimentation accidentelle</text>
</svg>`
  },

  "eg-permis": {
    caption: "Le permis de consignation : le document qui formalise chaque étape",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="140" y="40" width="360" height="240" rx="10" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="75" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">PERMIS DE CONSIGNATION</text>
  <line x1="170" y1="92" x2="470" y2="92" stroke="#2a3040" stroke-width="2"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="170" y="118">• Ouvrage / installation concernée</text>
    <text x="170" y="142">• Organes de coupure ouverts + condamnés</text>
    <text x="170" y="166">• Résultat de la VAT (0 V constaté)</text>
    <text x="170" y="190">• Nom du chargé de consignation (BC)</text>
    <text x="170" y="214">• Nom du chargé de travaux / interventions</text>
    <text x="170" y="238">• Date, heure, signatures</text>
  </g>
  <rect x="60" y="290" width="520" height="24" rx="6" fill="#181c26" stroke="#f59e0b"/>
  <text x="320" y="307" text-anchor="middle" font-size="11" fill="#f59e0b">Chaque étape est datée et signée : la traçabilité fait partie de la sécurité</text>
</svg>`
  },

  "eg-epi": {
    caption: "Gants isolants : classement par tension maximale d'utilisation",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="60" y="70" width="130" height="80" rx="10" fill="#181c26" stroke="#22c55e"/>
    <text x="125" y="100" font-size="26">🧤</text>
    <text x="125" y="130" font-weight="bold" fill="#22c55e">Classe 00</text>
    <rect x="210" y="70" width="130" height="80" rx="10" fill="#181c26" stroke="#22c55e"/>
    <text x="275" y="100" font-size="26">🧤</text>
    <text x="275" y="130" font-weight="bold" fill="#22c55e">Classe 0</text>
    <rect x="360" y="70" width="130" height="80" rx="10" fill="#181c26" stroke="#f59e0b"/>
    <text x="425" y="100" font-size="26">🧤</text>
    <text x="425" y="130" font-weight="bold" fill="#f59e0b">Classe 1</text>
    <rect x="510" y="70" width="110" height="80" rx="10" fill="#181c26" stroke="#f59e0b"/>
    <text x="565" y="100" font-size="26">🧤</text>
    <text x="565" y="130" font-weight="bold" fill="#f59e0b">Classe 2</text>
  </g>
  <g font-size="12" fill="#e8eaf0" text-anchor="middle">
    <text x="125" y="180">500 V</text>
    <text x="275" y="180">1 000 V</text>
    <text x="425" y="180">7 500 V</text>
    <text x="565" y="180">17 000 V</text>
  </g>
  <rect x="60" y="210" width="560" height="80" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <g font-size="12" fill="#e8eaf0">
    <text x="80" y="240">• Test au gonflage avant chaque utilisation : jamais de gants piqués ou poreux</text>
    <text x="80" y="264">• Contrôle électrique périodique réglementaire (date sur l'étiquette)</text>
    <text x="80" y="284" fill="#9aa2b5">Toujours des gants en cuir par-dessus pour protéger l'isolant</text>
  </g>
</svg>`
  },

  "eg-balisage": {
    caption: "Balisage : délimiter, signaler, interdire l'accès à la zone de travail",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="150" y="120" width="340" height="130" rx="10" fill="#181c26" stroke="#f59e0b" stroke-width="2" stroke-dasharray="8 6"/>
  <text x="320" y="180" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">ZONE DE TRAVAIL</text>
  <text x="320" y="205" text-anchor="middle" font-size="11" fill="#9aa2b5">armoire consignée + chantier délimité</text>
  <g font-size="22">
    <text x="150" y="150">🚧</text>
    <text x="480" y="150">🚧</text>
    <text x="150" y="240">🚧</text>
    <text x="480" y="240">🚧</text>
  </g>
  <rect x="60" y="60" width="130" height="44" rx="8" fill="#1f2432" stroke="#ef4444"/>
  <text x="125" y="82" text-anchor="middle" font-size="11" fill="#ef4444">⚠ Ne pas franchir</text>
  <text x="125" y="96" text-anchor="middle" font-size="10" fill="#9aa2b5">interdiction</text>
  <rect x="450" y="60" width="130" height="44" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="515" y="82" text-anchor="middle" font-size="11" fill="#38bdf8">⚠ Travaux en cours</text>
  <text x="515" y="96" text-anchor="middle" font-size="10" fill="#9aa2b5">signalement</text>
  <text x="320" y="290" text-anchor="middle" font-size="11" fill="#9aa2b5">rubalise, panneaux, cones : le balisage protège les autres autant que les intervenants</text>
</svg>`
  },

  "eg-recyclage": {
    caption: "Le recyclage : maintien et actualisation des compétences, tous les 3 ans en usuel",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M 320 60 A 100 100 0 1 1 250 84" fill="none" stroke="#38bdf8" stroke-width="6"/>
  <polygon points="250,64 236,90 266,88" fill="#38bdf8"/>
  <g font-size="12" text-anchor="middle">
    <rect x="440" y="60" width="160" height="70" rx="10" fill="#181c26" stroke="#2a3040"/>
    <text x="520" y="90" font-weight="bold" fill="#e8eaf0">Formation initiale</text>
    <text x="520" y="112" font-size="11" fill="#9aa2b5">théorie + pratique</text>
    <rect x="440" y="150" width="160" height="70" rx="10" fill="#181c26" stroke="#2a3040"/>
    <text x="520" y="180" font-weight="bold" fill="#e8eaf0">Titre délivré</text>
    <text x="520" y="202" font-size="11" fill="#9aa2b5">par l'employeur</text>
    <rect x="440" y="240" width="160" height="70" rx="10" fill="#181c26" stroke="#f59e0b"/>
    <text x="520" y="270" font-weight="bold" fill="#f59e0b">Recyclage</text>
    <text x="520" y="292" font-size="11" fill="#9aa2b5">≈ tous les</text>
  <text x="520" y="307" font-size="11" fill="#9aa2b5">3 ans (MAC)</text>
  </g>
  <text x="200" y="170" text-anchor="middle" font-size="12" fill="#e8eaf0">Sans recyclage dans les délais,</text>
  <text x="200" y="192" text-anchor="middle" font-size="12" fill="#ef4444">le titre n'est plus valable</text>
</svg>`
  }
});

const GLOSSAIRE = [
  {
    id: "eg-tension", label: "tension", scope: ["danger", "habilitation", "consignation", "epi"], title: "Tension (U)", figure: "eg-ohm",
    definition: [
      "La <b>tension</b> (U) est la « pression électrique » qui pousse les charges dans un circuit. Elle se mesure en <b>volts (V)</b> entre deux points : 230 V entre phase et neutre, 400 V entre phases en BT.",
      "C'est la tension qui impose le courant dans le corps : plus elle est élevée, plus le courant traversant le corps est grand (loi d'Ohm : U = R × I).",
      "En spectacle : prises 230 V, rails 400 V en triphasé, batteries 12/24 V. Toute tension supérieure à 50 V en alternatif est considérée comme dangereuse en environnement sec."
    ]
  },
  {
    id: "eg-courant", label: "courant", scope: ["danger", "habilitation", "consignation", "epi"], title: "Courant (I)", figure: "eg-ohm",
    definition: [
      "Le <b>courant</b> (I) est le débit des charges électriques, mesuré en <b>ampères (A)</b> — et en milliampères (mA) pour le corps humain.",
      "C'est lui qui provoque les effets dangereux : 10 mA tétanisent, 30 mA paralysent la respiration, au-delà de 75 mA le cœur peut passer en fibrillation.",
      "Le différentiel 30 mA surveille ce courant de fuite et coupe le circuit avant qu'il ne devienne létal."
    ]
  },
  {
    id: "eg-ampere", label: "ampère", scope: ["danger", "epi"], title: "Ampère (A)", figure: "eg-ohm",
    definition: [
      "L'<b>ampère (A)</b> est l'unité du courant électrique : 1 A = 1 000 mA.",
      "Une prise domestique classique supporte 16 A ; un gradateur de lumière ou un modulon peuvent demander 10 à 25 A par circuit.",
      "Le seuil létal pour le corps humain est de l'ordre de quelques dizaines de mA : il suffit donc de 1/1000e d'un ampère pour mettre la vie en danger."
    ]
  },
  {
    id: "eg-resistance", label: "résistance", scope: ["danger"], title: "Résistance (R)", figure: "eg-ohm",
    definition: [
      "La <b>résistance</b> (R) s'oppose au passage du courant ; elle se mesure en <b>ohms (Ω)</b>.",
      "Le corps humain présente une résistance d'environ 1 000 à 2 000 Ω selon l'humidité de la peau : sous 230 V, cela donne un courant de 100 à 230 mA, potentiellement mortel.",
      "Peau mouillée ou blessée = résistance divisée : le courant double ou triple. C'est pourquoi on ne travaille jamais électrique en étant mouillé."
    ]
  },
  {
    id: "eg-electrisation", label: "électrisation", scope: ["danger", "habilitation", "consignation", "epi"], title: "Électrisation", figure: "ef-corps",
    definition: [
      "L'<b>électrisation</b> est le passage du courant dans le corps humain. Ses effets dépendent du courant, de la durée et du trajet (main-main, main-pied).",
      "Seuils clés : 0,5 mA perception, 10 mA tétanisation (on ne peut plus lâcher), 30 mA paralysie respiratoire, au-delà de 75 mA fibrillation cardiaque.",
      "Toute électrisation, même sans blessure visible, impose un avis médical : des troubles cardiaques peuvent apparaître plusieurs heures après."
    ]
  },
  {
    id: "eg-electrocution", label: "électrocution", scope: ["danger", "habilitation"], title: "Électrocution", figure: "ef-corps",
    definition: [
      "L'<b>électrocution</b> est une électrisation ayant entraîné la mort.",
      "En France, l'électricité tue chaque année des dizaines de personnes, principalement lors de travaux sur des installations que l'on croyait hors tension.",
      "C'est exactement le risque que supprime la consignation : rendre le circuit incapable d'être réalimenté pendant les travaux."
    ]
  },
  {
    id: "eg-fibrillation", label: "fibrillation", scope: ["danger"], title: "Fibrillation ventriculaire", figure: "ef-corps",
    definition: [
      "La <b>fibrillation ventriculaire</b> est un chaos électrique du cœur : les fibres se contractent désordonnées, le cœur ne pompe plus.",
      "Elle survient à partir d'environ 75 mA traversant le thorax. Sans défibrillation rapide (DAE), c'est l'arrêt cardiaque définitif.",
      "C'est la raison d'être du différentiel 30 mA : il coupe bien avant ce seuil. Et celle du DAE présent sur les sites de spectacle."
    ]
  },
  {
    id: "eg-arc", label: "arc électrique", scope: ["danger", "epi"], title: "Arc électrique", figure: "ef-arc",
    definition: [
      "Un <b>arc électrique</b> est un courant qui traverse l'air : température de l'ordre de 20 000 °C, lumière intense, projection de métal fondu.",
      "Il survient lors d'un court-circuit, d'une manœuvre sous charge ou d'un contact accidentel entre conducteurs.",
      "Conséquences : brûlures profondes, cécité, surpression (arc blast) qui projette la personne. On s'en protège avec un écran facial anti-arc et des vêtements adaptés, jamais en manœuvrant dénudé."
    ]
  },
  {
    id: "eg-direct", label: "contact direct", scope: ["danger", "habilitation", "epi"], title: "Contact direct", figure: "ef-contacts",
    definition: [
      "Le <b>contact direct</b> est le contact d'une personne avec une <b>partie active</b> sous tension : conducteur nu, borne, rail de tableau.",
      "Protections : isolation des conducteurs, barrières, enveloppes, distances, et différentiel 30 mA en dernier rempart.",
      "En scène, cas typiques : rallonge au conducteur dénudé, sortie DMX ouverte à côté d'une phase, tableau ouvert."
    ]
  },
  {
    id: "eg-indirect", label: "contact indirect", scope: ["danger", "habilitation", "epi"], title: "Contact indirect", figure: "ef-contacts",
    definition: [
      "Le <b>contact indirect</b> survient quand une <b>masse</b> (carcasse métallique d'une machine) devient accidentellement sous tension à la suite d'un défaut d'isolement.",
      "Protections : liaison à la terre de toutes les masses + dispositif différentiel qui détecte la fuite et coupe.",
      "C'est pourquoi on ne supprime jamais la broche de terre d'une rallonge : elle transforme tout défaut invisible en risque de contact indirect mortel."
    ]
  },
  {
    id: "eg-diff", label: "différentiel", scope: ["danger", "epi"], title: "Dispositif différentiel 30 mA", figure: "eg-diff",
    definition: [
      "Le <b>différentiel</b> compare le courant qui part (phase) et celui qui revient (neutre). Écart = fuite quelque part, possiblement à travers un corps humain.",
      "Si l'écart atteint 30 mA, il coupe en moins de 0,3 s : bien avant la fibrillation cardiaque.",
      "Sur les distributions de spectacle, chaque ligne dispose d'un différentiel 30 mA. On le teste avec le bouton T avant chaque montage."
    ]
  },
  {
    id: "eg-nfc", label: "NF C 18-510", scope: ["danger", "habilitation", "consignation", "epi"], title: "NF C 18-510", figure: "hb-cadre",
    definition: [
      "La <b>NF C 18-510</b> est la norme française de référence pour toutes les opérations sur les installations électriques et dans leur voisinage.",
      "Elle définit les zones d'environnement, les indices d'habilitation, les règles de consignation et les EPI.",
      "Le Code du travail (art. R. 4544-9 et suivants) rend cette formation obligatoire : c'est elle qui prépare à la délivrance du titre d'habilitation."
    ]
  },
  {
    id: "eg-zvr", label: "zone de voisinage renforcé", scope: ["habilitation", "epi"], title: "Zone de voisinage renforcé (ZVR)", figure: "hb-zones",
    definition: [
      "La <b>zone de voisinage renforcé</b> (zone 4 en BT) est la zone proche de parties actives non protégées : ouverture d'un tableau, armoire ouverte, travail le long d'une ligne.",
      "Y pénétrer exige une habilitation avec l'indice V (B1V, B2V…) : un B0/H0 n'y a pas accès.",
      "En festival, on entre en ZVR dès l'ouverture du tableau de distribution pour raccorder une rallonge : cela exige les habilitations et les EPI associés."
    ]
  },
  {
    id: "eg-b0", label: "B0 / H0", scope: ["habilitation"], title: "B0 et H0 — personnel non électricien", figure: "hb-indices",
    definition: [
      "<b>B0</b> (basse tension) et <b>H0</b> (haute tension) concernent le personnel <b>non électricien</b> travaillant au voisinage d'installations électriques.",
      "Ils permettent de travailler hors zone de voisinage renforcé : monter un décor, tirer des câbles à distance des tableaux.",
      "Ils n'autorisent aucune ouverture de tableau ni intervention sur des parties actives."
    ]
  },
  {
    id: "eg-b1v", label: "B1V", scope: ["habilitation"], title: "B1V — exécutant électricien", figure: "hb-indices",
    definition: [
      "<b>B1V</b> est l'habilitation de l'<b>exécutant électricien</b> réalisant des travaux hors tension en zone de voisinage renforcé.",
      "Il travaille sur les instructions d'un chargé de travaux (B2V) et sur une installation consignée.",
      "Dans le spectacle, c'est le niveau du technicien qui raccorde et câble sous la direction du régi : il intervient toujours hors tension."
    ]
  },
  {
    id: "eg-b2v", label: "B2V", scope: ["habilitation"], title: "B2V — chargé de travaux", figure: "hb-indices",
    definition: [
      "<b>B2V</b> est l'habilitation du <b>chargé de travaux</b> : il prépare, balise, fait consigner par un BC, encadre l'équipe et vérifie que chacun respecte les limites de son habilitation.",
      "Il rédige les instructions et s'assure que personne n'intervient au-delà de son périmètre.",
      "Chef de pont ou régisseur lumière/son : le B2V est le niveau attendu pour organiser les travaux électriques."
    ]
  },
  {
    id: "eg-br", label: "BR", scope: ["habilitation"], title: "BR — chargé d'intervention", figure: "hb-indices",
    definition: [
      "<b>BR</b> est l'habilitation du <b>chargé d'intervention</b> générale BT : dépannages et connexions pour restaurer l'alimentation, avec des règles strictes.",
      "Il peut intervenir au voisinage de parties actives avec des EPI complets, dans un périmètre défini par son titre.",
      "C'est l'habilitation typique du technicien de maintenance qui dépanne une distribution pendant un événement."
    ]
  },
  {
    id: "eg-bc", label: "BC", scope: ["habilitation", "consignation"], title: "BC — chargé de consignation", figure: "hb-indices",
    definition: [
      "<b>BC</b> est l'habilitation du <b>chargé de consignation</b> : la seule personne autorisée à séparer, condamner, vérifier et déconsigner un circuit.",
      "Il délivre le permis de consignation au chargé de travaux et le reprend à la fin.",
      "Sans BC, pas de consignation : c'est le verrou réglementaire entre « quelqu'un risque de réalimenter » et « installation réputée hors tension »."
    ]
  },
  {
    id: "eg-be", label: "BE", scope: ["habilitation"], title: "BE — essais, mesurages, vérifications", figure: "hb-indices",
    definition: [
      "<b>BE</b> est l'habilitation pour effectuer des <b>essais, mesurages et vérifications</b> sur des installations, y compris au voisinage de parties actives.",
      "Elle se décline par indice (BE Essai, BE Mesurage, BE Vérification) selon l'opération.",
      "Le réceptionniste d'une installation provisoire de scène (obligatoire avant la première) est un BE Vérification."
    ]
  },
  {
    id: "eg-titre", label: "titre d'habilitation", scope: ["danger", "habilitation", "consignation", "epi"], title: "Titre d'habilitation", figure: "hb-titre",
    definition: [
      "Le <b>titre d'habilitation</b> est le document délivré par l'<b>employeur</b> après formation et avis du formateur : il autorise son titulaire à effectuer les opérations correspondant à son indice.",
      "Il mentionne les indices, les domaines (BT/HT), les limites et les formations suivies. Il reste la propriété de l'entreprise.",
      "Ce n'est ni un diplôme ni un certificat : sans titre délivré par un employeur, on n'est pas habilité, même avec une formation récente."
    ]
  },
  {
    id: "eg-employeur", label: "employeur", scope: ["habilitation"], title: "Rôle de l'employeur", figure: "hb-cadre",
    definition: [
      "L'<b>employeur</b> porte l'obligation de sécurité : former le personnel, évaluer les risques, fournir les EPI et délivrer les titres d'habilitation.",
      "Il organise les formations (initiale et recyclage), tient le dossier de chaque salarié et vérifie le respect des règles.",
      "En cas d'accident, sa responsabilité est engagée si la formation, les EPI ou la consignation n'ont pas été assurés."
    ]
  },
  {
    id: "eg-consignation", label: "consignation", scope: ["danger", "habilitation", "consignation", "epi"], title: "Consignation", figure: "cs-pourquoi",
    definition: [
      "La <b>consignation</b> rend une installation électrique inoffensive : séparée de toute source, condamnée, identifiée, vérifiée hors tension, mise à la terre si nécessaire.",
      "Elle se déroule en 5 étapes obligatoires dans l'ordre : séparation, condamnation, identification, VAT, mise à la terre.",
      "Simple coupure ≠ consignation : sans cadenas ni VAT, n'importe qui peut réalimenter pendant que vous travaillez."
    ]
  },
  {
    id: "eg-separation", label: "séparation", scope: ["consignation"], title: "Séparation (1ʳᵉ étape)", figure: "cs-etapes",
    definition: [
      "La <b>séparation</b> consiste à ouvrir TOUS les organes de coupure qui peuvent alimenter le circuit : disjoncteur principal, sectionneurs, pas seulement l'interrupteur local.",
      "On vérifie qu'aucune autre source ne peut alimenter l'installation (groupe électrogène, onduleur, boucle de secours).",
      "C'est la première étape : sans séparation complète, les étapes suivantes n'ont aucun sens."
    ]
  },
  {
    id: "eg-condamnation", label: "condamnation", scope: ["consignation"], title: "Condamnation (2ᵉ étape)", figure: "eg-condamn",
    definition: [
      "La <b>condamnation</b> bloque mécaniquement les organes de coupure en position ouverte : cadenas + béquille, pancarte de consignation.",
      "Chaque intervenant dispose de sa propre clé : personne ne peut réalimenter tant qu'une clé est dehors.",
      "Elle s'accompagne du balisage de la zone pour empêcher toute manœuvre accidentelle."
    ]
  },
  {
    id: "eg-identification", label: "identification", scope: ["consignation"], title: "Identification (3ᵉ étape)", figure: "cs-etapes",
    definition: [
      "L'<b>identification</b> vérifie qu'on a bien consigné LE circuit sur lequel on va travailler : repérage sur le schéma, suivi de câble, essai de fonctionnement avant séparation.",
      "Erreur classique : consigner le mauvais disjoncteur dans un tableau mal repéré — et ouvrir le circuit voisin sous tension.",
      "Dans un rack ou un tableau de spectacle, l'étiquetage propre est la première protection contre cette erreur."
    ]
  },
  {
    id: "eg-vat", label: "VAT", scope: ["consignation", "epi"], title: "VAT — Vérification d'Absence de Tension", figure: "eg-vat",
    definition: [
      "La <b>VAT</b> est la vérification de l'absence de tension : elle s'effectue sur CHAQUE conducteur actif, avec un vérificateur dédié (CAT III 1000 V).",
      "Séquence obligatoire : tester le VAT sur une source connue, mesurer chaque conducteur, retester le VAT sur la source connue.",
      "Un VAT non testé est une VAT potentiellement en panne : une consignation sans VAT valide n'est pas une consignation."
    ]
  },

  {
    id: "eg-malt", label: "mise à la terre", scope: ["danger", "consignation"], title: "Mise à la terre et en court-circuit", figure: "eg-malt",
    definition: [
      "Après la VAT, la <b>mise à la terre et en court-circuit</b> (MALT) relie chaque conducteur actif à la terre avec des piquets dédiés.",
      "But : si quelqu'un réalimente par erreur, le courant s'évacue par le court-circuit franc et déclenche immédiatement la protection.",
      "C'est la dernière barrière physique : l'installation ne peut plus rester sous tension, même en cas d'erreur humaine."
    ]
  },
  {
    id: "eg-permis", label: "permis de consignation", scope: ["consignation"], title: "Permis de consignation", figure: "eg-permis",
    definition: [
      "Le <b>permis de consignation</b> est le document officiel qui formalise la consignation : installation concernée, organes ouverts et condamnés, résultat de VAT, noms du BC et du chargé de travaux, dates et signatures.",
      "Il est délivré par le chargé de consignation au chargé de travaux, et restitué à la déconsignation.",
      "Sans permis écrit et signé, l'intervention hors tension n'est pas réglementairement autorisée."
    ]
  },
  {
    id: "eg-deconsignation", label: "déconsignation", scope: ["consignation"], title: "Déconsignation", figure: "cs-decon",
    definition: [
      "La <b>déconsignation</b> est l'opération inverse : vérifier le chantier propre, retirer MALT puis condamnations, refermer, informer tout le monde, et réalimenter.",
      "Elle ne se fait qu'après accord de tous les intervenants et restitution de toutes les clés.",
      "Une déconsignation bâclée réalimente un circuit encore câblé : c'est une cause classique d'accident grave en fin de montage."
    ]
  },
  {
    id: "eg-epi", label: "EPI", scope: ["danger", "habilitation", "consignation", "epi"], title: "EPI — Équipements de Protection Individuelle", figure: "ep-epi",
    definition: [
      "Les <b>EPI</b> électriques : gants isolants, écran facial anti-arc, tablier, tapis isolant, casque, vêtements anti-arc.",
      "Ils se choisissent selon la tension (classe des gants) et l'opération (travaux hors tension, intervention BR, essais BE).",
      "Ils protègent en dernier recours : la priorité reste la consignation. Des EPI ne rendent jamais une intervention sous tension autorisée."
    ]
  },
  {
    id: "eg-gants", label: "gants isolants", scope: ["epi"], title: "Gants isolants", figure: "eg-epi",
    definition: [
      "Les <b>gants isolants</b> se classent selon la tension maximale : classe 00 (500 V), 0 (1 000 V), 1 (7 500 V), 2 (17 000 V).",
      "Avant chaque utilisation : test au gonflage (pas de piqure, pas de craquelure). Contrôle périodique réglementaire daté obligatoire.",
      "On les porte toujours avec des sur-gants en cuir qui protègent l'isolant des coupures et de la chaleur."
    ]
  },
  {
    id: "eg-outillage", label: "outillage isolé", scope: ["epi"], title: "Outillage isolé", figure: "ep-outillage",
    definition: [
      "L'<b>outillage isolé</b> (tournevis, pinces, clés) possède une isolation testée à 1 000 V, marquée par une bague colorée normalisée.",
      "Les appareils de mesure (VAT, multimètre, pince ampèremétrique) doivent être de catégorie CAT III 1000 V minimum pour les tableaux BT, avec fusible interne.",
      "Outillage métallique nu = pont possible entre deux conducteurs : on ne travaille jamais sous tension avec un outillage non isolé."
    ]
  },
  {
    id: "eg-balisage", label: "balisage", scope: ["habilitation", "consignation"], title: "Balisage", figure: "eg-balisage",
    definition: [
      "Le <b>balisage</b> délimite physiquement la zone de travail : rubalise, panneaux, cônes, signalisation d'interdiction d'accès.",
      "Il empêche les non-habilités de pénétrer en zone de voisinage renforcé et protège les passants des chutes d'objets et du sol encombré.",
      "Il est posé par le chargé de travaux (B2V) avant le début de l'intervention, et retiré à la fin."
    ]
  },
  {
    id: "eg-recyclage", label: "recyclage", scope: ["habilitation"], title: "Recyclage (MAC)", figure: "eg-recyclage",
    definition: [
      "L'habilitation se <b>recycle</b> : le maintien et l'actualisation des compétences (MAC) se fait en général tous les 3 ans en BT.",
      "Sans recyclage dans les délais, le titre d'habilitation n'est plus valable : l'employeur doit le retirer ou le renouveler après nouvelle formation.",
      "Les recommandations et la norme évoluent : le recyclage est aussi l'occasion d'intégrer les retours d'expérience accidents."
    ]
  },
  {
    id: "eg-distances", label: "distances de sécurité", scope: ["epi"], title: "Distances de sécurité", figure: "ep-distances",
    definition: [
      "Les <b>distances de sécurité</b> augmentent avec la tension : de l'ordre de 0,3 m en BT, 0,5 m en HTA, 1 m et plus en HT (valeurs selon la NF C 18-510).",
      "Elles s'appliquent au corps ET aux objets conducteurs : échelle alu, échafaudage métallique, tuyau, règle.",
      "Franchir une distance de sécurité sans habilitation ni consignation est la cause type d'accident par arc lors des montages sous lignes ou près de tableaux ouverts."
    ]
  },
  {
    id: "eg-secours", label: "SST", scope: ["epi"], title: "SST — Sauveteur Secouriste du Travail", figure: "ep-urgence",
    definition: [
      "Le <b>SST</b> est un membre de l'équipe formé aux premiers secours en entreprise : protéger, examiner, alerter, secourir.",
      "En cas d'accident électrique : couper l'alimentation SANS toucher la victime, alerter le 15/18/112, puis bilan, PLS ou RCP + DAE selon l'état.",
      "Chaque plateau ou festival doit compter des SST identifiés dans l'équipe : c'est un maillon de la réponse à l'accident."
    ]
  }
];

const HOTSPOTS = {
  "ef-corps": [
    { label: "10 mA", term: "eg-electrisation" },
    { label: "30 mA", term: "eg-diff" },
    { label: "75 mA", term: "eg-fibrillation" },
    { label: "R ≈ 1000 Ω", term: "eg-resistance" }
  ],
  "ef-arc": [
    { label: "T° ≈ 20 000 °C", term: "eg-arc" },
    { label: "⚠ Déclenchement involontaire", term: "eg-arc" }
  ],
  "ef-contacts": [
    { label: "CONTACT DIRECT", term: "eg-direct" },
    { label: "CONTACT INDIRECT", term: "eg-indirect" },
    { label: "partie active sous tension", term: "eg-tension" }
  ],
  "ef-incendie": [
    { label: "mauvais contact = échauffement", term: "eg-indirect" }
  ],
  "hb-cadre": [
    { label: "NF C 18-510", term: "eg-nfc" },
    { label: "L'EMPLOYEUR", term: "eg-employeur" },
    { label: "délivre le titre d'habilitation", term: "eg-titre" }
  ],
  "hb-zones": [
    { label: "ZONE 4 (ZVR)", term: "eg-zvr" },
    { label: "PARTIES ACTIVES", term: "eg-tension" },
    { label: "voisinage non renforcé : B0V, H0V", term: "eg-b0" }
  ],
  "hb-indices": [
    { label: "B0 / H0", term: "eg-b0" },
    { label: "B1V", term: "eg-b1v" },
    { label: "B2V", term: "eg-b2v" },
    { label: "BR", term: "eg-br" },
    { label: "BC", term: "eg-bc" },
    { label: "BE", term: "eg-be" },
    { label: "chargé de consignation", term: "eg-consignation" }
  ],
  "hb-titre": [
    { label: "TITRE D'HABILITATION", term: "eg-titre" },
    { label: "Visa de l'employeur", term: "eg-employeur" }
  ],
  "cs-pourquoi": [
    { label: "⚠ Simple coupure ≠ consignation", term: "eg-consignation" },
    { label: "Un seul chargé de consignation (BC)", term: "eg-bc" }
  ],
  "cs-etapes": [
    { label: "SÉPARATION", term: "eg-separation" },
    { label: "CONDAMNATION", term: "eg-condamnation" },
    { label: "IDENTIFICATION", term: "eg-identification" },
    { label: "VAT — vérifier l'absence de tension", term: "eg-vat" },
    { label: "MISE À LA TERRE", term: "eg-malt" }
  ],
  "cs-vat": [
    { label: "VAT 0 V", term: "eg-vat" },
    { label: "vérificateur", term: "eg-vat" }
  ],
  "cs-decon": [
    { label: "Retirer mise à la terre", term: "eg-malt" },
    { label: "l'installation est redevenue sous tension", term: "eg-deconsignation" }
  ],
  "ep-epi": [
    { label: "Gants isolants", term: "eg-gants" },
    { label: "Écran facial", term: "eg-epi" },
    { label: "Tablier isolant", term: "eg-epi" },
    { label: "Tapis isolant", term: "eg-epi" }
  ],
  "ep-outillage": [
    { label: "VAT", term: "eg-vat" },
    { label: "Outillage isolé", term: "eg-outillage" },
    { label: "Multimètre / pince", term: "eg-outillage" }
  ],
  "ep-distances": [
    { label: "CONDUCTEUR SOUS TENSION", term: "eg-tension" },
    { label: "≈ 0,3 m : BT", term: "eg-distances" }
  ],
  "ep-urgence": [
    { label: "PSC1 / SST : bilan, PLS, RCP", term: "eg-secours" },
    { label: "DAE si disponible", term: "eg-secours" }
  ]
};
