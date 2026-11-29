/* =====================================================================
   FormaWorkbench — Schémas de glossaire, glossaire et hotspots
   ===================================================================== */

Object.assign(DIAGRAMS, {
  "eg-porteuse": {
    caption: "La porteuse : l'onde HF qui transporte le son par modulation de fréquence",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">La porteuse HF</text>
    <line x1="60" y1="160" x2="580" y2="160" stroke="#2a3040" stroke-width="1"/>
    <polyline points="60,160 68,120 76,160 84,200 92,160 100,120 108,160 116,200 124,160 132,120 140,160 148,200 156,160 164,120 172,160 180,200 188,160 196,120 204,160 212,200 220,160 228,120 236,160 244,200 252,160 260,120 268,160 276,200 284,160 292,120 300,160 308,200 316,160 324,120 332,160 340,200 348,160 356,120 364,160 372,200 380,160 388,120 396,160 404,200 412,160 420,120 428,160 436,200 444,160 452,120 460,160 468,200 476,160 484,120 492,160 500,200 508,160 516,120 524,160 532,200 540,160 548,120 556,160 564,200 572,160 580,160" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <text x="320" y="250" text-anchor="middle" fill="#38bdf8">porteuse : onde de haute fréquence</text>
    <text x="320" y="278" text-anchor="middle" fill="#9aa2b5">modulation FM : le son pilote la fréquence de cette onde</text>
  </g>
</svg>`
  },

  "eg-bandes": {
    caption: "Les bandes HF du spectacle en France : UHF 470–694 MHz avec licence, plus des bandes secondaires",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Les bandes HF du spectacle (France)</text>
    <rect x="60" y="80" width="520" height="40" rx="6" fill="#0c2d3d" stroke="#38bdf8" stroke-width="2"/>
    <text x="320" y="105" text-anchor="middle" font-weight="bold" fill="#38bdf8">UHF 470 – 694 MHz (avec licence)</text>
    <text x="60" y="142" text-anchor="start" fill="#9aa2b5">470 MHz</text>
    <text x="580" y="142" text-anchor="end" fill="#9aa2b5">694 MHz</text>
    <rect x="60" y="170" width="170" height="44" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="145" y="190" text-anchor="middle" fill="#e8eaf0">823 – 832 MHz</text>
    <text x="145" y="206" text-anchor="middle" font-size="9.5" fill="#9aa2b5">sans licence, faible puissance</text>
    <rect x="260" y="170" width="150" height="44" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="335" y="190" text-anchor="middle" fill="#e8eaf0">863 – 865 MHz</text>
    <text x="335" y="206" text-anchor="middle" font-size="9.5" fill="#9aa2b5">sans licence</text>
    <rect x="440" y="170" width="140" height="44" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="510" y="190" text-anchor="middle" fill="#e8eaf0">2,4 GHz</text>
    <text x="510" y="206" text-anchor="middle" font-size="9.5" fill="#9aa2b5">Wi-Fi partagé</text>
    <text x="320" y="262" text-anchor="middle" fill="#9aa2b5">Les canaux TV occupent l'UHF : d'où la coordination</text>
  </g>
</svg>`
  },

  "eg-chaine-hf": {
    caption: "Chaîne HF : l'émetteur module le son sur la porteuse, le récepteur le démodule vers la console",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Chaîne HF : émission et réception</text>
    <rect x="60" y="130" width="140" height="70" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="130" y="158" text-anchor="middle" fill="#e8eaf0">🎤 Bodypack</text>
    <text x="130" y="178" text-anchor="middle" font-size="10" fill="#9aa2b5">émetteur</text>
    <rect x="440" y="130" width="140" height="70" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="510" y="158" text-anchor="middle" fill="#e8eaf0">📻 Récepteur</text>
    <text x="510" y="178" text-anchor="middle" font-size="10" fill="#9aa2b5">sortie XLR vers console</text>
    <rect x="128" y="80" width="4" height="50" fill="#9aa2b5"/>
    <rect x="508" y="80" width="4" height="50" fill="#9aa2b5"/>
  </g>
  <polyline points="140,70 155,62 170,72 185,63 200,71 215,62 230,72 245,63 260,71 275,62 290,72 305,63 320,71 335,62 350,72 365,63 380,71 395,62 410,72 425,63 440,71 455,62 470,72 485,63 500,70" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
  <g font-size="11">
    <text x="320" y="50" text-anchor="middle" fill="#38bdf8">onde HF</text>
    <text x="320" y="260" text-anchor="middle" fill="#9aa2b5">l'émetteur module le son sur la porteuse ; le récepteur le démodule</text>
  </g>
</svg>`
  },

  "eg-batteries": {
    caption: "WWB suit chaque batterie : charge, temps restant estimé, alerte avant la panne",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Suivi des batteries dans WWB</text>
    <rect x="60" y="90" width="120" height="44" rx="6" fill="#141824" stroke="#2a3040"/>
    <rect x="62" y="92" width="93" height="40" fill="#14532d"/>
    <text x="120" y="162" text-anchor="middle" fill="#22c55e">SB900B #1 — 80 %</text>
    <rect x="260" y="90" width="120" height="44" rx="6" fill="#141824" stroke="#2a3040"/>
    <rect x="262" y="92" width="53" height="40" fill="#451a03"/>
    <text x="320" y="162" text-anchor="middle" fill="#f59e0b">SB900B #2 — 45 %</text>
    <rect x="460" y="90" width="120" height="44" rx="6" fill="#141824" stroke="#2a3040"/>
    <rect x="462" y="92" width="14" height="40" fill="#7f1d1d"/>
    <text x="520" y="162" text-anchor="middle" fill="#ef4444">SB900B #3 — 12 %</text>
    <text x="320" y="220" text-anchor="middle" fill="#9aa2b5">WWB estime le temps restant et alerte avant la panne</text>
    <text x="320" y="242" text-anchor="middle" fill="#9aa2b5">batteries rechargeables suivies en direct via le récepteur</text>
  </g>
</svg>`
  },

  "eg-diversite": {
    caption: "La diversité : deux antennes, le récepteur choisit en permanence le meilleur signal",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Réception diversity (A / B)</text>
    <rect x="148" y="70" width="6" height="90" fill="#9aa2b5"/>
    <text x="151" y="60" text-anchor="middle" fill="#38bdf8">A</text>
    <rect x="236" y="70" width="6" height="90" fill="#9aa2b5"/>
    <text x="239" y="60" text-anchor="middle" fill="#38bdf8">B</text>
    <rect x="130" y="180" width="140" height="60" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="200" y="215" text-anchor="middle" fill="#e8eaf0">📻 Récepteur</text>
  </g>
  <g font-size="11">
    <text x="380" y="100" text-anchor="start" fill="#e8eaf0">deux antennes, le récepteur</text>
    <text x="380" y="120" text-anchor="start" fill="#e8eaf0">choisit en permanence</text>
    <text x="380" y="140" text-anchor="start" fill="#e8eaf0">le meilleur des deux signaux</text>
    <text x="320" y="290" text-anchor="middle" fill="#9aa2b5">diversité = moins de coupures quand l'artiste bouge</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="151" y1="160" x2="175" y2="180"/>
    <line x1="239" y1="160" x2="225" y2="180"/>
  </g>
</svg>`
  },

  "eg-squelch-gain": {
    caption: "Gain RF et squelch : régler la sensibilité du récepteur sans ouvrir la porte au bruit",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Gain RF et squelch</text>
    <rect x="60" y="70" width="520" height="160" rx="8" fill="#141824" stroke="#2a3040"/>
    <text x="75" y="95" text-anchor="start" fill="#22c55e">signal utile</text>
    <text x="75" y="218" text-anchor="start" fill="#9aa2b5">bruit</text>
    <text x="320" y="264" text-anchor="middle" fill="#9aa2b5">seuil squelch : sous ce niveau, le récepteur se coupe (mute)</text>
    <text x="320" y="288" text-anchor="middle" fill="#9aa2b5">gain RF trop haut = surcharge ; trop bas = portée réduite</text>
  </g>
  <polyline points="80,110 120,105 160,112 200,100 240,108 280,104 320,110 360,102 400,109 440,105 480,111 520,104 560,110" fill="none" stroke="#22c55e" stroke-width="2"/>
  <line x1="80" y1="190" x2="560" y2="190" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6 4"/>
  <polyline points="80,205 120,202 160,207 200,203 240,206 280,204 320,207 360,203 400,206 440,204 480,207 520,203 560,206" fill="none" stroke="#9aa2b5" stroke-width="1.5" opacity="0.7"/>
</svg>`
  }
});

