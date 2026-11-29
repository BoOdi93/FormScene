/* =====================================================================
   FormaCaces — Contenu pédagogique
   Préparation aux CACES engins et levage (R486, R489, R483, R490)
   Support d'entraînement : le CACES est délivré par le Cnam,
   la conduite est autorisée par l'employeur.
   ===================================================================== */

const MODULES = [
  {
    id: "levage",
    icon: "🪢",
    title: "Bases du levage et élingage",
    subtitle: "CMU, élingues et angles, accessoires, organisation d'un levage",
    color: "#f59e0b",
    lessons: [
      {
        title: "La CMU : la limite absolue",
        figure: "lv-cmu",
        body: [
          "La <b>CMU</b> (Charge Maximale Utilisable) est la charge maximale qu'un accessoire ou un engin de levage peut supporter. Elle est <b>gravée ou marquée</b> sur chaque élément : élingue, <b>manille</b>, <b>crochet</b>, <b>palan</b>, poutre, potence.",
          "Dans une chaîne de levage, on prend toujours <b>la plus petite CMU de la chaîne</b> : un crochet de 5 t relié par une élingue de 1 t donne un ensemble de 1 t. Le maillon le plus faible limite tout.",
          "La <b>charge</b> est connue, pesée ou calculée — jamais « au doigt mouillé ». Sans marquage lisible, l'accessoire ne sert pas, et tout accessoire tombé ou choqué est retiré du service jusqu'à <b>vérification</b>."
        ]
      },
      {
        title: "Élingues et angles des brins",
        figure: "lv-elingues",
        body: [
          "Une <b>élingue</b> relie la charge au crochet, en sangle textile, câble ou chaîne. Chaque <b>brin</b> porte une fraction de la charge… mais l'angle change tout : plus l'angle entre brins s'ouvre, plus la tension dans chaque brin augmente.",
          "La règle : chaque brin porte charge ÷ (nombre de brins × cos de l'angle / verticale). À 60° d'ouverture, chaque brin porte déjà <b>100 % de la charge</b> — à 120°, chaque brin porte 200 %.",
          "On ne dépasse donc <b>jamais 120° entre les brins</b>, et on vérifie l'état des élingues avant chaque levage : coupures, fils sortis, maillons déformés = mise au rebut."
        ]
      },
      {
        title: "Accessoires de levage",
        figure: "lv-accessoires",
        body: [
          "La <b>manille</b> relie deux éléments : axe serré, jamais de travers, jamais remplacé par un boulon. Le <b>crochet</b> porte un <b>linguet de sécurité</b> qui retient l'élingue ; l'élingue se pose au siège du crochet, centrée.",
          "Le <b>palan</b> multiplie la force de levage : sa <b>CMU</b> et la date de son contrôle sont affichées, et la chaîne reste guidée sans coincement.",
          "Tout accessoire porte son marquage et subit une <b>vérification</b> périodique réglementaire, plus un examen d'adaptation avant chaque levage. Aucun accessoire bricolé : réduction improvisée, soudure ou fil de fer sont interdits."
        ]
      },
      {
        title: "Organiser un levage",
        figure: "lv-plan",
        body: [
          "Un levage se prépare : poids et <b>centre de gravité</b> de la <b>charge</b>, <b>CMU</b> de toute la chaîne, trajectoire dégagée au-dessus des têtes, zone protégée par un <b>balisage</b>.",
          "Un <b>chef de manœuvre</b> est désigné : seul habilité à donner les signaux, il voit la charge et le conducteur en permanence. Perte de vue = arrêt.",
          "Avant de lever : <b>essai à faible hauteur</b> pour vérifier équilibre et freins. Personne sous la charge, jamais — et l'<b>arrêt d'urgence</b> est accessible à tous tant que le doute n'est pas levé."
        ]
      }
    ],
    quiz: [
      {
        q: "Que signifie la CMU d'un accessoire de levage ?",
        choices: ["La Charge Maximale Utilisable, jamais dépassée", "Le poids de l'accessoire", "Une charge conseillée qu'on peut dépasser un peu", "La masse volumique de l'acier"],
        answer: 0,
        expl: "La CMU (Charge Maximale Utilisable) est marquée sur l'accessoire et constitue une limite absolue : la dépasser, même légèrement, fait sortir de son domaine garanti avec risque de rupture."
      },
      {
        q: "Dans une chaîne de levage composée d'un crochet 5 t, d'une élingue 1 t et d'une manille 3 t, quelle charge maximale peut-on lever ?",
        choices: ["5 t", "3 t", "1 t", "9 t"],
        answer: 2,
        expl: "On prend toujours la plus petite CMU de la chaîne : le maillon le plus faible (ici l'élingue de 1 t) limite l'ensemble."
      },
      {
        q: "Deux brins d'élingue forment un angle de 60° avec ouverture totale entre eux : que porte chaque brin ?",
        choices: ["50 % de la charge", "100 % de la charge", "25 % de la charge", "200 % de la charge"],
        answer: 1,
        expl: "Chaque brin porte charge ÷ (2 × cos angle/verticale). À 60°, le cos vaut 0,5 : chaque brin porte 100 % de la charge. L'angle multiplie la tension."
      },
      {
        q: "Quel angle maximal entre les brins d'élingue ne faut-il jamais dépasser ?",
        choices: ["45°", "90°", "120°", "180°"],
        answer: 2,
        expl: "Au-delà de 120° entre brins, la tension dans chaque brin dépasse largement la charge (200 % par brin à 120°) : c'est une interdiction absolue."
      },
      {
        q: "Un accessoire de levage dont le marquage CMU est illisible :",
        choices: ["peut servir si l'opérateur est expérimenté", "ne doit pas être utilisé", "peut servir avec une charge réduite de moitié", "doit être regravé sur place"],
        answer: 1,
        expl: "Sans marquage lisible, on ne connaît pas la CMU : l'accessoire ne sert pas. Il est mis de côté jusqu'à identification ou destruction."
      },
      {
        q: "Le linguet de sécurité d'un crochet sert à :",
        choices: ["mesurer la charge", "empêcher l'élingue de s'échapper du crochet", "fermer le crochet quand il est vide", "régler la vitesse du palan"],
        answer: 1,
        expl: "Le linguet ferme le bec du crochet pour que l'élingue ne s'échappe pas. Un crochet sans linguet est mis hors service."
      },
      {
        q: "Où se pose l'élingue dans un crochet ?",
        choices: ["Sur le bec du crochet", "Au siège du crochet, centrée", "Entre le linguet et la lèvre", "N'importe où si c'est solide"],
        answer: 1,
        expl: "L'élingue se pose au siège du crochet, centrée : poser sur le bec ou coincer entre linguet et lèvre endommage l'élingue et le crochet."
      },
      {
        q: "Qui est seul habilité à donner les signaux pendant un levage ?",
        choices: ["Le conducteur de la grue", "Le chef de manœuvre désigné", "Toute personne qui voit la charge", "Le plus ancien du chantier"],
        answer: 1,
        expl: "Un seul chef de manœuvre est désigné avant le levage : il donne les signaux et doit voir la charge et le conducteur en permanence. Perte de vue = arrêt."
      },
      {
        q: "Pourquoi fait-on un essai à faible hauteur avant de lever ?",
        choices: ["Pour chauffer le moteur", "Pour vérifier l'équilibre de la charge et les freins", "Pour faire de la publicité au levage", "Pour économiser l'énergie"],
        answer: 1,
        expl: "L'essai à faible hauteur confirme l'équilibre (centre de gravité bien placé), l'efficacité des freins et l'absence de mouvement anormal, sans exposer personne en cas de basculement."
      },
      {
        q: "Qui peut donner l'arrêt d'urgence pendant une manœuvre de levage ?",
        choices: ["Uniquement le chef de manœuvre", "Uniquement le conducteur", "Tout le monde, dès qu'un doute apparaît", "Uniquement le chef de chantier"],
        answer: 2,
        expl: "L'arrêt d'urgence peut être donné par n'importe qui dès qu'un doute apparaît. On ne reprend la manœuvre que lorsque le doute est levé."
      }
    ]
  },
  {
    id: "pemp",
    icon: "🚧",
    title: "Nacelles PEMP — CACES R486",
    subtitle: "Catégories A/B, vérifications, stabilité, EPI anti-chute",
    color: "#38bdf8",
    lessons: [
      {
        title: "Catégories de nacelles (R486)",
        figure: "pemp-cat",
        body: [
          "Une <b>PEMP</b> (Plateforme Élévatrice Mobile de Personnel) élève du personnel. Le CACES <b>R486</b> distingue la <b>catégorie A</b> (élévation verticale, type mât) de la <b>catégorie B</b> (bras articulé, multidirectionnel).",
          "Un <b>CACES</b> B ne couvre pas une nacelle A : les catégories sont distinctes, avec formation et test propres. La catégorie C concerne les utilisations hors production (essais, démonstrations).",
          "Le <b>CACES</b> atteste de la capacité (validité 5 ans, renouvelée par un <b>recyclage</b>) : c'est l'<b>autorisation de conduite</b>, délivrée par l'employeur, qui autorise réellement à conduire la machine."
        ]
      },
      {
        title: "Vérifications avant montée",
        figure: "pemp-verif",
        body: [
          "À chaque prise de poste, l'opérateur fait sa <b>vérification</b> journalière : niveau de charge, presse-étoupes, commandes et <b>arrêt d'urgence</b>, pneus, bastingage, portillons, <b>harnais</b> et <b>ancrage</b> présents, autonomie suffisante.",
          "Les <b>vérifications périodiques</b> (examen général périodique) doivent être à jour, avec la fiche de contrôle journalière signée.",
          "Un défaut constaté = nacelle <b>immobilisée</b>. Le CACES ne remplace pas la vérification : on contrôle la machine à chaque prise de poste."
        ]
      },
      {
        title: "Stabilité, sol et vent",
        figure: "pemp-stabilite",
        body: [
          "Une nacelle se pose sur un <b>sol</b> plat, ferme et résistant, avec des <b>plaques</b> de répartition si nécessaire ; les <b>appuis</b> ou stabilisateurs sont déployés selon la notice.",
          "Interdit : pente, plaque fragile, sol récemment remblayé. Le <b>vent</b> a une vitesse maximale d'utilisation définie par le constructeur : au-delà, on arrête.",
          "Déplacer la nacelle quand le plateau est levé n'est autorisé que si le constructeur le prévoit explicitement — une nacelle n'est pas une grue."
        ]
      },
      {
        title: "EPI anti-chute en nacelle",
        figure: "pemp-epi",
        body: [
          "Dans le <b>plateau</b> de nacelle, on porte un <b>harnais</b> avec <b>longe</b> (idéalement avec absorbeur), accroché au <b>point d'ancrage</b> dédié du plateau.",
          "Jamais la structure extérieure, jamais un point voisin, jamais le garde-corps comme ancrage. On ne monte pas sur le garde-corps et on ne se penche pas au-delà.",
          "Le harnais ne remplace pas le garde-corps : il protège si la personne est éjectée ou si le plateau bascule. Il se contrôle avant chaque usage."
        ]
      }
    ],
    quiz: [
      {
        q: "Quelle catégorie de CACES R486 couvre une nacelle à mât vertical (élévation verticale) ?",
        choices: ["Catégorie A", "Catégorie B", "Catégorie C", "Aucune, le mât n'est pas une PEMP"],
        answer: 0,
        expl: "La catégorie A du R486 couvre les PEMP à élévation verticale (mât). La catégorie B couvre les nacelles à bras articulé ou multidirectionnelles."
      },
      {
        q: "Un opérateur a un CACES R486 catégorie B. Peut-il monter une nacelle catégorie A ?",
        choices: ["Oui, B est plus complet que A", "Non, chaque catégorie est distincte", "Oui, avec une simple autorisation orale", "Seulement si personne ne le voit"],
        answer: 1,
        expl: "Un CACES B ne couvre PAS une nacelle A : les catégories du R486 sont distinctes, chacune avec sa formation et son test."
      },
      {
        q: "Qui délivre l'autorisation de conduite d'une PEMP ?",
        choices: ["Le Cnam", "L'organisme de formation", "L'employeur", "La CRAMIF"],
        answer: 2,
        expl: "Le CACES atteste de la capacité, mais c'est l'employeur qui autorise la conduite par l'autorisation de conduite, sur la base de l'aptitude médicale, du CACES et de la connaissance des lieux."
      },
      {
        q: "Que fait-on d'une nacelle présentant un défaut constaté à la vérification journalière ?",
        choices: ["On l'utilise avec prudence", "On l'immobilise jusqu'à intervention", "On répare soi-même en urgence", "On la garde pour les petites manœuvres"],
        answer: 1,
        expl: "Un défaut = nacelle immobilisée jusqu'à intervention. La fiche de contrôle journalière signée trace l'état de la machine à chaque prise de poste."
      },
      {
        q: "Où accroche-t-on la longe du harnais dans une nacelle ?",
        choices: ["Sur le garde-corps", "Sur un point d'ancrage dédié du plateau", "Sur la structure extérieure de la nacelle", "Sur une structure voisine"],
        answer: 1,
        expl: "L'ancrage se fait uniquement au point dédié du plateau, prévu par le constructeur. Garde-corps, structure extérieure ou point voisin sont interdits."
      },
      {
        q: "Peut-on déplacer une nacelle avec le plateau levé ?",
        choices: ["Oui, toujours", "Seulement si le constructeur l'autorise", "Oui, si le sol est plat", "Non, jamais, dans aucun cas"],
        answer: 1,
        expl: "Le déplacement plateau levé n'est possible que si le constructeur l'autorise explicitement dans sa notice. Sinon, on descend le plateau avant de déplacer la machine."
      },
      {
        q: "Sur quel type de sol peut-on installer une PEMP ?",
        choices: ["Sur une pente tant qu'elle est faible", "Sur un sol plat, ferme et résistant", "Sur une plaque fragile", "Sur du remblai récent compacté au pied"],
        answer: 1,
        expl: "Le sol doit être plat, ferme et résistant, avec plaques de répartition si nécessaire. Pente, plaque fragile et remblai récent sont des interdits."
      },
      {
        q: "Que fait-on quand le vent dépasse la vitesse maximale d'utilisation de la nacelle ?",
        choices: ["On continue en redoublant d'attention", "On arrête et on baisse le plateau", "On hisse une personne supplémentaire pour lester", "On incline la nacelle face au vent"],
        answer: 1,
        expl: "Au-delà de la limite constructeur, on arrête le travail et on met la machine en position sûre (plateau baissé ou flèche repliée). Une nacelle prise au vent peut basculer."
      },
      {
        q: "Le harnais en nacelle remplace-t-il le garde-corps ?",
        choices: ["Oui, si la nacelle est basse", "Oui, si le harnais est récent", "Non, il complète le garde-corps", "Oui, si la longe est courte"],
        answer: 2,
        expl: "Le harnais ne remplace pas le garde-corps : il protège en cas d'éjection ou de basculement du plateau. Les deux dispositifs coexistent."
      },
      {
        q: "Que doit contenir la vérification journalière d'une PEMP ?",
        choices: ["Un simple regard rapide", "Commandes, arrêt d'urgence, pneus, bastingage, harnais, ancrages, autonomie", "Uniquement le niveau de carburant", "Rien, la vérification périodique suffit"],
        answer: 1,
        expl: "La vérification journalière est visuelle et fonctionnelle : commandes et arrêt d'urgence, pneus, bastingage et portillons, harnais et ancrages, autonomie — notée sur la fiche signée."
      }
    ]
  },
  {
    id: "chariot",
    icon: "🚜",
    title: "Chariots élévateurs — CACES R489",
    subtitle: "Catégories 1 à 7, triangle de stabilité, circulation, fin de service",
    color: "#22c55e",
    lessons: [
      {
        title: "Les catégories du R489",
        figure: "ch-cat",
        body: [
          "Le CACES <b>R489</b> classe les chariots : <b>1A</b> transpalette, <b>1B</b> gerbeur, <b>2A/2B</b> charge en porte-à-faux, <b>3</b> plateau (hauteur de levée ≤ 1,2 m), <b>4</b> chariot à flèche (porte-moyeu), <b>5</b> tout-terrain à <b>fourches</b>, <b>7</b> conduite hors production.",
          "Un <b>CACES</b> ne couvre qu'une catégorie : le 5 (tout-terrain) n'ouvre pas les autres. Chaque catégorie = formation théorique + pratique + test <b>Cnam</b>.",
          "Le <b>CACES</b> atteste de la capacité (validité 5 ans, renouvelée par un <b>recyclage</b>) ; l'<b>autorisation de conduite</b> de l'employeur, machine par machine, autorise réellement à conduire."
        ]
      },
      {
        title: "Stabilité et charge",
        figure: "ch-stabilite",
        body: [
          "Le chariot tient grâce à son <b>triangle de stabilité</b> : essieu avant + pivot arrière. Le <b>centre de gravité</b> combiné machine + <b>charge</b> doit rester à l'intérieur.",
          "Surcharge, charge mal centrée, en <b>porte-à-faux</b>, vitesse en virage ou pente : le centre de gravité sort du triangle → basculement.",
          "Réflexes : charge au plus près du mât, ≤ <b>CMU</b>, mât incliné en arrière en circulation, vitesse adaptée, et jamais de passager."
        ]
      },
      {
        title: "Circulation et piétons",
        figure: "ch-circulation",
        body: [
          "Le <b>piéton</b> est prioritaire : face à un chariot, il passe. Le conducteur <b>avertit avant de reculer</b> (klaxon) et à chaque visibilité coupée.",
          "On circule à vitesse adaptée, virages au pas, avec la <b>girouette</b> (feux de service) allumée, charge côté mât, jamais au-dessus des personnes.",
          "Interdits : passager, personne debout sur les <b>fourches</b>, circulation sans visibilité. On sépare les flux : passages piétons, miroirs, lignes au sol."
        ]
      },
      {
        title: "Fin de service",
        figure: "ch-fin",
        body: [
          "Fin de service : <b>fourches</b> au sol, mât vertical, charge baissée, <b>frein</b> de parking serré, clé retirée, contact coupé.",
          "Chariot électrique : branché au <b>chargeur</b> dans sa zone dédiée et ventilée. Anomalie signalée et notée avant de quitter la machine.",
          "Stationnement hors des passages, ni devant une issue, un extincteur ou un tableau électrique : un chariot garé doit être neutre pour tous."
        ]
      }
    ],
    quiz: [
      {
        q: "Quel CACES couvre un chariot élévateur tout-terrain à fourches ?",
        choices: ["R489 catégorie 3", "R489 catégorie 5", "R486 catégorie B", "R482 catégorie 1"],
        answer: 1,
        expl: "Le chariot tout-terrain à fourches est la catégorie 5 du R489. Chaque catégorie est distincte : le 5 n'ouvre pas les autres catégories."
      },
      {
        q: "Quelle catégorie du R489 correspond au transpalette et au gerbeur ?",
        choices: ["1A / 1B", "2A / 2B", "3", "4"],
        answer: 0,
        expl: "Le transpalette (1A) soulève juste les fourches ; le gerbeur (1B) lève la charge en hauteur. Les catégories 2A/2B sont les chargeurs en porte-à-faux."
      },
      {
        q: "Pourquoi le chariot peut-il se renverser en virage ?",
        choices: ["À cause du vent", "Parce que la force centrifuge pousse le centre de gravité hors du triangle de stabilité", "Parce que les pneus sont neufs", "À cause du klaxon"],
        answer: 1,
        expl: "Le centre de gravité combiné machine + charge doit rester dans le triangle de stabilité. Vitesse excessive en virage ou surcharge le fait sortir : le chariot bascule."
      },
      {
        q: "Où doit se trouver la charge sur les fourches ?",
        choices: ["Au bout des fourches, pour voir devant", "Centrée et plaquée contre le mât", "Sur la gauche", "N'importe où si le frein est serré"],
        answer: 1,
        expl: "La charge se place centrée et plaquée contre le mât : au bout des fourches (porte-à-faux), elle déplace le centre de gravité et peut basculer le chariot."
      },
      {
        q: "Qui est prioritaire entre un chariot et un piéton ?",
        choices: ["Le chariot, plus rapide", "Le piéton, toujours", "Le plus rapide des deux", "Celui qui klaxonne"],
        answer: 1,
        expl: "Le piéton est prioritaire : le chariot s'arrête, toujours. Le conducteur klaxonne avant de reculer et aux intersections masquées."
      },
      {
        q: "Avant de reculer avec un chariot, on :",
        choices: ["accélère pour aller plus vite", "klaxonne et regarde par la fenêtre arrière", "lève les fourches", "coupe les feux"],
        answer: 1,
        expl: "On klaxonne avant de reculer (et si la visibilité est coupée) et on regarde par la fenêtre arrière. La girouette reste allumée."
      },
      {
        q: "Un passager peut-il monter sur un chariot élévateur ?",
        choices: ["Oui, si le siège est assez grand", "Oui, sur les fourches", "Non, jamais", "Oui, si le trajet est court"],
        answer: 2,
        expl: "Jamais de passager, et jamais de personne debout sur les fourches : un chariot ne transporte que sa charge, dans le respect de sa CMU."
      },
      {
        q: "En fin de service, où laissent-on les fourches ?",
        choices: ["En hauteur, prêtes pour le lendemain", "Au sol, mât vertical", "Relevées à mi-hauteur", "Sur une palette si possible"],
        answer: 1,
        expl: "Fin de service : fourches au sol, mât vertical, charge baissée, frein de parking serré, clé retirée. Un chariot garé doit être neutre pour tous."
      },
      {
        q: "Où stationne un chariot en fin de service ?",
        choices: ["Devant l'issue de secours", "Devant le tableau électrique", "Hors des passages, jamais devant issue, extincteur ou tableau", "Sur le passage piéton pour le bloquer"],
        answer: 2,
        expl: "Le stationnement se fait hors des passages, ni devant une issue, un extincteur ou un tableau électrique : il ne doit gêner ni l'évacuation ni les secours."
      },
      {
        q: "Un chariot électrique en fin de service :",
        choices: ["reste branché n'importe où", "rejoint son chargeur dans sa zone dédiée et ventilée", "est laissé en charge pour dépanner un collègue", "garde sa clé sur le contact"],
        answer: 1,
        expl: "Le chariot électrique rejoint son chargeur dans une zone dédiée et ventilée (dégagement d'hydrogène des batteries), frein serré, clé retirée."
      }
    ]
  },
  {
    id: "grue",
    icon: "🏗️",
    title: "Grues mobiles et auxiliaires — R483 / R490",
    subtitle: "Référentiels, appuis et vent, élingage, zone de danger",
    color: "#ef4444",
    lessons: [
      {
        title: "Grues mobiles et auxiliaires",
        figure: "gr-ref",
        body: [
          "Le CACES <b>R483</b> couvre les <b>grues mobiles</b> : catégorie A (flèche treillis) et catégorie B (flèche télescopique). Le <b>R490</b> couvre la <b>grue auxiliaire</b> de camion (bras pliable monté sur véhicule).",
          "R483 ≠ R490 : chaque référentiel a sa formation et son test <b>Cnam</b>, et la conduite reste autorisée par l'<b>autorisation de conduite</b> de l'employeur.",
          "La grue auxiliaire utilise la <b>charge</b> utile du camion : la stabilité du véhicule fait partie du calcul."
        ]
      },
      {
        title: "Appuis, sol et vent",
        figure: "gr-appuis",
        body: [
          "Une grue mobile se pose : <b>stabilisateurs</b> sortis à fond selon la notice, grue de niveau, <b>plaques</b> de répartition sous les vérins.",
          "Le <b>sol</b> est plat, ferme et reconnu : réseaux enterrés, regards, fosses, pentes — tout est vérifié avant l'installation.",
          "Le <b>vent</b> a une limite constructeur : au-delà, arrêt et repli de la flèche. Les <b>tables de charges</b> donnent la <b>CMU</b> selon le rayon et l'angle — jamais dépassée."
        ]
      },
      {
        title: "Élingage et manœuvre",
        figure: "gr-charge",
        body: [
          "L'<b>élingage</b> passe sous le <b>centre de gravité</b>, jamais sur une arête : la <b>charge</b>, connue et pesée, doit rester horizontale au décollage.",
          "Un <b>chef de manœuvre</b> désigné donne les <b>signaux</b> conventionnels ; le conducteur n'exécute que ces signaux et s'arrête dès la perte de vue.",
          "<b>Essai à faible hauteur</b> avant de lever (équilibre, freins, affaissement vérifiés) et <b>arrêt d'urgence</b> au moindre doute."
        ]
      },
      {
        title: "Zone de danger",
        figure: "gr-zone",
        body: [
          "La <b>zone de danger</b> couvre le rayon de balancement de la charge suspendue : un <b>balisage</b> matériel en interdit l'accès pendant le levage.",
          "La charge ne passe jamais au-dessus d'un poste occupé ni au-dessus des têtes ; personne sous la charge, jamais.",
          "Le risque principal du levage est la chute de charge : la zone interdite n'est levée qu'une fois la charge posée et l'engin hors manœuvre."
        ]
      }
    ],
    quiz: [
      {
        q: "Quel référentiel CACES couvre les grues mobiles ?",
        choices: ["R486", "R489", "R483", "R490"],
        answer: 2,
        expl: "Le R483 couvre les grues mobiles : catégorie A (flèche treillis) et catégorie B (flèche télescopique). Le R490 couvre la grue auxiliaire de camion."
      },
      {
        q: "Le CACES R490 concerne :",
        choices: ["Les grues à tour", "La grue auxiliaire de camion (bras pliable)", "Les ponts roulants", "Les gerbeurs"],
        answer: 1,
        expl: "Le R490 couvre les grues de chargement, c'est-à-dire les grues auxiliaires montées sur camion (bras pliable). Elles utilisent la charge utile du véhicule."
      },
      {
        q: "Pourquoi met-on des plaques sous les stabilisateurs d'une grue ?",
        choices: ["Pour décorer le chantier", "Pour répartir la pression sur le sol", "Pour éviter le vol", "Pour mesurer le vent"],
        answer: 1,
        expl: "Les plaques répartissent la pression des vérins au sol : sans elles, un sol meuble cède et la grue penche ou bascule. Indispensables sur sol meuble ou récent."
      },
      {
        q: "Que se passe-t-il pour la CMU quand le rayon de la grue augmente ?",
        choices: ["Elle augmente", "Elle ne change pas", "Elle chute", "Elle double"],
        answer: 2,
        expl: "Plus le rayon (distance charge–axe) grandit, plus la CMU donnée par les tables de charges chute. On consulte la table avant chaque levage."
      },
      {
        q: "Quand le vent dépasse la limite constructeur, on :",
        choices: ["lève plus vite pour finir", "arrête et replie la flèche", "augmente la charge pour lester", "continue seulement avec des charges légères"],
        answer: 1,
        expl: "Au-delà de la limite de vent, on arrête et on replie la flèche. Une grue prise au vent peut se renverser ou perdre la charge."
      },
      {
        q: "Où passe l'élingage par rapport au centre de gravité de la charge ?",
        choices: ["Au-dessus", "Sur une arête", "Sous le centre de gravité", "N'importe où"],
        answer: 2,
        expl: "L'élingage passe sous le centre de gravité et entre des points d'appui corrects : la charge reste horizontale au décollage et ne bascule pas."
      },
      {
        q: "Qui donne les signaux à un conducteur de grue ?",
        choices: ["N'importe quel collègue pressé", "Uniquement le chef de manœuvre désigné", "Le chef de chantier à distance", "Personne, la grue décide seule"],
        answer: 1,
        expl: "Un seul chef de manœuvre désigné donne les signaux conventionnels. Le conducteur s'arrête dès qu'il perd la charge de vue ou reçoit un signal contradictoire."
      },
      {
        q: "La charge d'une grue peut-elle passer au-dessus d'un poste occupé ?",
        choices: ["Oui, si la personne est alertée", "Oui, en hauteur", "Non, jamais", "Oui, si le levage est rapide"],
        answer: 2,
        expl: "La charge ne passe jamais au-dessus d'un poste occupé ni au-dessus des têtes : la zone de danger est balisée et son accès interdit pendant le levage."
      },
      {
        q: "Que couvre la zone de danger d'une grue ?",
        choices: ["Uniquement le pied de la grue", "Le rayon de balancement de la charge suspendue", "La cabine uniquement", "Rien, c'est symbolique"],
        answer: 1,
        expl: "La zone de danger couvre le rayon de balancement de la charge : elle est balisée, son accès interdit pendant le levage, et levée une fois la charge posée."
      },
      {
        q: "Avant de lever, on fait un essai à faible hauteur pour :",
        choices: ["tester la musique du chantier", "vérifier équilibre, freins et affaissement", "photographier la charge", "attendre le vent"],
        answer: 1,
        expl: "L'essai à faible hauteur vérifie l'équilibre de la charge (centre de gravité), l'efficacité des freins et l'absence d'affaissement du sol, avant de monter plus haut."
      }
    ]
  }
];
