/* =====================================================================
   FormaElec — Schémas techniques (partie 2 : consignation & EPI)
   ===================================================================== */

Object.assign(DIAGRAMS, {

  "cs-pourquoi": {
    caption: "Consigner = rendre une installation inoffensive avant d'intervenir",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="70" y="60" width="200" height="180" rx="10" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="170" y="92" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">ARMERIE / TABLEAU</text>
  <line x1="100" y1="130" x2="240" y2="130" stroke="#ef4444" stroke-width="4"/>
  <text x="170" y="118" text-anchor="middle" font-size="11" fill="#ef4444">230 / 400 V ⚠</text>
  <circle cx="170" cy="185" r="16" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="170" y1="130" x2="170" y2="169" stroke="#ef4444" stroke-width="3" stroke-dasharray="4 3"/>
  <text x="170" y="270" text-anchor="middle" font-size="11" fill="#ef4444">sans consignation : danger de mort</text>
  <g font-size="12">
    <rect x="330" y="60" width="270" height="46" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="345" y="80" fill="#e8eaf0">Toute intervention hors tension</text>
    <text x="345" y="97" fill="#9aa2b5">démonte, remplacement, câblage</text>
    <rect x="330" y="116" width="270" height="46" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="345" y="136" fill="#e8eaf0">Un seul chargé de consignation (BC)</text>
    <text x="345" y="153" fill="#9aa2b5">il sépare, condamne, vérifie</text>
    <rect x="330" y="172" width="270" height="46" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="345" y="192" fill="#22c55e">Résultat : installation hors tension</text>
    <text x="345" y="209" fill="#9aa2b5">et réputée non réalimentable</text>
    <rect x="330" y="228" width="270" height="46" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="345" y="248" fill="#f59e0b">⚠ Simple coupure ≠ consignation</text>
    <text x="345" y="265" fill="#9aa2b5">quelqu'un peut réalimenter à tout moment</text>
  </g>
</svg>`
  },

  "cs-etapes": {
    caption: "Les 5 étapes de la consignation, dans l'ordre — aucune ne peut être sautée",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="70" y="35" width="500" height="44" rx="8" fill="#181c26" stroke="#38bdf8"/>
    <text x="90" y="62" font-weight="bold" fill="#38bdf8">1</text>
    <text x="115" y="62" fill="#e8eaf0">SÉPARATION — ouvrir tous les organes de coupure (disjoncteurs, sectionneurs)</text>
    <rect x="70" y="89" width="500" height="44" rx="8" fill="#181c26" stroke="#38bdf8"/>
    <text x="90" y="116" font-weight="bold" fill="#38bdf8">2</text>
    <text x="115" y="116" fill="#e8eaf0">CONDAMNATION — cadenas + béquille, une clé par intervenant</text>
    <rect x="70" y="143" width="500" height="44" rx="8" fill="#181c26" stroke="#38bdf8"/>
    <text x="90" y="170" font-weight="bold" fill="#38bdf8">3</text>
    <text x="115" y="170" fill="#e8eaf0">IDENTIFICATION — vérifier qu'on a bien consigné LE bon circuit</text>
    <rect x="70" y="197" width="500" height="44" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="90" y="224" font-weight="bold" fill="#f59e0b">4</text>
    <text x="115" y="224" fill="#e8eaf0">VAT — vérifier l'absence de tension sur chaque conducteur actif</text>
    <rect x="70" y="251" width="500" height="44" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="90" y="278" font-weight="bold" fill="#22c55e">5</text>
    <text x="115" y="278" fill="#e8eaf0">MISE À LA TERRE ET EN COURT-CIRCUIT (MALT) quand elle est requise</text>
  </g>
</svg>`
  },

  "cs-vat": {
    caption: "La VAT : vérifier l'absence de tension sur chaque conducteur, avant ET après le test",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="80" y="70" width="160" height="160" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="160" y="100" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">JEU DE BARRES</text>
  <line x1="110" y1="130" x2="210" y2="130" stroke="#9aa2b5" stroke-width="4"/>
  <line x1="110" y1="155" x2="210" y2="155" stroke="#9aa2b5" stroke-width="4"/>
  <line x1="110" y1="180" x2="210" y2="180" stroke="#9aa2b5" stroke-width="4"/>
  <text x="160" y="215" text-anchor="middle" font-size="11" fill="#9aa2b5">L1 L2 L3 + N</text>
  <rect x="330" y="70" width="120" height="50" rx="8" fill="#181c26" stroke="#22c55e" stroke-width="2"/>
  <text x="390" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#22c55e">VAT 0 V</text>
  <text x="390" y="110" text-anchor="middle" font-size="10" fill="#9aa2b5">vérificateur</text>
  <line x1="240" y1="150" x2="330" y2="100" stroke="#22c55e" stroke-width="2"/>
  <line x1="240" y1="165" x2="330" y2="105" stroke="#22c55e" stroke-width="2"/>
  <g font-size="12">
    <rect x="490" y="70" width="120" height="44" rx="6" fill="#181c26" stroke="#2a3040"/>
    <text x="550" y="92" text-anchor="middle" fill="#e8eaf0">1. Tester la VAT</text>
    <text x="550" y="106" text-anchor="middle" font-size="10" fill="#9aa2b5">sur source connue</text>
    <rect x="490" y="124" width="120" height="44" rx="6" fill="#181c26" stroke="#2a3040"/>
    <text x="550" y="146" text-anchor="middle" fill="#e8eaf0">2. Mesurer</text>
    <text x="550" y="160" text-anchor="middle" font-size="10" fill="#9aa2b5">chaque conducteur</text>
    <rect x="490" y="178" width="120" height="44" rx="6" fill="#181c26" stroke="#2a3040"/>
    <text x="550" y="200" text-anchor="middle" fill="#e8eaf0">3. Retester</text>
    <text x="550" y="214" text-anchor="middle" font-size="10" fill="#9aa2b5">la VAT encore</text>
  </g>
  <rect x="80" y="255" width="530" height="36" rx="6" fill="#181c26" stroke="#f59e0b"/>
  <text x="345" y="278" text-anchor="middle" font-size="12" fill="#f59e0b">Une VAT qui ne fonctionne pas = une consignation invalide : testez-la avant et après</text>
</svg>`
  },

  "cs-decon": {
    caption: "La déconsignation : les étapes reprennent dans l'ordre inverse, après accord de tous",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="70" y="45" width="500" height="48" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="90" y="74" font-weight="bold" fill="#38bdf8">1</text>
    <text x="115" y="74" fill="#e8eaf0">Vérifier que le chantier est terminé et propre (outillage, personnes, caches)</text>
    <rect x="70" y="103" width="500" height="48" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="90" y="132" font-weight="bold" fill="#38bdf8">2</text>
    <text x="115" y="132" fill="#e8eaf0">Retirer mise à la terre, puis condamnations (chaque clé rendue)</text>
    <rect x="70" y="161" width="500" height="48" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="90" y="190" font-weight="bold" fill="#38bdf8">3</text>
    <text x="115" y="190" fill="#e8eaf0">Refermer les enveloppes, informer les intervenants de la réalimentation</text>
    <rect x="70" y="219" width="500" height="48" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="90" y="248" font-weight="bold" fill="#ef4444">4</text>
    <text x="115" y="248" fill="#e8eaf0">Manœuvrer les organes de coupure : l'installation est redevenue sous tension</text>
  </g>
</svg>`
  },

  "ep-epi": {
    caption: "Les EPI de l'électricien : gants isolants, écran facial, tablier, tapis, casque",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="50" y="50" width="130" height="100" rx="10" fill="#1f2432" stroke="#22c55e"/>
    <text x="115" y="85" font-size="26">🧤</text>
    <text x="115" y="115" fill="#e8eaf0">Gants isolants</text>
    <text x="115" y="133" font-size="10" fill="#9aa2b5">classe 00 = 500 V</text>
    <rect x="200" y="50" width="130" height="100" rx="10" fill="#1f2432" stroke="#22c55e"/>
    <text x="265" y="85" font-size="26">😎</text>
    <text x="265" y="115" fill="#e8eaf0">Écran facial</text>
    <text x="265" y="133" font-size="10" fill="#9aa2b5">anti-arc</text>
    <rect x="350" y="50" width="130" height="100" rx="10" fill="#1f2432" stroke="#22c55e"/>
    <text x="415" y="85" font-size="26">🦺</text>
    <text x="415" y="115" fill="#e8eaf0">Tablier isolant</text>
    <text x="415" y="133" font-size="10" fill="#9aa2b5">travaux sous tension</text>
    <rect x="500" y="50" width="110" height="100" rx="10" fill="#1f2432" stroke="#22c55e"/>
    <text x="555" y="85" font-size="26">🥾</text>
    <text x="555" y="115" fill="#e8eaf0" font-size="11.3">Tapis isolant</text>
    <text x="555" y="133" font-size="10" fill="#9aa2b5">devant le</text>
  <text x="555" y="147" font-size="10" fill="#9aa2b5">tableau</text>
  </g>
  <rect x="50" y="180" width="560" height="110" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#e8eaf0">
    <text x="70" y="210">• Vérifier les gants : gonflage avant chaque utilisation, pas de piqure ni craquelure</text>
    <text x="70" y="234">• Contrôle périodique réglementaire daté par un organisme</text>
    <text x="70" y="258">• Les EPI protègent, mais ne remplacent jamais la consignation</text>
    <text x="70" y="280" fill="#9aa2b5">EPI = Équipement de Protection Individuelle (gants, écran, tablier, tapis…)</text>
  </g>
</svg>`
  },

  "ep-outillage": {
    caption: "VAT et outillage isolé : des outils de mesure adaptés et vérifiés",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="60" y="50" width="150" height="110" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="135" y="88" font-size="26">🔌</text>
    <text x="135" y="120" fill="#e8eaf0">VAT</text>
    <text x="135" y="140" font-size="10" fill="#9aa2b5">catégorie CAT III 1000 V</text>
    <rect x="250" y="50" width="150" height="110" rx="10" fill="#1f2432" stroke="#22c55e"/>
    <text x="325" y="88" font-size="26">🪛</text>
    <text x="325" y="120" fill="#e8eaf0">Outillage isolé</text>
    <text x="325" y="140" font-size="10" fill="#9aa2b5">isolation 1000 V marquée</text>
    <rect x="440" y="50" width="150" height="110" rx="10" fill="#1f2432" stroke="#22c55e"/>
    <text x="515" y="88" font-size="26">📏</text>
    <text x="515" y="120" fill="#e8eaf0">Multimètre / pince</text>
    <text x="515" y="140" font-size="10" fill="#9aa2b5">calibre</text>
  <text x="515" y="154" font-size="10" fill="#9aa2b5">adapté, fusible</text>
  </g>
  <rect x="60" y="190" width="530" height="100" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#e8eaf0">
    <text x="80" y="220">• Jamais d'outillage métallique nu près des parties actives</text>
    <text x="80" y="244">• Câbles de mesure intacts, pointes protégées, catégorie conforme</text>
    <text x="80" y="270" fill="#f59e0b">⚠ Un multimètre mal calibré peut exploser entre</text>
  <text x="80" y="286" fill="#f59e0b">les mains : catégorie et fusible à vérifier</text>
  </g>
</svg>`
  },

  "ep-distances": {
    caption: "Distances de sécurité : elles augmentent avec la tension, la règle est de ne jamais les franchir",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="60" y1="230" x2="600" y2="230" stroke="#2a3040" stroke-width="3"/>
  <line x1="200" y1="230" x2="200" y2="90" stroke="#ef4444" stroke-width="4"/>
  <text x="200" y="75" text-anchor="middle" font-size="11" fill="#ef4444">CONDUCTEUR SOUS TENSION</text>
  <line x1="240" y1="230" x2="240" y2="205" stroke="#f59e0b" stroke-width="2"/>
  <text x="250" y="197" font-size="11" fill="#f59e0b">≈ 0,3 m : BT</text>
  <text x="250" y="214" font-size="11" fill="#9aa2b5">jusqu'à 1 kV</text>
  <line x1="330" y1="230" x2="330" y2="180" stroke="#f59e0b" stroke-width="2"/>
  <text x="340" y="180" font-size="11" fill="#f59e0b">≈ 0,5 m : HTA</text>
  <line x1="430" y1="230" x2="430" y2="150" stroke="#f59e0b" stroke-width="2"/>
  <text x="440" y="150" font-size="11" fill="#f59e0b">≈ 1 m et + : HT</text>
  <circle cx="120" cy="215" r="12" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <text x="120" y="255" text-anchor="middle" font-size="11" fill="#9aa2b5">personne</text>
  <rect x="60" y="275" width="540" height="30" rx="6" fill="#181c26" stroke="#f59e0b"/>
  <text x="330" y="295" text-anchor="middle" font-size="12" fill="#f59e0b">Tuyaux métalliques, échafaudages, règles alu : objets conducteurs = mêmes distances</text>
</svg>`
  },

  "ep-urgence": {
    caption: "Accident électrique : couper, alerter, secourir — et surtout ne pas devenir la 2ᵉ victime",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="60" y="50" width="160" height="90" rx="10" fill="#181c26" stroke="#ef4444" stroke-width="2"/>
    <text x="140" y="80" text-anchor="middle" font-weight="bold" fill="#ef4444">1. COUPER</text>
    <text x="140" y="102" text-anchor="middle" font-size="11" fill="#e8eaf0">disjoncteur, interrupteur</text>
    <text x="140" y="120" text-anchor="middle" font-size="11" fill="#9aa2b5">jamais toucher la victime collée</text>
    <rect x="240" y="50" width="160" height="90" rx="10" fill="#181c26" stroke="#f59e0b" stroke-width="2"/>
    <text x="320" y="80" text-anchor="middle" font-weight="bold" fill="#f59e0b">2. ALERTER</text>
    <text x="320" y="102" text-anchor="middle" font-size="11" fill="#e8eaf0">15 / 18 / 112</text>
    <text x="320" y="120" text-anchor="middle" font-size="11" fill="#9aa2b5">préciser accident électrique</text>
    <rect x="420" y="50" width="160" height="90" rx="10" fill="#181c26" stroke="#22c55e" stroke-width="2"/>
    <text x="500" y="80" text-anchor="middle" font-weight="bold" fill="#22c55e">3. SECOURIR</text>
    <text x="500" y="102" text-anchor="middle" font-size="11" fill="#e8eaf0">PSC1 / SST : bilan, PLS, RCP</text>
    <text x="500" y="120" text-anchor="middle" font-size="11" fill="#9aa2b5">DAE si disponible</text>
  </g>
  <rect x="60" y="170" width="520" height="120" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <g font-size="12" fill="#e8eaf0">
    <text x="80" y="200">• Une personne en contact avec un conducteur reste conductrice : ne pas la toucher</text>
    <text x="80" y="224">• Dégagez-la avec un objet isolant (manche bois, câble sec, gants isolants)</text>
    <text x="80" y="248" font-size="11.6">• Toute victime d'électrisation doit être examinée par un médecin, même si elle va bien</text>
    <text x="80" y="272" fill="#9aa2b5">Le refus de soins médicaux après un choc</text>
  <text x="80" y="288" fill="#9aa2b5">électrique est un risque grave (troubles retardés)</text>
  </g>
</svg>`
  }
});