const GLOSSAIRE = [
  {
    id: "eg-wwb", label: "Wireless Workbench", scope: ["decouverte", "coordination"],
    title: "Wireless Workbench (WWB)", figure: "ww-presentation",
    body: [
      "<b>Wireless Workbench</b> (WWB) est le logiciel <b>gratuit</b> de Shure pour gérer les systèmes HF : coordination des fréquences, inventaire du parc, monitoring temps réel.",
      "Il dialogue avec les appareils Shure connectés au réseau : récepteurs SLX-D, ULX-D, QLX-D, Axient, émetteurs, systèmes in-ear PSM.",
      "WWB ne remplace pas les réglages en face avant : il les pilote à distance, les documente et les automatise."
    ]
  },
  {
    id: "eg-rf", label: "RF", scope: ["decouverte", "coordination"],
    title: "RF — la radiofréquence", figure: "eg-porteuse",
    body: [
      "<b>RF</b> (radiofréquence) désigne les ondes utilisées pour transporter le son sans fil : une <b>porteuse</b> haute fréquence modulée par le signal audio.",
      "Le son voyage sur une fréquence précise (par ex. 542,300 MHz). Deux émetteurs ne doivent jamais partager la même fréquence, ni des fréquences qui se perturbent.",
      "La qualité d'une liaison HF se juge sur le <b>niveau RF reçu</b> et l'absence de parasites : c'est exactement ce que WWB mesure et anticipe."
    ]
  },
  {
    id: "eg-uhf", label: "UHF", scope: ["coordination"],
    title: "La bande UHF", figure: "eg-bandes",
    body: [
      "La bande <b>UHF</b> (ici 470–694 MHz) est la bande principale des micros HF professionnels : bonne portée, bon comportement dans les bâtiments, autorisation nécessaire (licence).",
      "En France, les canaux TV occupent l'UHF : une coordination sérieuse tient compte des émetteurs TV locaux et des autres utilisateurs.",
      "Les bandes <b>823–832 MHz</b> et <b>863–865 MHz</b> sont utilisables sans licence mais en faible puissance et avec un nombre de canaux limité."
    ]
  },
  {
    id: "eg-inventaire", label: "inventaire", scope: ["decouverte"],
    title: "L'inventaire (Inventory)", figure: "ww-inventaire",
    body: [
      "L'<b>inventaire</b> est la liste de tout votre parc HF dans WWB : chaque appareil est un profil avec son modèle, son n° de série, son <b>accès</b> (bande de fréquences) et son emplacement.",
      "Un inventaire complet permet de préparer le show avant d'arriver sur site : on sait combien de canaux coordonner et sur quelles bandes.",
      "Les n° de série font le lien avec le suivi SAV et les mises à jour firmware des appareils."
    ]
  },
  {
    id: "eg-recepteur", label: "récepteur", scope: ["decouverte"],
    title: "Le récepteur", figure: "eg-chaine-hf",
    body: [
      "Le <b>récepteur</b> capte l'onde HF envoyée par l'émetteur, la <b>démodule</b> et restitue le son sur une sortie (XLR) vers la console.",
      "C'est lui qui est branché au réseau Ethernet : WWB le découvre, lit ses réglages et peut changer ses fréquences à distance.",
      "Les récepteurs en rack partagent souvent des antennes via des coupleurs : le <b>niveau RF</b> reçu se surveille dans le Monitor."
    ]
  },
  {
    id: "eg-emetteur", label: "émetteur", scope: ["decouverte"],
    title: "L'émetteur", figure: "eg-chaine-hf",
    body: [
      "L'<b>émetteur</b> (bodypack ou micro main) module le son capté sur une <b>porteuse</b> HF et la rayonne par son antenne.",
      "Sa puissance d'émission (10 à 50 mW en général) et ses batteries déterminent la portée et l'autonomie.",
      "Dans WWB, chaque émetteur est piloté via son récepteur associé : fréquence, gain audio, mute."
    ]
  },
  {
    id: "eg-scan", label: "scan RF", scope: ["coordination"],
    title: "Le scan RF", figure: "ww-scan",
    body: [
      "Le <b>scan RF</b> balaie la bande de fréquences avec le matériel connecté (récepteurs, Spectrum Manager) et enregistre ce qui est déjà occupé.",
      "On réalise le scan <b>sur place</b>, avec le plateau monté : ce qui est vrai à Paris ne l'est pas à Marseille, et la scène change le spectre.",
      "Les scans importés dans WWB servent d'entrée à la coordination : les zones occupées deviennent inutilisables."
    ]
  },
  {
    id: "eg-imd", label: "intermodulation", scope: ["coordination"],
    title: "L'intermodulation (IMD)", figure: "ww-imd",
    body: [
      "Quand plusieurs porteuses traversent des étages électroniques <b>non linéaires</b> (émetteurs, entrées RF), elles se mélangent et créent des signaux parasites : les <b>produits d'intermodulation</b>.",
      "Les plus gênants sont de 3ᵉ ordre : <b>2f₁−f₂</b> et <b>2f₂−f₁</b>. Si un produit tombe sur la fréquence d'un canal, on entend une interférence (grésillement, souffle).",
      "Plus il y a de canaux, plus les produits se multiplient : à partir d'une dizaine de fréquences, le calcul manuel est impossible — d'où WWB."
    ]
  },
  {
    id: "eg-compatible", label: "fréquences compatibles", scope: ["coordination"],
    title: "Fréquences compatibles", figure: "ww-coordination",
    body: [
      "Un jeu de <b>fréquences compatibles</b> (compatible set) garantit que chaque canal fonctionne sans être perturbé par les porteuses des autres canaux ni par leurs produits d'intermodulation.",
      "WWB appelle <b>Calculate Compatibility</b> le calcul qui trouve ces jeux en tenant compte du scan, des canaux TV, du nombre de canaux et des marges de sécurité.",
      "Un jeu compatible n'est pas un jeu « serré au maximum » : on garde toujours des <b>marges</b> pour absorber les aléas du terrain."
    ]
  },
  {
    id: "eg-deploiement", label: "déploiement", scope: ["coordination"],
    title: "Le déploiement (Deploy)", figure: "ww-coordination",
    body: [
      "Le <b>déploiement</b> envoie les fréquences calculées vers les appareils via le réseau : récepteurs puis émetteurs synchronisés (IR ou automatique selon les gammes).",
      "WWB vérifie l'application : chaque canal affiche sa fréquence réelle et son état.",
      "On déploie <b>avant</b> le show, jamais pendant : une fréquence changée en pleine représentation coupe le canal le temps de la synchro."
    ]
  },
  {
    id: "eg-monitor", label: "monitoring", scope: ["coordination"],
    title: "Le monitoring temps réel", figure: "ww-monitor",
    body: [
      "Le <b>monitoring</b> affiche en direct l'état de chaque canal : <b>niveau RF reçu</b>, niveau audio, <b>batterie</b>, connexion réseau.",
      "Les alertes (batterie faible, chute de RF, perte de diversité) permettent d'anticiper : on remplace une batterie au changement de plateau, pas pendant le solo.",
      "Le monitoring se consulte depuis la régie : c'est l'œil de l'ingénieur son pendant tout le show."
    ]
  },
  {
    id: "eg-showmode", label: "Show Mode", scope: ["coordination"],
    title: "Show Mode", figure: "ww-monitor",
    body: [
      "Le <b>Show Mode</b> est le mode « spectacle » de WWB : interface simplifiée et verrouillée, focalisée sur le monitoring.",
      "Pendant le show, on ne modifie plus les fréquences : le Show Mode évite les manœuvres accidentelles.",
      "Les sauvegardes de coordination (fichiers .wwb) permettent de recharger le show suivant tel quel."
    ]
  },
  {
    id: "eg-batterie", label: "batterie", scope: ["coordination"],
    title: "Le suivi des batteries", figure: "eg-batteries",
    body: [
      "Les batteries Shure <b>SB900B</b> (lithium-ion) remontent leur état au récepteur, puis à WWB : charge, tension, <b>temps restant estimé</b>.",
      "WWB alerte quand une batterie approche de sa limite : on planifie le remplacement aux transitions.",
      "Une batterie NiMH ou alcaline ne remonte aucune donnée : WWB ne peut que l'estimer — le suivi fin est un argument pour les batteries Shure."
    ]
  },
  {
    id: "eg-diversite", label: "diversité", scope: ["coordination"],
    title: "La réception diversity", figure: "eg-diversite",
    body: [
      "Un récepteur <b>diversity</b> possède <b>deux antennes</b> : il bascule en permanence vers le meilleur des deux signaux.",
      "Les réflexions de l'onde dans la salle créent des zones d'ombre : avec une seule antenne, un déplacement peut faire chuter le signal.",
      "Dans WWB, la perte de diversité est une alerte à part entière : elle signale un problème d'implantation d'antennes."
    ]
  },
  {
    id: "eg-squelch", label: "squelch", scope: ["coordination"],
    title: "Le squelch", figure: "eg-squelch-gain",
    body: [
      "Le <b>squelch</b> est le seuil en dessous duquel le récepteur se coupe (mute) au lieu de sortir du bruit.",
      "Trop bas : le récepteur laisse passer du bruit et des parasites quand l'émetteur s'éloigne. Trop haut : des coupures apparaissent alors que le canal fonctionne encore.",
      "En coordination, WWB réserve des marges qui garantissent un niveau RF reçu nettement au-dessus du <b>squelch</b> même aux points faibles de la salle."
    ]
  },
  {
    id: "eg-gain", label: "gain RF", scope: ["coordination"],
    title: "Le gain RF", figure: "eg-squelch-gain",
    body: [
      "Le <b>gain RF</b> règle la sensibilité d'entrée du récepteur (ou la puissance de l'émetteur selon les modèles).",
      "Trop de gain près d'antennes ou d'émetteurs multiples : <b>surcharge</b> et intermodulation accrue. Trop peu : portée réduite, chute sous le squelch.",
      "Le réglage standard : le plus bas qui garantit un niveau RF confortable sur toute la zone de jeu — à valider au <b>walk test</b>."
    ]
  },
  {
    id: "eg-walktest", label: "walk test", scope: ["coordination"],
    title: "Le walk test", figure: "ww-monitor",
    body: [
      "Le <b>walk test</b> consiste à circuler dans toute la salle (scène, coulisses, loges, salles attenantes) avec un émetteur allumé, pendant que le Monitor enregistre le niveau RF.",
      "On vérifie qu'aucune zone de jeu ne descend vers le seuil de squelch et qu'aucune interférence n'apparaît.",
      "C'est la validation terrain de la coordination : les calculs de WWB prévoient, le walk test confirme."
    ]
  },
  {
    id: "eg-tv", label: "canaux TV", scope: ["coordination"],
    title: "Les canaux TV", figure: "ww-scan",
    body: [
      "Les émetteurs <b>TV</b> hertziens occupent l'UHF avec des puissances très supérieures aux micros HF : impossible de cohabiter sur leur canal.",
      "WWB intègre la base de données des canaux TV par localisation : ces zones sont automatiquement exclues de la coordination.",
      "Le plan de fréquences TV évoluant (réallocations, 5G), on met à jour la base avant chaque tournée."
    ]
  },
  {
    id: "eg-poe", label: "PoE", scope: ["decouverte"],
    title: "Le PoE (Power over Ethernet)", figure: "ww-reseau",
    body: [
      "Le <b>PoE</b> (Power over Ethernet) transporte l'alimentation électrique ET les données dans le même câble réseau.",
      "En régie HF : switch PoE pour les récepteurs et antennes actives, un seul câble par appareil, moins de blocs secteur au rack.",
      "Vérifier le budget PoE du switch : chaque port fournit une puissance limitée, et un switch surchargé déconnecte des appareils en pleine représentation."
    ]
  },
  {
    id: "eg-axient", label: "Axient", scope: ["materiel"],
    title: "La gamme Axient Digital", figure: "ww-gammes",
    body: [
      "<b>Axient Digital</b> est la gamme haut de gamme de Shure : forte densité de canaux, large plage de réglage, récepteurs quad.",
      "Elle apporte des fonctions de <b>redondance</b> uniques : <b>frequency diversity</b> (l'émetteur envoie deux porteuses simultanément, le récepteur bascule sans coupure) et <b>Spectrum Manager</b> (scanner dédié intégré au réseau).",
      "Pour les grandes productions (30–100 canaux), c'est la référence ; les gammes ULX-D, QLX-D et SLX-D couvrent les besoins plus compacts."
    ]
  },
  {
    id: "eg-inear", label: "in-ear", scope: ["materiel"],
    title: "Les systèmes in-ear (PSM)", figure: "ww-gammes",
    body: [
      "Les systèmes <b>in-ear</b> Shure (PSM1000+, PSM900…) remplacent les retours scène par des <b>intra-auriculaires</b> : un émetteur (P10T+) et des récepteurs bodypack (P10R+).",
      "Ils sont gérés dans WWB comme les micros : leurs canaux se coordonnent avec les autres (deux émetteurs ne partagent jamais la même fréquence).",
      "Avantages : niveau sonore contrôlé (protection auditive), mix personnalisé par musicien, moins de retour de scène (donc moins de larsen)."
    ]
  },
  {
    id: "eg-logper", label: "antenne directionnelle", scope: ["materiel"],
    title: "L'antenne directionnelle (log-périodique)", figure: "ww-antennes",
    body: [
      "Une <b>antenne directionnelle</b> (log-périodique) concentre la réception dans une direction : on la pointe vers la zone de jeu depuis la régie.",
      "En visant la scène, elle <b>rejette</b> les signaux qui viennent des côtés ou de la salle : moins de parasites, moins d'intermodulation captée.",
      "Elle se monte sur pied, en hauteur, avec vue directe sur les artistes — et loin des racks métalliques."
    ]
  },
  {
    id: "eg-helice", label: "antenne hélice", scope: ["materiel"],
    title: "L'antenne hélice (polarisation circulaire)", figure: "ww-antennes",
    body: [
      "L'<b>antenne hélice</b> émet et reçoit en <b>polarisation circulaire</b> : quel que soit l'angle du micro ou du bodypack, la réception reste constante.",
      "Son autre force : elle <b>rejette les réflexions</b> (les ondes rebondies par le sol ou les murs arrivent en polarisation inversée). Dans une salle très réverbérante, elle réduit les drops.",
      "Plus volumineuse et coûteuse qu'une log-périodique, on la réserve aux grosses configurations ou aux salles difficiles."
    ]
  },
  {
    id: "eg-coupleur", label: "coupleur", scope: ["materiel"],
    title: "Le coupleur d'antennes", figure: "ww-coupleurs",
    body: [
      "Un <b>coupleur</b> (distributeur d'antennes) partage deux antennes entre tous les récepteurs d'un rack : chaque récepteur reçoit A et B, sans antennes propres.",
      "Avantages : moins de câbles et d'antennes, niveau RF homogène sur tous les récepteurs, alimentation centralisée.",
      "Le coupleur est <b>actif</b> : il amplifie et distribue le signal proprement ; un simple T électrique n'en est pas un et dégrade le niveau et le bruit."
    ]
  }
];

