/* =====================================================================
   FormaHab — Glossaire (sous-fiches au clic) et hotspots des schémas
   ===================================================================== */
Object.assign(DIAGRAMS, {
  "eg-titre": {
    caption: "Le titre d'habilitation",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Le titre d'habilitation</text>
  <rect x="120" y="70" width="400" height="180" rx="12" fill="#1f2432" stroke="#2a3040"/>
  <text x="320" y="105" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">SYMBOLE : B0V / BS / BC...</text>
  <text x="320" y="135" text-anchor="middle" fill="#e8eaf0" font-size="12">attribue par l'employeur, non transferable</text>
  <text x="320" y="160" text-anchor="middle" fill="#9aa2b5" font-size="11">apres formation + evaluation + autorisation ecrite</text>
  <text x="320" y="195" text-anchor="middle" fill="#9aa2b5" font-size="11">recyclage recommande tous les 3 ans (NF C 18-510)</text>
  <text x="320" y="230" text-anchor="middle" fill="#9aa2b5" font-size="11">peut etre retire par l'employeur a tout moment</text>
</svg>`,
  },
  "eg-b0": {
    caption: "B0 : symbole et portee",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">B0 : symbole et portee</text>
  <circle cx="320" cy="150" r="80" fill="none" stroke="#f59e0b" stroke-width="4"/>
  <text x="320" y="160" text-anchor="middle" fill="#f59e0b" font-size="30" font-weight="bold">B0</text>
  <text x="320" y="260" text-anchor="middle" fill="#9aa2b5" font-size="11">taches elementaires sur circuits BT : brancher, alimenter, utiliser</text>
  <text x="320" y="282" text-anchor="middle" fill="#9aa2b5" font-size="11">ne couvre JAMAIS les operations sur ou au voisinage immediat de parties actives</text>
</svg>`,
  },
  "eg-consig": {
    caption: "La consignation en 5 etapes",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">La consignation en 5 etapes</text>
  <rect x="30" y="70" width="110" height="60" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="85" y="105" text-anchor="middle" fill="#38bdf8" font-size="10">separation</text>
  <rect x="160" y="70" width="110" height="60" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="215" y="105" text-anchor="middle" fill="#38bdf8" font-size="10">condamnation</text>
  <rect x="290" y="70" width="110" height="60" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="345" y="105" text-anchor="middle" fill="#38bdf8" font-size="10">identification</text>
  <rect x="420" y="70" width="110" height="60" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="475" y="105" text-anchor="middle" fill="#38bdf8" font-size="10">VAT</text>
  <rect x="550" y="70" width="70" height="60" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="585" y="105" text-anchor="middle" fill="#38bdf8" font-size="10">MALT/CC</text>
  <text x="320" y="180" text-anchor="middle" fill="#e8eaf0" font-size="12">realisee par une personne habilitee (B2V, BR, BC)</text>
  <text x="320" y="205" text-anchor="middle" fill="#9aa2b5" font-size="11">le B0 travailleur ne consigne pas : il agit sur un circuit deja consigne</text>
  <text x="320" y="240" text-anchor="middle" fill="#9aa2b5" font-size="11">deconsignation dans l'ordre inverse, apres accord</text>
</svg>`,
  },
  "eg-voisinage": {
    caption: "Le voisinage (NF C 18-510)",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Le voisinage (NF C 18-510)</text>
  <rect x="230" y="90" width="180" height="100" rx="10" fill="#0c2d3d" stroke="#38bdf8"/>
  <text x="320" y="135" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="bold">parties actives nues</text>
  <text x="320" y="155" text-anchor="middle" fill="#9aa2b5" font-size="10">accessibles au toucher</text>
  <rect x="190" y="70" width="260" height="140" rx="14" fill="none" stroke="#f59e0b" stroke-dasharray="8 4"/>
  <text x="320" y="250" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">ZONE DE VOISINAGE : bande de 0,50 m</text>
  <text x="320" y="275" text-anchor="middle" fill="#9aa2b5" font-size="11">franchir cette limite exige une habilitation (B0V, B2V, BR...)</text>
</svg>`,
  },
  "eg-lignes": {
    caption: "Lignes aeriennes : tension et distances",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Lignes aeriennes : tension et distances</text>
  <line x1="60" y1="90" x2="580" y2="90" stroke="#ef4444" stroke-width="3"/>
  <text x="70" y="80" fill="#ef4444" font-size="12">BT : &lt;= 1000 V</text>
  <text x="380" y="80" fill="#ef4444" font-size="12">HTA : 1 a 50 kV</text>
  <line x1="60" y1="180" x2="580" y2="180" stroke="#f59e0b" stroke-width="2" stroke-dasharray="10 5"/>
  <text x="70" y="200" fill="#f59e0b" font-size="11">limite de proximite : distance d'approche minimale</text>
  <text x="320" y="250" text-anchor="middle" fill="#9aa2b5" font-size="11">elle depend de la tension, du type d'intervention (hommes / objets / engins)</text>
  <text x="320" y="275" text-anchor="middle" fill="#9aa2b5" font-size="11">definie par l'exploitant du reseau ou par la reglementation</text>
</svg>`,
  },
  "eg-balisage": {
    caption: "Le balisage",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Le balisage</text>
  <rect x="100" y="120" width="440" height="100" rx="10" fill="#14532d" stroke="#22c55e" stroke-dasharray="8 5"/>
  <text x="320" y="160" text-anchor="middle" fill="#e8eaf0" font-size="12" font-weight="bold">ZONE PROTEGEE</text>
  <text x="320" y="188" text-anchor="middle" fill="#9aa2b5" font-size="11">panneaux,filets, bandes : delimitation physique de la zone de travaux</text>
  <text x="320" y="260" text-anchor="middle" fill="#9aa2b5" font-size="11">objectif : empecher toute personne non autorisee de pénétrer la zone dangereuse</text>
</svg>`,
  },
  "eg-atex": {
    caption: "ATEX : reglementation",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">ATEX : reglementation</text>
  <rect x="60" y="70" width="240" height="150" rx="10" fill="#1f2432" stroke="#38bdf8"/>
  <text x="180" y="100" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="bold">ATEMPLOYEUR</text>
  <text x="180" y="130" text-anchor="middle" fill="#9aa2b5" font-size="11">directives ATEX 1999/92/CE</text>
  <text x="180" y="155" text-anchor="middle" fill="#9aa2b5" font-size="11">proteger les travailleurs</text>
  <text x="180" y="185" text-anchor="middle" fill="#9aa2b5" font-size="11">DRPCE obligatoire</text>
  <rect x="340" y="70" width="240" height="150" rx="10" fill="#1f2432" stroke="#f59e0b"/>
  <text x="460" y="100" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="bold">ATE MATERIEL</text>
  <text x="460" y="130" text-anchor="middle" fill="#9aa2b5" font-size="11">directives 2014/34/UE</text>
  <text x="460" y="155" text-anchor="middle" fill="#9aa2b5" font-size="11">materiel certifie Ex</text>
  <text x="460" y="185" text-anchor="middle" fill="#9aa2b5" font-size="11">marquage CE + Ex</text>
  <text x="320" y="265" text-anchor="middle" fill="#9aa2b5" font-size="11">l'habilitation ATEX du travailleur est delivree par son employeur</text>
</svg>`,
  },
  "eg-ex": {
    caption: "Modes de protection Ex",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Modes de protection Ex</text>
  <rect x="40" y="70" width="130" height="80" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="105" y="105" text-anchor="middle" fill="#e8eaf0" font-size="13" font-weight="bold">Ex d</text>
  <text x="105" y="130" text-anchor="middle" fill="#9aa2b5" font-size="10">enveloppe antidéflagrante</text>
  <rect x="185" y="70" width="130" height="80" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="250" y="105" text-anchor="middle" fill="#e8eaf0" font-size="13" font-weight="bold">Ex e</text>
  <text x="250" y="130" text-anchor="middle" fill="#9aa2b5" font-size="10">securite accrue</text>
  <rect x="330" y="70" width="130" height="80" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="395" y="105" text-anchor="middle" fill="#e8eaf0" font-size="13" font-weight="bold">Ex i</text>
  <text x="395" y="130" text-anchor="middle" fill="#9aa2b5" font-size="10">energie limitee</text>
  <rect x="475" y="70" width="130" height="80" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="540" y="105" text-anchor="middle" fill="#e8eaf0" font-size="13" font-weight="bold">Ex p</text>
  <text x="540" y="130" text-anchor="middle" fill="#9aa2b5" font-size="10">surpression interne</text>
  <text x="320" y="210" text-anchor="middle" fill="#e8eaf0" font-size="12">ex : II 2 G Ex e IIC T4 Gb</text>
  <text x="320" y="240" text-anchor="middle" fill="#9aa2b5" font-size="11">II = surface, 2 = categorie (zone 1), G = gaz, T4 = classe de temperature</text>
</svg>`,
  },
  "eg-etincelle": {
    caption: "Pourquoi une etincelle explose-t-elle ?",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Pourquoi une etincelle explose-t-elle ?</text>
  <circle cx="180" cy="140" r="55" fill="#ef4444" opacity="0.7"/>
  <text x="180" y="145" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">ENERGIE</text>
  <text x="330" y="145" text-anchor="middle" fill="#f59e0b" font-size="22">+</text>
  <circle cx="430" cy="140" r="55" fill="#38bdf8" opacity="0.5"/>
  <text x="430" y="145" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">MELANGE AIR/GAZ</text>
  <text x="320" y="240" text-anchor="middle" fill="#e8eaf0" font-size="12">l'etincelle depasse l'energie minimale d'inflammation (EMI)</text>
  <text x="320" y="265" text-anchor="middle" fill="#9aa2b5" font-size="11">quelques millijoules suffisent pour un hydrocarbure courant</text>
</svg>`,
  },
  "eg-aipr": {
    caption: "AIPR : autorisation d'intervention",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">AIPR : autorisation d'intervention</text>
  <rect x="120" y="70" width="400" height="150" rx="12" fill="#1f2432" stroke="#22c55e"/>
  <text x="320" y="105" text-anchor="middle" fill="#22c55e" font-size="14" font-weight="bold">AUTORISATION DELIVREE PAR L'EMPLOYEUR</text>
  <text x="320" y="135" text-anchor="middle" fill="#e8eaf0" font-size="12">apres formation AIPR (definition / sensibilisation)</text>
  <text x="320" y="160" text-anchor="middle" fill="#9aa2b5" font-size="11">valable 5 ans, specifique a l'entreprise</text>
  <text x="320" y="190" text-anchor="middle" fill="#9aa2b5" font-size="11">obligatoire pour intervenir a proximite des reseaux</text>
  <text x="320" y="265" text-anchor="middle" fill="#9aa2b5" font-size="11">cadree par l'arrete du 22 octobre 2019 (reforme des DT-DICT)</text>
</svg>`,
  },
  "eg-dtdict": {
    caption: "DT vs DICT : quelles differences ?",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">DT vs DICT : quelles differences ?</text>
  <rect x="60" y="70" width="240" height="170" rx="10" fill="#1f2432" stroke="#38bdf8"/>
  <text x="180" y="100" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="bold">DT : Declaration de Travaux</text>
  <text x="75" y="130" fill="#e8eaf0" font-size="11">travaux urgents (securite, salubrite)</text>
  <text x="75" y="155" fill="#9aa2b5" font-size="11">delai &gt;= 5 jours</text>
  <text x="75" y="180" fill="#9aa2b5" font-size="11">sans conception de projet</text>
  <rect x="340" y="70" width="240" height="170" rx="10" fill="#1f2432" stroke="#f59e0b"/>
  <text x="460" y="100" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="bold">DICT : Projet de travaux</text>
  <text x="355" y="130" fill="#e8eaf0" font-size="11">projet Programme avec conception</text>
  <text x="355" y="155" fill="#9aa2b5" font-size="11">delai &gt;= 10 jours</text>
  <text x="355" y="180" fill="#9aa2b5" font-size="11">avec dossier de consultation (DCE)</text>
  <text x="320" y="275" text-anchor="middle" fill="#9aa2b5" font-size="11">les deux via le guichet unique reseau.gouv.fr</text>
</svg>`,
  },
  "eg-reseaux": {
    caption: "Les reseaux concernes par l'AIPR",
    svg: `
<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="320" fill="#141824"/>
  <text x="320" y="30" text-anchor="middle" fill="#e8eaf0" font-size="17" font-weight="bold">Les reseaux concernes par l'AIPR</text>
  <rect x="40" y="70" width="170" height="60" rx="8" fill="#1f2432" stroke="#f59e0b"/>
  <text x="125" y="105" text-anchor="middle" fill="#f59e0b" font-size="11">gaz (GT, GRDF)</text>
  <rect x="235" y="70" width="170" height="60" rx="8" fill="#1f2432" stroke="#22c55e"/>
  <text x="320" y="105" text-anchor="middle" fill="#22c55e" font-size="11">electricite (RTE, Enedis)</text>
  <rect x="430" y="70" width="170" height="60" rx="8" fill="#1f2432" stroke="#38bdf8"/>
  <text x="515" y="105" text-anchor="middle" fill="#38bdf8" font-size="11">telecom / fibre</text>
  <rect x="40" y="150" width="170" height="60" rx="8" fill="#1f2432" stroke="#9aa2b5"/>
  <text x="125" y="185" text-anchor="middle" fill="#9aa2b5" font-size="11">eau potable / assainissement</text>
  <rect x="235" y="150" width="170" height="60" rx="8" fill="#1f2432" stroke="#9aa2b5"/>
  <text x="320" y="185" text-anchor="middle" fill="#9aa2b5" font-size="11">hydrocarbures (petrole)</text>
  <rect x="430" y="150" width="170" height="60" rx="8" fill="#1f2432" stroke="#9aa2b5"/>
  <text x="515" y="185" text-anchor="middle" fill="#9aa2b5" font-size="11">canalisations chimiques</text>
  <text x="320" y="265" text-anchor="middle" fill="#9aa2b5" font-size="11">chacun possede ses contraintes propres, rappelees dans la DICT</text>
</svg>`,
  },
});
const GLOSSAIRE = [
  {
    id: "hab-titre", label: "titre d'habilitation", scope: ["b0", "bs", "atex", "aipr"], title: "Titre d'habilitation — le symbole", figure: "eg-titre",
    definition: [
      "Le <b>titre d'habilitation</b> est le symbole (B0, B0V, BS, BR...) attribué par l'<b>employeur</b> après formation et évaluation. Il est <b>personnel et non transférable</b>.",
      "L'employeur peut le <b>retirer à tout moment</b>. Un <b>recyclage</b> recommandé tous les 3 ans maintient les connaissances à jour (NF C 18-510)."
    ]
  },
  {
    id: "hab-employeur", label: "employeur", scope: ["b0", "bs", "atex", "aipr"], title: "Employeur — celui qui habilite", figure: "eg-titre",
    definition: [
      "L'<b>employeur</b> est le seul à pouvoir délivrer une <b>habilitation</b> ou une <b>autorisation</b> (B0, BS, ATEX, AIPR). La formation prépare, l'employeur habilite.",
      "Il évalue l'aptitude, remet une <b>autorisation écrite</b>, en fixe la durée et peut la suspendre. Une carte de formation ne vaut jamais habilitation."
    ]
  },
  {
    id: "hab-recyclage", label: "recyclage", scope: ["b0", "bs", "atex", "aipr"], title: "Recyclage — maintenir l'habilitation", figure: "eg-titre",
    definition: [
      "Le <b>recyclage</b> est une remise à niveau périodique. Pour les habilitations électriques (NF C 18-510), il est <b>recommandé tous les 3 ans</b>.",
      "L'employeur vérifie aussi le maintien des compétences sur le terrain. Sans recyclage, l'habilitation peut être réévaluée ou retirée."
    ]
  },
  {
    id: "hab-b0", label: "B0", scope: ["b0"], title: "B0 — exécutant électricien, symbole", figure: "eg-b0",
    definition: [
      "<b>B0</b> est le symbole de l'habilitation d'<b>exécutant non électricien</b> travaillant sur des circuits basse tension (BT).",
      "Il couvre les <b>tâches élémentaires</b> : brancher, alimenter, utiliser du matériel. Il ne couvre ni les opérations sur des parties actives, ni la <b>consignation</b>, ni le <b>voisinage</b> (il faut alors B0V ou plus)."
    ]
  },
  {
    id: "hab-nonelec", label: "non électricien", scope: ["b0"], title: "Exécutant non électricien", figure: "eg-b0",
    definition: [
      "Un <b>exécutant non électricien</b> est un travailleur dont le métier n'est pas l'électricité (machiniste, régisseur, technicien lumière ou son...).",
      "Il intervient sur des installations électriques <b>sans opérer sur des parties actives</b> : son habilitation (B0/B0V) encadre strictement ce qu'il a le droit de faire."
    ]
  },
  {
    id: "hab-tache", label: "tâche élémentaire", scope: ["b0"], title: "Tâche élémentaire — le périmètre du B0", figure: "eg-b0",
    definition: [
      "Une <b>tâche élémentaire</b> est une action simple, réversible et encadrée : <b>brancher ou débrancher une fiche</b>, alimenter un équipement, utiliser du matériel électrique en bon état.",
      "Dès qu'il faut ouvrir un coffret, démonter un appareillage ou consigner, la tâche n'est plus élémentaire : elle exige une habilitation supérieure."
    ]
  },
  {
    id: "hab-consig", label: "consignation", scope: ["b0", "bs"], title: "Consignation — les 5 étapes", figure: "eg-consig",
    definition: [
      "La <b>consignation</b> rend un circuit hors tension et interdit sa remise en service : séparation, condamnation, identification, <b>VAT</b>, mise à la terre / court-circuit.",
      "Elle est réalisée par une personne habilitée (<b>B2V, BR, BC</b>). Le B0 travailleur ne consigne pas : il intervient sur un circuit déjà consigné."
    ]
  },
  {
    id: "hab-vat", label: "VAT", scope: ["b0"], title: "VAT — Vérification d'Absence de Tension", figure: "eg-consig",
    definition: [
      "La <b>VAT</b> (Vérification d'Absence de Tension) prouve qu'un circuit est bien hors tension. Elle se fait avec un <b>VAT contrôlé avant et après</b> usage (VAT autocontrôlée).",
      "Elle fait partie des 5 étapes de la <b>consignation</b> et doit être réalisée sur chaque partie séparée."
    ]
  },
  {
    id: "hab-b0v", label: "B0V", scope: ["b0"], title: "B0V — B0 + travail au voisinage", figure: "eg-voisinage",
    definition: [
      "<b>B0V</b> étend le <b>B0</b> au <b>travail au voisinage</b> : intervenir <b>hors de la ZVR</b> ou la franchir avec des mesures adaptées (protection, VAT, distances).",
      "Le symbole « V » signifie voisinage : les parties actives restent nues et accessibles, mais des règles strictes évitent tout contact."
    ]
  },
  {
    id: "hab-voisinage", label: "voisinage", scope: ["b0", "bs"], title: "Voisinage — bande de 0,50 m", figure: "eg-voisinage",
    definition: [
      "Le <b>voisinage</b> désigne les travaux effectués <b>proches de parties actives nues</b> sans les mettre hors tension : on travaille « au voisinage ».",
      "La zone de voisinage est une <b>bande de 0,50 m</b> autour des parties actives. La franchir exige une habilitation avec symbole V et des mesures de prévention."
    ]
  },
  {
    id: "hab-zvr", label: "ZVR", scope: ["b0"], title: "ZVR — Zone de Voisinage Restreinte", figure: "eg-voisinage",
    definition: [
      "La <b>ZVR</b> (Zone de Voisinage Restreinte) est l'espace à moins de <b>0,50 m</b> des parties actives non protégées.",
      "Y pénétrer exige une habilitation avec symbole V, des consignes claires, et si besoin une protection isolante ou une <b>VAT</b>."
    ]
  },
  {
    id: "hab-bs", label: "BS", scope: ["bs"], title: "BS — proximité des lignes aériennes", figure: "eg-lignes",
    definition: [
      "<b>BS</b> est l'habilitation du <b>chargé d'interventions générales à proximité des lignes</b> aériennes (BT et HTA).",
      "Elle concerne les travaux exécutés à proximité des <b>lignes aériennes</b> : respect de la <b>limite de proximité</b>, balisage, écrans, filets, guidage, signaleur. En scène, elle concerne le levage de structures près d'une ligne."
    ]
  },
  {
    id: "hab-lignes", label: "lignes aériennes", scope: ["bs"], title: "Lignes aériennes — BT et HTA", figure: "eg-lignes",
    definition: [
      "Les <b>lignes aériennes</b> transportent l'électricité en extérieur : basse tension (BT ≤ 1000 V) ou HTA (1 à 50 kV), nues ou isolées.",
      "Leur danger : la <b>tension élevée</b> et le risque d'<b>amorçage à distance</b>. Toute approche est régie par la <b>limite de proximité</b>."
    ]
  },
  {
    id: "hab-limite", label: "limite de proximité", scope: ["bs"], title: "Limite de proximité — la distance à ne pas franchir", figure: "eg-lignes",
    definition: [
      "La <b>limite de proximité</b> est la distance minimale d'approche d'une ligne aérienne, au-delà de laquelle des mesures préventives sont obligatoires.",
      "Elle dépend de la <b>tension</b> de la ligne et du type d'approche (personnes, objets, engins). Sans accord de l'exploitant, on ne la franchit pas."
    ]
  },
  {
    id: "hab-distance", label: "distance de sécurité", scope: ["b0", "bs"], title: "Distance de sécurité", figure: "eg-lignes",
    definition: [
      "La <b>distance de sécurité</b> est la distance minimale à respecter par rapport à une partie active ou une ligne aérienne.",
      "Pour les <b>lignes aériennes</b>, elle se confond avec la limite de proximité ; en <b>voisinage</b> électrique, la ZVR fixe 0,50 m. Elle protège du contact direct et de l'amorçage."
    ]
  },
  {
    id: "hab-erp", label: "écran rigide protecteur", scope: ["bs"], title: "Écran rigide protecteur (ERP)", figure: "eg-balisage",
    definition: [
      "L'<b>écran rigide protecteur</b> est une protection isolante posée près d'une ligne aérienne pour empêcher tout contact accidentel.",
      "Il est posé et retiré par des personnes habilitées de l'<b>exploitant</b> (B2V/BR). Avec les filets et cônes, il permet de travailler plus près de la ligne, en toute sécurité."
    ]
  },
  {
    id: "hab-balisage", label: "balisage", scope: ["bs", "aipr"], title: "Balisage — délimiter la zone", figure: "eg-balisage",
    definition: [
      "Le <b>balisage</b> délimite physiquement une zone dangereuse ou de travaux : panneaux, filets, bandes, plan de balisage affiché.",
      "Il interdit l'accès aux personnes non autorisées et matérialise la <b>limite de proximité</b> ou la zone d'intervention réseau."
    ]
  },
  {
    id: "hab-guidage", label: "guidage", scope: ["bs"], title: "Guidage — travailler sous surveillance", figure: "eg-balisage",
    definition: [
      "Le <b>guidage</b> consiste à faire intervenir une personne <b>guidée par une autre</b> placée au sol, qui veille en permanence au respect des distances.",
      "Le guide alerte dès que la charge ou l'engin approche de la <b>limite de proximité</b>. C'est une mesure préventive clé près des lignes aériennes."
    ]
  },
  {
    id: "hab-atex", label: "ATEX", scope: ["atex"], title: "ATEX — Atmosphères Explosives", figure: "eg-atex",
    definition: [
      "<b>ATEX</b> = ATmosphères EXplosives. Le terme recouvre la réglementation (directives 1999/92/CE pour les travailleurs, 2014/34/UE pour le matériel) et les <b>zones</b> à risque d'explosion.",
      "En zone ATEX, seul du <b>matériel certifié Ex</b> adapté à la zone est autorisé, et le travailleur suit les consignes du <b>DRPCE</b> de l'établissement."
    ]
  },
  {
    id: "hab-aex", label: "atmosphère explosive", scope: ["atex"], title: "Atmosphère explosive — mélange air / inflammable", figure: "eg-etincelle",
    definition: [
      "Une <b>atmosphère explosive</b> est un mélange d'air avec des gaz, vapeurs, brouillards ou <b>poussières</b> combustibles, susceptible de s'enflammer.",
      "Elle devient dangereuse dès qu'une <b>source d'inflammation</b> (étincelle, surface chaude, décharge statique) apporte l'énergie minimale nécessaire."
    ]
  },
  {
    id: "hab-ex", label: "marquage Ex", scope: ["atex"], title: "Marquage Ex — lire une plaque ATEX", figure: "eg-ex",
    definition: [
      "Le <b>marquage Ex</b> identifie le matériel certifié pour les atmosphères explosives : cercle <b>CE</b> + hexagone <b>Ex</b>, puis un code : ex. <b>II 2 G Ex e IIC T4 Gb</b>.",
      "Lecture : II = surface, 2 = <b>catégorie</b> (zone 1), G = gaz, Ex e = mode de protection (sécurité accrue), T4 = classe de température (135 °C)."
    ]
  },
  {
    id: "hab-categorie", label: "catégorie", scope: ["atex", "aipr"], title: "Catégorie — matériel ATEX et intervenants AIPR", figure: "eg-ex",
    definition: [
      "En <b>ATEX</b>, la <b>catégorie</b> du matériel indique la zone d'usage : catégorie 1 (zone 0), 2 (zone 1), 3 (zone 2) — et D pour les poussières (zones 20/21/22).",
      "En <b>AIPR</b>, la <b>catégorie</b> (A, B ou C) définit le rôle de l'intervenant : concepteur/encadrement, exécutant, ou autre intervenant."
    ]
  },
  {
    id: "hab-etincelle", label: "étincelle", scope: ["atex"], title: "Étincelle — l'énergie qui déclenche tout", figure: "eg-etincelle",
    definition: [
      "Une <b>étincelle</b> peut libérer assez d'énergie pour enflammer une <b>atmosphère explosive</b> : quelques millijoules suffisent pour un gaz courant.",
      "D'où l'<b>outillage anti-étincelles</b> (bronze), la <b>mise à la terre</b> antistatique et l'interdiction du téléphone non ATEX en zone."
    ]
  },
  {
    id: "hab-aipr", label: "AIPR", scope: ["aipr"], title: "AIPR — Autorisation d'Intervention à Proximité des Réseaux", figure: "eg-aipr",
    definition: [
      "L'<b>AIPR</b> (Autorisation d'Intervention à Proximité des Réseaux) est délivrée par l'<b>employeur</b> après formation, pour intervenir près des <b>réseaux</b> enterrés ou aériens.",
      "Elle est valable <b>5 ans</b>, en 3 <b>catégories</b> : A (concepteur/encadrement), B (exécutant), C (autres intervenants). Elle encadre la pratique des <b>DT-DICT</b>."
    ]
  },
  {
    id: "hab-dtdict", label: "DT-DICT", scope: ["aipr"], title: "DT-DICT — la déclaration obligatoire", figure: "eg-dtdict",
    definition: [
      "Avant des travaux près de réseaux, on déclare le projet via le <b>guichet unique</b> : <b>DT</b> (Declaration de Travaux, délai ≥ 5 jours, travaux urgents) ou <b>DICT</b> (Déclaration d'Intention de Commencement de Travaux, délai ≥ 10 jours, projet de travaux).",
      "Les exploitants répondent avec les positions exactes de leurs réseaux et leurs contraintes. Le document doit être <b>consultable au chantier</b>."
    ]
  },
  {
    id: "hab-reseaux", label: "réseaux", scope: ["aipr"], title: "Réseaux — enterrés et aériens", figure: "eg-reseaux",
    definition: [
      "Les <b>réseaux</b> concernés par l'AIPR : gaz, <b>électricité</b>, télécom/fibre, eau potable, assainissement, hydrocarbures, canalisations chimiques.",
      "Chacun a ses contraintes propres, rappelées dans la <b>DICT</b>. Les endommager expose à l'électrisation, l'explosion, la coupure de service et la responsabilité de l'entreprise."
    ]
  },
  {
    id: "hab-detection", label: "détection", scope: ["aipr"], title: "Détection des réseaux avant fouille", figure: "eg-reseaux",
    definition: [
      "La <b>détection</b> localise précisément les réseaux avant de creuser : plans de la <b>DICT</b>, géoradar, sondages de contrôle.",
      "Elle précède les <b>dégagements mécaniques</b> (aucun dégagement à moins de 0,50 m d'un réseau, exécuté à la pelle, barre à mine ou aspirateur)."
    ]
  },
];
const HOTSPOTS = {
  "b0-def": [
    { label: "AUTORISE", term: "hab-tache" },
    { label: "brancher / debrancher", term: "hab-tache" },
    { label: "utiliser du materiel", term: "hab-tache" },
    { label: "INTERDIT", term: "hab-b0" },
    { label: "consigner un circuit", term: "hab-consig" },
    { label: "habilitation", term: "hab-titre" },
    { label: "delivree par employeur", term: "hab-employeur" },
    { label: "B0 = taches elementaires", term: "hab-b0" }
  ],
  "b0-regles": [
    { label: "Regles d'or du B0", term: "hab-b0" },
    { label: "AVANT TOUTE TACHE", term: "hab-tache" },
    { label: "signaler tout defaut au charge", term: "hab-employeur" },
    { label: "EN CAS DE DOUTE", term: "hab-nonelec" },
    { label: "ne pas intervenir", term: "hab-nonelec" }
  ],
  "b0-prises": [
    { label: "Interdits pour le B0 : armoires et tableaux", term: "hab-b0" },
    { label: "TABLEAU INTERDIT", term: "hab-b0" },
    { label: "disjoncteurs, porte-fusibles, differential : réservés au B2V / BR", term: "hab-consig" },
    { label: "PRISES AUTORISEES", term: "hab-tache" },
    { label: "brancher / debrancher une fiche sous tension si materiel en bon etat", term: "hab-tache" }
  ],
  "b0-voisinage": [
    { label: "B0V : travail au voisinage", term: "hab-b0v" },
    { label: "PIECE NUE", term: "hab-voisinage" },
    { label: "parties actives accessibles", term: "hab-voisinage" },
    { label: "zone de voisinage", term: "hab-zvr" },
    { label: "0,50 m autour des parties actives", term: "hab-zvr" },
    { label: "ou avec protection / VAT", term: "hab-vat" },
    { label: "si on doit franchir la limite", term: "hab-limite" },
    { label: "habilitation denotifie, delivree par l'employeur apres formation NF C 18-510", term: "hab-titre" }
  ],
  "bs-distances": [
    { label: "BS : lignes aeriennes et distance de securite", term: "hab-bs" },
    { label: "ligne aerienne (HTA / BT)", term: "hab-lignes" },
    { label: "limite de proximite", term: "hab-limite" },
    { label: "distance minimale", term: "hab-distance" },
    { label: "sans mesures preventives : ecran, filet, guidage, signaleur", term: "hab-erp" }
  ],
  "bs-materiel": [
    { label: "ECRAN RIGIDE", term: "hab-erp" },
    { label: "posee par le B2V/BR", term: "hab-erp" },
    { label: "FILET / CONE", term: "hab-erp" },
    { label: "GUIDAGE", term: "hab-guidage" },
    { label: "intervenant guide", term: "hab-guidage" },
    { label: "SIGNALEUR + BALISAGE", term: "hab-balisage" }
  ],
  "bs-limites": [
    { label: "Delimitation de la zone de travaux", term: "hab-balisage" },
    { label: "ligne aerienne", term: "hab-lignes" },
    { label: "limite de proximite", term: "hab-limite" },
    { label: "ZONE DE TRAVAUX BALISEE", term: "hab-balisage" },
    { label: "acces aux seuls intervenants autorises", term: "hab-bs" },
    { label: "balisage materiel, panneaux, plan de balisage affiche au chantier", term: "hab-balisage" }
  ],
  "bs-urgence": [
    { label: "Accident : contact d'un engin avec une ligne", term: "hab-lignes" },
    { label: "CONDUCTEUR SUR LE SIEGE", term: "hab-distance" },
    { label: "sauter loin, pieds joints, sans toucher le sol et l'engin", term: "hab-distance" },
    { label: "tension de pas : s'eloigner par petits pas joints (shuffling) ou en sautant", term: "hab-distance" },
    { label: "alerter immediatement : 18 / 112, ne pas reprendre les travaux", term: "hab-bs" }
  ],
  "atex-zones": [
    { label: "Zonage ATEX : gaz et poussieres", term: "hab-atex" },
    { label: "atmosphere explosive permanente", term: "hab-aex" },
    { label: "Poussieres : zones 20 / 21 / 22 (meme logique)", term: "hab-atex" },
    { label: "materiel autorise : categorie 1 (zone 0) / 2 (zone 1) / 3 (zone 2)", term: "hab-categorie" }
  ],
  "atex-egal": [
    { label: "Marquage du materiel ATEX", term: "hab-ex" },
    { label: "II 2 G Ex ib IIB T4 Gb", term: "hab-ex" },
    { label: "CLASSES T1 - T6", term: "hab-ex" },
    { label: "classe sous la temperature d'auto-inflammation du gaz present", term: "hab-aex" }
  ],
  "atex-risques": [
    { label: "Le triangle du feu et les sources d'inflammation", term: "hab-aex" },
    { label: "COMBUSTIBLE", term: "hab-aex" },
    { label: "atmosphere explosive = melange air + gaz / vapeurs / poussieres", term: "hab-aex" },
    { label: "SOURCES D'INFLAMMATION", term: "hab-etincelle" },
    { label: "- etincelle (circuit, frottement)", term: "hab-etincelle" },
    { label: "en zone : materiel certifie Ex obligatoire", term: "hab-ex" }
  ],
  "atex-comportement": [
    { label: "Comportement en zone ATEX", term: "hab-atex" },
    { label: "- consulter le DRPCE avant travaux", term: "hab-atex" },
    { label: "- materiel certifie Ex adapte a la zone", term: "hab-ex" },
    { label: "- outillage anti-etincelles (bronze)", term: "hab-etincelle" },
    { label: "- telephone non ATEX en zone 0/1", term: "hab-etincelle" }
  ],
  "aipr-cats": [
    { label: "AIPR : les 3 categories", term: "hab-aipr" },
    { label: "Concepteur", term: "hab-categorie" },
    { label: "etablit le DICT / DCE,", term: "hab-dtdict" },
    { label: "Executant", term: "hab-categorie" },
    { label: "a proximite des reseaux", term: "hab-reseaux" },
    { label: "autorisation delivree par l'employeur apres formation", term: "hab-employeur" }
  ],
  "aipr-travaux": [
    { label: "Avant de creuser : detection et prevention", term: "hab-aipr" },
    { label: "1. DT-DICT", term: "hab-dtdict" },
    { label: "au guichet unique", term: "hab-dtdict" },
    { label: "2. DETECTION", term: "hab-detection" },
    { label: "plans des reseaux", term: "hab-reseaux" },
    { label: "aucun degagement a moins de 0,50 m d'un reseau", term: "hab-detection" },
    { label: "techniques preventives : derogation, protection rigide, mise en hysteria", term: "hab-aipr" }
  ],
  "aipr-dtdict": [
    { label: "DT-DICT : la declaration obligatoire", term: "hab-dtdict" },
    { label: "via le guichet unique", term: "hab-dtdict" },
    { label: "exploitants de reseaux", term: "hab-reseaux" },
    { label: "DT : 10 jours avant travaux - DICT : 5 jours avant travaux", term: "hab-dtdict" },
    { label: "dossier de consultation des entreprises (DCE) pour l'encadrement", term: "hab-categorie" }
  ],
  "aipr-accident": [
    { label: "Reseau endommage : conduite a tenir", term: "hab-aipr" },
    { label: "RESEAU TOUCHE", term: "hab-reseaux" },
    { label: "toute activite, eviter les etincelles", term: "hab-etincelle" },
    { label: "exploitant + responsable chantier", term: "hab-employeur" },
    { label: "baliser, eloigner le public", term: "hab-balisage" }
  ],
};