const HOTSPOTS = {
  "ww-presentation": [
    { label: "Inventaire", term: "eg-inventaire" },
    { label: "Coordination RF", term: "eg-compatible" },
    { label: "Monitoring", term: "eg-monitor" },
    { label: "Show Mode", term: "eg-showmode" }
  ],
  "ww-reseau": [
    { label: "Switch (PoE)", term: "eg-poe" },
    { label: "Récepteur 1", term: "eg-recepteur" },
    { label: "WWB installé", term: "eg-wwb" }
  ],
  "ww-inventaire": [
    { label: "SLX-D4Q+", term: "eg-recepteur" },
    { label: "SLXD2/SM58", term: "eg-emetteur" },
    { label: "P10T+", term: "eg-recepteur" }
  ],
  "ww-interface": [
    { label: "Inventory", term: "eg-inventaire" },
    { label: "Coordination", term: "eg-compatible" },
    { label: "Monitor", term: "eg-monitor" },
    { label: "Show Modes", term: "eg-showmode" }
  ],
  "ww-scan": [
    { label: "TV", term: "eg-tv" },
    { label: "470 MHz", term: "eg-uhf" },
    { label: "694 MHz", term: "eg-uhf" },
    { label: "vos porteuses", term: "eg-rf" }
  ],
  "ww-imd": [
    { label: "f₁", term: "eg-rf" },
    { label: "f₂", term: "eg-rf" },
    { label: "2f₁−f₂", term: "eg-imd" },
    { label: "mélange non linéaire", term: "eg-imd" }
  ],
  "ww-coordination": [
    { label: "scan RF", term: "eg-scan" },
    { label: "canaux TV", term: "eg-tv" },
    { label: "Calculate", term: "eg-compatible" },
    { label: "Deploy", term: "eg-deploiement" }
  ],
  "ww-monitor": [
    { label: "RF", term: "eg-gain" },
    { label: "Batterie", term: "eg-batterie" },
    { label: "perte de diversité", term: "eg-diversite" },
    { label: "Walk test", term: "eg-walktest" },
    { label: "Show Mode", term: "eg-showmode" }
  ],
  "eg-chaine-hf": [
    { label: "Bodypack", term: "eg-emetteur" },
    { label: "Récepteur", term: "eg-recepteur" },
    { label: "onde HF", term: "eg-rf" }
  ],
  "eg-bandes": [
    { label: "UHF 470 – 694 MHz", term: "eg-uhf" },
    { label: "823 – 832 MHz", term: "eg-uhf" },
    { label: "canaux TV", term: "eg-tv" }
  ],
  "eg-porteuse": [
    { label: "porteuse : onde de haute fréquence", term: "eg-rf" },
    { label: "modulation FM", term: "eg-rf" }
  ],
  "eg-batteries": [
    { label: "SB900B #1", term: "eg-batterie" },
    { label: "temps restant", term: "eg-batterie" }
  ],
  "eg-diversite": [
    { label: "Récepteur", term: "eg-recepteur" },
    { label: "deux antennes", term: "eg-diversite" }
  ],
  "eg-squelch-gain": [
    { label: "seuil squelch", term: "eg-squelch" },
    { label: "signal utile", term: "eg-gain" }
  ],
  "ww-gammes": [
    { label: "Axient", term: "eg-axient" },
    { label: "PSM1000+", term: "eg-inear" }
  ],
  "ww-antennes": [
    { label: "Log-périodique", term: "eg-logper" },
    { label: "Hélice", term: "eg-helice" }
  ],
  "ww-coupleurs": [
    { label: "Coupleur d'antennes", term: "eg-coupleur" },
    { label: "Récepteur 1", term: "eg-recepteur" }
  ],
  "ww-rack": [
    { label: "Switch PoE", term: "eg-poe" },
    { label: "Coupleur", term: "eg-coupleur" }
  ]
};
