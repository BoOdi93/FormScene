/* =====================================================================
   FormaHab — Contenu pédagogique
   Habilitations B0 / B0V / BS (NF C 18-510), ATEX, AIPR
   Support d'entraînement : l'habilitation et les autorisations
   (ATEX, AIPR) sont délivrées par l'employeur.
   ===================================================================== */

const MODULES = [
  {
    id: "b0",
    icon: "🔌",
    title: "B0 / B0V — Exécutant non électricien",
    subtitle: "Tâches élémentaires, interdits, travail au voisinage (ZVR)",
    color: "#f59e0b",
    lessons: [
      {
        title: "B0 : ce que je peux faire",
        figure: "b0-def",
        body: [
          "Le <b>B0</b> est l'habilitation de l'<b>exécutant non électricien</b> : un technicien scène (machiniste, lumière, son) qui utilise des installations électriques <b>sans opérer sur des parties actives</b>.",
          "Les <b>tâches élémentaires</b> autorisées : <b>brancher ou débrancher une fiche</b> sous tension si le matériel est en bon état, alimenter un équipement, utiliser des rallonges et réglettes conformes.",
          "Les interdits : ouvrir un coffret ou une armoire, démonter un appareillage, remplacer un fusible, <b>consigner</b> un circuit. Le <b>titre d'habilitation</b> est délivré par l'<b>employeur</b>, après formation et évaluation, et se maintient par un <b>recyclage</b> régulier."
        ]
      },
      {
        title: "Les règles d'or du B0",
        figure: "b0-regles",
        body: [
          "Avant toute <b>tâche élémentaire</b> : vérifier la puissance disponible du circuit, l'état des câbles et des fiches (gaine non coupée, broches non oxydées), et ne jamais toucher une partie active nue.",
          "Tout défaut constaté (câble échauffé, disjoncteur qui saute, odeur anormale) est <b>signalé au chargé de travaux</b> : l'exécutant <b>non électricien</b> ne répare jamais lui-même.",
          "En cas de doute, on ne fait pas : l'habilitation B0 autorise des actions simples dans un cadre clair, elle n'autorise jamais l'improvisation sur une installation inconnue."
        ]
      },
      {
        title: "Interdits : tableaux et armoires",
        figure: "b0-prises",
        body: [
          "Les <b>tableaux</b> et armoires électriques sont le domaine des personnes habilitées <b>B2V, BR ou BC</b> : ouvrir une porte pleine (pas de vitrine), manipuler des disjoncteurs ou porte-fusibles est interdit au B0.",
          "Ce qui reste autorisé : les <b>prises</b> et socles en façade — <b>brancher / débrancher une fiche</b> d'un matériel en bon état. On ne force jamais une fiche, on ne la retire pas en tirant sur le câble.",
          "Pour rendre un circuit sûr, il faut une <b>consignation</b> complète (séparation, condamnation, <b>VAT</b>) : c'est une opération réservée aux habilités correspondants."
        ]
      },
      {
        title: "B0V : le travail au voisinage",
        figure: "b0-voisinage",
        body: [
          "Le <b>voisinage</b>, c'est travailler près de <b>parties actives nues</b> (électricité non protégée) sans les mettre hors tension. La <b>ZVR</b> — zone de voisinage restreinte — est la bande de <b>0,50 m</b> autour de ces parties actives.",
          "Le <b>B0V</b> étend le B0 au voisinage : on travaille <b>hors de la ZVR</b> librement ; pour la franchir, il faut des mesures adaptées — protection isolante, <b>VAT</b>, respect de la <b>distance de sécurité</b>.",
          "Concrètement en scène : un régisseur B0V peut éclairer, nettoyer ou dégager autour d'une zone électrique nue, mais sans entrer dans la <b>limite</b> de la ZVR sans protection. L'habilitation reste délivrée par l'employeur."
        ]
      }
    ],
    quiz: [
      {
        q: "Qu'est-ce que l'habilitation B0 ?",
        choices: ["L'habilitation de l'exécutant non électricien", "L'habilitation de chargé de travaux", "Une autorisation de consigner", "Une certification de l'exploitant du réseau"],
        answer: 0,
        expl: "Le B0 est le titre d'habilitation de l'exécutant non électricien : il autorise les tâches élémentaires (brancher, alimenter, utiliser du matériel) sans opérer sur des parties actives. Il est délivré par l'employeur."
      },
      {
        q: "Lequel de ces gestes est autorisé pour un B0 ?",
        choices: ["Ouvrir une armoire électrique pleine", "Brancher une fiche en bon état sur une prise", "Remplacer un disjoncteur dans le tableau", "Démonter un régisseur de gradateur"],
        answer: 1,
        expl: "Le B0 peut brancher ou débrancher une fiche sous tension si le matériel est en bon état. Ouvrir une armoire, remplacer un appareillage ou démonter du matériel dépasse la tâche élémentaire : c'est réservé aux habilitations supérieures (B2V, BR, BC)."
      },
      {
        q: "Qui délivre le titre d'habilitation B0 ?",
        choices: ["L'organisme de formation", "L'employeur", "L'inspection du travail", "Le Cnam"],
        answer: 1,
        expl: "L'habilitation est toujours délivrée par l'employeur, après formation et évaluation de l'aptitude du travailleur. Une attestation de formation ne vaut pas habilitation : seul le titre délivré par l'employeur compte."
      },
      {
        q: "Que couvre l'habilitation B0V en plus du B0 ?",
        choices: ["Les opérations sur des parties actives", "La consignation des circuits", "Le travail au voisinage des parties actives nues", "Les travaux sous tension HTA"],
        answer: 2,
        expl: "Le symbole V signifie « voisinage » : le B0V permet de travailler au voisinage de parties actives nues, hors de la ZVR ou en la franchissant avec des mesures adaptées. Les opérations sur parties actives exigent B2V ou plus."
      },
      {
        q: "Quelle est la largeur de la zone de voisinage restreinte (ZVR) ?",
        choices: ["0,50 m autour des parties actives", "2 m autour du tableau", "5 m autour de la scène", "Elle dépend du bâtiment"],
        answer: 0,
        expl: "La ZVR est une bande de 0,50 m autour des parties actives non protégées. Y pénétrer exige une habilitation avec symbole V (B0V, B2V...) et des mesures adaptées (protection isolante, VAT, consignes)."
      },
      {
        q: "Un câble est échauffé et une odeur anormale se dégage. Que fait le B0 ?",
        choices: ["Il coupe le disjoncteur dans le tableau", "Il répare l'isolation avec du ruban adhésif", "Il débranche la fiche et signale au chargé de travaux", "Il continue jusqu'à la fin du spectacle"],
        answer: 2,
        expl: "Si la fiche est accessible, l'exécutant peut débrancher (tâche élémentaire), puis il signale immédiatement le défaut au chargé de travaux. Il n'ouvre pas le tableau et ne répare jamais lui-même."
      },
      {
        q: "La VAT sert à :",
        choices: ["Vérifier l'Absence de Tension après séparation", "Mesurer la tension de la prise de scène", "Tester un disjoncteur différentiel", "Contrôler l'isolement d'une élingue"],
        answer: 0,
        expl: "La VAT (Vérification d'Absence de Tension) prouve qu'un circuit est bien hors tension après sa séparation. C'est la 4ᵉ étape de la consignation, réalisée avec un appareil contrôlé avant et après usage."
      },
      {
        q: "La consignation d'un circuit est réalisée par :",
        choices: ["Le B0 travailleur concerné", "Une personne habilitée (B2V, BR, BC)", "N'importe qui avec un VAT", "L'artiste sur scène"],
        answer: 1,
        expl: "La consignation (séparation, condamnation, identification, VAT, MALT/CC) est une opération réservée aux personnes habilitées correspondantes. Le B0 intervient ensuite sur un circuit déjà consigné."
      },
      {
        q: "Que signifie le symbole V dans B0V ?",
        choices: ["Vérification", "Voisinage", "Variable", "Vert"],
        answer: 1,
        expl: "Le V signifie « voisinage » : l'habilité peut travailler au voisinage de parties actives nues, en respectant la ZVR (0,50 m), les distances et les mesures de prévention adaptées."
      },
      {
        q: "À quelle fréquence le recyclage des habilitations électriques est-il recommandé ?",
        choices: ["Tous les ans", "Tous les 3 ans", "Tous les 10 ans", "Jamais, il est définitif"],
        answer: 1,
        expl: "La NF C 18-510 recommande un recyclage tous les 3 ans pour maintenir les connaissances à jour. L'employeur reste libre de réévaluer ou retirer une habilitation à tout moment."
      }
    ]
  },
  {
    id: "bs",
    icon: "⚡",
    title: "BS — Proximité des lignes aériennes",
    subtitle: "Limite de proximité, écrans, filets, guidage, signaleur",
    color: "#38bdf8",
    lessons: [
      {
        title: "Lignes aériennes et distances",
        figure: "bs-distances",
        body: [
          "Les <b>lignes aériennes</b> (BT ≤ 1000 V ou HTA 1 à 50 kV) sont souvent nues : le danger n'est pas seulement le contact, c'est aussi l'<b>amorçage à distance</b>.",
          "La <b>limite de proximité</b> est la <b>distance de sécurité</b> minimale d'approche. Elle dépend de la tension de la ligne et du type d'approche : personnes, objets conducteurs ou engins.",
          "En dessous de cette <b>limite</b>, des mesures préventives obligatoires s'appliquent : <b>écran rigide protecteur</b>, filets, <b>guidage</b>, signaleur et <b>balisage</b>. L'habilitation <b>BS</b> encadre ces interventions."
        ]
      },
      {
        title: "Mesures préventives près d'une ligne",
        figure: "bs-materiel",
        body: [
          "L'<b>écran rigide protecteur</b> est une protection isolante posée par des habilités de l'exploitant (B2V/BR). Filets et cônes complètent contre le contact accidentel.",
          "Le <b>guidage</b> : l'intervenant est <b>guidé par une personne au sol</b> qui surveille en permanence la distance. Le <b>balisage</b> délimite la zone de travaux.",
          "Un <b>signaleur</b> alerte en permanence sur la proximité de la ligne. Ces mesures sont cumulatives : aucune ne remplace le respect de la <b>limite de proximité</b>."
        ]
      },
      {
        title: "Délimiter la zone de travaux",
        figure: "bs-limites",
        body: [
          "La zone de travaux est délimitée par un <b>balisage</b> matériel (panneaux, bandes, filets) avec un plan de balisage affiché au chantier.",
          "Seuls les intervenants autorisés pénètrent la zone. Les charges et la hauteur des engins sont limitées : mât d'<b>éclairage</b>, flèche de grue, plateforme...",
          "Avant tout levage près d'une ligne aérienne, on vérifie la <b>limite de proximité</b> et, si besoin, on demande la mise hors tension ou la pose d'un <b>écran rigide protecteur</b> auprès de l'exploitant."
        ]
      },
      {
        title: "Accident : contact avec une ligne",
        figure: "bs-urgence",
        body: [
          "Si un engin touche une ligne : le conducteur <b>reste à l'intérieur</b> de la cabine, ne touche rien, et fait reculer la machine si possible sans toucher la ligne.",
          "En cas d'incendie ou de danger immédiat : <b>sauter loin, pieds joints</b>, sans toucher simultanément le sol et l'engin. Au sol, la <b>distance de sécurité</b> se respecte par petits pas joints (tension de pas).",
          "On alerte immédiatement les secours (18 / 112) et l'exploitant du réseau. On ne reprend les travaux qu'après autorisation expresse."
        ]
      }
    ],
    quiz: [
      {
        q: "L'habilitation BS concerne :",
        choices: ["La conduite de nacelles", "Les interventions à proximité des lignes aériennes", "La consignation HTA", "Le travail en zone ATEX"],
        answer: 1,
        expl: "Le BS est l'habilitation du chargé d'interventions générales à proximité des lignes aériennes : respect de la limite de proximité, balisage, écrans, filets, guidage et signaleur."
      },
      {
        q: "Qu'est-ce que la limite de proximité ?",
        choices: ["La distance minimale d'approche d'une ligne aérienne", "Le rayon de la scène", "La distance entre deux enceintes", "La longueur maximale d'une rallonge"],
        answer: 0,
        expl: "La limite de proximité est la distance minimale d'approche d'une ligne aérienne, fonction de sa tension et du type d'approche (personnes, objets, engins). Au-delà, des mesures préventives sont obligatoires."
      },
      {
        q: "Pourquoi un danger existe-t-il même sans toucher une ligne HTA ?",
        choices: ["À cause du bruit", "À cause de l'amorçage à distance", "À cause du vent", "À cause des vibrations"],
        answer: 1,
        expl: "Une ligne HTA nue peut provoquer un amorçage à distance : l'arc électrique jaillit vers un objet conducteur approchant, même sans contact. D'où des distances de sécurité importantes."
      },
      {
        q: "Qui pose l'écran rigide protecteur près d'une ligne ?",
        choices: ["Le B0 sur scène", "Des personnes habilitées de l'exploitant", "Le régisseur général seul", "Le conducteur de l'engin"],
        answer: 1,
        expl: "L'écran rigide protecteur est posé et retiré par des personnes habilitées de l'exploitant du réseau (B2V/BR), sur demande. Il ne s'improvise jamais avec du matériel de fortune."
      },
      {
        q: "Le guidage près d'une ligne consiste à :",
        choices: ["Guider le public vers les sorties", "Faire guider l'intervenant par une personne au sol qui surveille les distances", "Diriger le faisceau d'un projecteur", "Suivre le câble jusqu'au tableau"],
        answer: 1,
        expl: "Le guidage fait intervenir une personne guidée par une autre, placée au sol, qui veille en permanence au respect de la limite de proximité et alerte dès que la charge ou l'engin s'approche."
      },
      {
        q: "Un engin touche une ligne aérienne. Le conducteur doit :",
        choices: ["Sortir immédiatement du véhicule", "Rester à l'intérieur de la cabine, ne rien toucher", "Tirer le câble pour le détacher", "Monter sur le toit de l'engin"],
        answer: 1,
        expl: "La cabine est un cage faraday : le conducteur reste à l'intérieur sans toucher la structure. S'il doit sortir (incendie), il saute loin, pieds joints, sans toucher simultanément le sol et l'engin (tension de pas)."
      },
      {
        q: "La tension de pas se gère en s'éloignant :",
        choices: ["En courant normalement", "Par petits pas joints ou en sautant pieds joints", "En marchant à grandes enjambées", "En rampant"],
        answer: 1,
        expl: "Autour du point de chute au sol, la tension de pas décroît avec la distance. On s'éloigne par petits pas joints ou en sautant pieds joints pour éviter qu'un courant traverse le corps entre les deux pieds."
      },
      {
        q: "Le balisage d'une zone de travaux près d'une ligne sert à :",
        choices: ["Décorer le chantier", "Délimiter physiquement la zone et interdire l'accès aux non-autorisés", "Marquer les emplacements de parking", "Indiquer le chemin d'évacuation du public"],
        answer: 1,
        expl: "Le balisage matérialise la zone de travaux (panneaux, bandes, filets) avec un plan de balisage affiché. Il interdit l'accès aux personnes non autorisées et rappelle la limite de proximité."
      },
      {
        q: "Avant de lever un mât lumière près d'une ligne, on vérifie :",
        choices: ["La météo uniquement", "La limite de proximité et, si besoin, on sollicite l'exploitant (hors tension / écran)", "La couleur du câble", "La marque du mât"],
        answer: 1,
        expl: "On compare la hauteur et la portée du levage à la limite de proximité. Si elle ne peut pas être respectée, on demande à l'exploitant la mise hors tension ou la pose d'un écran rigide protecteur avant de travailler."
      },
      {
        q: "Une ligne aérienne BT est :",
        choices: ["Toujours sans danger car basse tension", "Dangereuse : contact ou amorçage possibles", "Hors du champ du BS", "Isolée par l'air uniquement"],
        answer: 1,
        expl: "Une ligne BT reste dangereuse : le contact direct provoque l'électrisation, et un conducteur peut s'y coincer. Les distances de sécurité s'appliquent aussi en BT, avec des valeurs adaptées à la tension."
      }
    ]
  },
  {
    id: "atex",
    icon: "💥",
    title: "ATEX — Zones explosives",
    subtitle: "Zonage 0/1/2 et 20/21/22, marquage Ex, comportement en zone",
    color: "#ef4444",
    lessons: [
      {
        title: "Qu'est-ce qu'une atmosphère explosive ?",
        figure: "atex-risques",
        body: [
          "Une <b>atmosphère explosive</b> (ATEX) est un mélange d'air avec des gaz, vapeurs ou <b>poussières</b> combustibles, qui peut s'enflammer sous l'effet d'une <b>étincelle</b>, d'une surface chaude ou d'une décharge statique.",
          "Le triangle du feu réunit trois ingrédients : combustible (gaz, vapeur, poussière), comburant (l'air) et énergie (source d'inflammation). Supprimer l'une des trois empêche l'explosion.",
          "En régie ou en scène, on en rencontre près de générateurs, de stockages de carburant, de machines à fumée mal utilisées ou en Coulisses techniques mal ventilées. L'employeur documente tout cela dans le <b>DRPCE</b>."
        ]
      },
      {
        title: "Le zonage ATEX",
        figure: "atex-zones",
        body: [
          "L'employeur classe les emplacements en <b>zones</b> : pour les gaz, <b>zone 0</b> (atmosphère explosive permanente), <b>zone 1</b> (occurrence probable en fonctionnement normal), <b>zone 2</b> (occurrence rare et brève).",
          "Pour les poussières, la même logique donne les zones <b>20, 21 et 22</b>.",
          "Le zonage détermine le matériel autorisé : <b>catégorie</b> 1 pour la zone 0, catégorie 2 pour la zone 1, catégorie 3 pour la zone 2. Plus la zone est dangereuse, plus le matériel doit être protégé."
        ]
      },
      {
        title: "Lire le marquage Ex",
        figure: "atex-egal",
        body: [
          "Un matériel certifié porte le <b>marquage Ex</b> : logo <b>CE</b> puis hexagone <b>Ex</b>, suivi d'un code comme <b>II 2 G Ex e IIC T4 Gb</b>.",
          "Lecture : II = atmosphères de surface (hors mines), 2 = <b>catégorie</b> (zone 1), G = gaz (D = poussières), Ex e = mode de protection, T4 = <b>classe de température</b> (135 °C max en service).",
          "Règle absolue : la classe de température du matériel doit être <b>inférieure</b> à la température d'auto-inflammation du gaz présent. Un matériel T3 dans une zone de gaz T2 est interdit."
        ]
      },
      {
        title: "Comportement en zone ATEX",
        figure: "atex-comportement",
        body: [
          "En zone, on consulte le <b>DRPCE</b> (document relatif à la protection contre les explosions) et le permis de travail avant toute intervention.",
          "Obligatoire : matériel certifié <b>Ex</b> adapté à la zone, <b>mise à la terre</b> et liaison équipotentielle pour éviter les charges statiques, <b>outillage anti-étincelles</b> (bronze).",
          "Interdit : téléphone non ATEX, ouverture ou réparation de matériel Ex sous tension, brossage sec qui génère des poussières, retrait d'un capot protecteur, flamme nue. L'<b>étincelle</b> est l'ennemie : tout ce qui peut en produire est maîtrisé."
        ]
      }
    ],
    quiz: [
      {
        q: "Que signifie ATEX ?",
        choices: ["Atmosphères explosives", "Attention aux extensions", "Atelier de tests électriques", "Autorisation de travaux extérieurs"],
        answer: 0,
        expl: "ATEX = ATmosphères EXplosives. Le terme désigne à la fois la réglementation (directives 1999/92/CE et 2014/34/UE) et les zones à risque d'explosion."
      },
      {
        q: "La zone 0 correspond à :",
        choices: ["Une absence de risque", "Une atmosphère explosive permanente ou de longue durée", "Une atmosphère explosive rare et brève", "Une zone hors réglementation"],
        answer: 1,
        expl: "La zone 0 est celle où une atmosphère explosive est présente en permanence, fréquemment ou de longues durées. Zone 1 = probable en fonctionnement normal ; zone 2 = rare et brève."
      },
      {
        q: "Pour les poussières, les zones sont numérotées :",
        choices: ["0, 1, 2", "20, 21, 22", "A, B, C", "1, 2, 3 uniquement"],
        answer: 1,
        expl: "Les atmosphères explosives de poussière utilisent les zones 20 (permanente), 21 (probable) et 22 (rare et brève), en miroir des zones 0/1/2 des gaz."
      },
      {
        q: "Le matériel de catégorie 2 ATEX est autorisé en :",
        choices: ["Zone 0", "Zone 1", "Zone 2 uniquement", "Toutes les zones"],
        answer: 1,
        expl: "Catégorie 1 = zone 0 ; catégorie 2 = zone 1 ; catégorie 3 = zone 2. Plus la zone est dangereuse, plus la catégorie de protection du matériel doit être élevée."
      },
      {
        q: "Le marquage II 2 G Ex e IIC T4 Gb signifie notamment :",
        choices: ["Matériel pour mines", "Catégorie 2, gaz, sécurité accrue, T4 = 135 °C max", "Matériel de catégorie 3 pour poussières", "Un matériel sans certification"],
        answer: 1,
        expl: "Lecture : II = surface, 2 = catégorie (zone 1), G = gaz, Ex e = sécurité accrue, IIC = groupe de gaz, T4 = classe de température (135 °C), Gb = niveau de protection."
      },
      {
        q: "La classe de température du matériel Ex doit être :",
        choices: ["La plus élevée possible", "Inférieure à la température d'auto-inflammation du gaz présent", "Supérieure à la température du gaz", "Sans importance"],
        answer: 1,
        expl: "Si la surface du matériel dépasse la température d'auto-inflammation du gaz ou de la poussière présente, elle déclenche l'explosion sans aucune étincelle."
      },
      {
        q: "Le DRPCE est :",
        choices: ["Un document relatif à la protection contre les explosions", "Un dispositif de reprise en charge électrique", "Un régime de protection contre les éclairs", "Un rapport de contrôle électrique"],
        answer: 0,
        expl: "Le DRPCE (document relatif à la protection contre les explosions) est établi par l'employeur : il recense les zones ATEX, les risques et les mesures de protection. On le consulte avant toute intervention."
      },
      {
        q: "Quel outillage utiliser en zone ATEX ?",
        choices: ["Des outils en acier trempé", "Un outillage anti-étincelles (par exemple en bronze)", "Un meuleuse ordinaire", "N'importe quel outil, tant qu'il est neuf"],
        answer: 1,
        expl: "L'outillage anti-étincelles (bronze, laiton) limite la production d'étincelles en cas de choc ou de frottement, source d'inflammation majeure en atmosphère explosive."
      },
      {
        q: "Pourquoi la mise à la terre est-elle cruciale en zone ATEX ?",
        choices: ["Pour économiser l'énergie", "Pour éviter l'accumulation de charges statiques qui créent des étincelles", "Pour améliorer le son", "Pour respecter la norme de couleur des câbles"],
        answer: 1,
        expl: "Les décharges électrostatiques sont une source d'inflammation classique : la mise à la terre et la liaison équipotentielle évacuent les charges avant qu'elles ne créent une étincelle."
      },
      {
        q: "L'habilitation / l'autorisation ATEX du travailleur est délivrée par :",
        choices: ["Le fabricant du matériel", "L'employeur", "Le préfet", "L'exploitant du réseau gazier"],
        answer: 1,
        expl: "Comme pour toutes les habilitations et autorisations de travail, c'est l'employeur qui délivre l'autorisation ATEX après formation, en s'appuyant sur le DRPCE de l'établissement."
      }
    ]
  },
  {
    id: "aipr",
    icon: "🚧",
    title: "AIPR — Réseaux enterrés et aériens",
    subtitle: "Catégories A/B/C, DT-DICT, détection, conduite en cas d'accident",
    color: "#22c55e",
    lessons: [
      {
        title: "L'AIPR et ses catégories",
        figure: "aipr-cats",
        body: [
          "L'<b>AIPR</b> (Autorisation d'Intervention à Proximité des <b>Réseaux</b>) est délivrée par l'<b>employeur</b> après une formation obligatoire. Elle est valable <b>5 ans</b>.",
          "Elle se décline en 3 <b>catégories</b> : <b>A</b> pour les concepteurs et encadrants (étudient le projet, établissent le <b>DT-DICT</b>), <b>B</b> pour les exécutants des travaux, <b>C</b> pour les autres intervenants (surveillance, contrôle, commercial).",
          "Un technicien de scène qui organise des festivals en extérieur et creuse pour passer des câbles est concerné : endommager un réseau expose à l'électrisation, à l'explosion et à la responsabilité de l'entreprise."
        ]
      },
      {
        title: "DT-DICT : déclarer avant de creuser",
        figure: "aipr-dtdict",
        body: [
          "Avant des travaux, la déclaration part via le <b>guichet unique</b> : <b>DT</b> (déclaration de travaux, délai ≥ 5 jours, pour des travaux urgents) ou <b>DICT</b> (déclaration d'intention de commencement de travaux, délai ≥ 10 jours, pour un projet).",
          "Les exploitants répondent avec les positions de leurs <b>réseaux</b> et leurs contraintes. Le document est <b>consultable au chantier</b> pendant toute la durée des travaux.",
          "Le dossier de consultation des entreprises (DCE) complète pour l'encadrement : il intègre les contraintes réseau dès la conception du projet (scène, chapiteau, alimentation)."
        ]
      },
      {
        title: "Détection et techniques préventives",
        figure: "aipr-travaux",
        body: [
          "La <b>détection</b> précise la position des réseaux : plans de la DICT, géoradar, sondages de contrôle. On creuse ensuite <b>à la main</b> à proximité du réseau.",
          "Les <b>dégagements mécaniques</b> sont interdits à moins de 0,50 m d'un réseau : on utilise pelle, barre à mine ou aspirateur.",
          "Techniques préventives : dérogation encadrée, protection rigide du réseau, mise en <b>hystérésis</b> du repérage... En cas de doute, on arrête et on demande à l'exploitant."
        ]
      },
      {
        title: "Accident : réseau endommagé",
        figure: "aipr-accident",
        body: [
          "Si un <b>réseau</b> est touché : on <b>arrête</b> immédiatement toute activité et tout engin qui pourrait créer une <b>étincelle</b>, on <b>alerte</b> l'exploitant du réseau et le responsable du chantier.",
          "On <b>protège</b> : balisage de la zone, éloignement du public, pas de téléphone en zone à risque gaz. En cas de odeur de gaz, on ne déclenche rien d'électrique.",
          "On ne <b>rebouche jamais</b> avant l'autorisation de l'exploitant : la fouille doit rester visible pour expertise, et un rapport d'incident est complété."
        ]
      }
    ],
    quiz: [
      {
        q: "Que signifie AIPR ?",
        choices: ["Autorisation d'Intervention à Proximité des Réseaux", "Attestation d'Inspection des Postes de Régie", "Autorisation d'Installation de Prises de Répartition", "Assurance Intérimaire des Professions du Spectacle"],
        answer: 0,
        expl: "L'AIPR est l'Autorisation d'Intervention à Proximité des Réseaux, délivrée par l'employeur après formation obligatoire, valable 5 ans, en catégories A, B ou C."
      },
      {
        q: "Quelle catégorie AIPR pour un exécutant qui réalise les travaux ?",
        choices: ["Catégorie A", "Catégorie B", "Catégorie C", "Aucune catégorie"],
        answer: 1,
        expl: "Catégorie A : concepteurs et encadrants (étude, DT-DICT, DCE) ; catégorie B : exécutants des travaux ; catégorie C : autres intervenants (surveillance, contrôle, commercial)."
      },
      {
        q: "L'AIPR est valable :",
        choices: ["1 an", "3 ans", "5 ans", "10 ans"],
        answer: 2,
        expl: "L'autorisation AIPR est délivrée par l'employeur pour 5 ans, après la formation dédiée. Elle reste spécifique à l'entreprise qui l'a délivrée."
      },
      {
        q: "Le délai minimal d'une DICT (projet de travaux) avant le début des travaux est :",
        choices: ["5 jours", "10 jours", "30 jours", "48 heures"],
        answer: 1,
        expl: "Une DICT pour un projet de travaux doit être envoyée au moins 10 jours avant le début des travaux ; une DT (travaux urgents) au moins 5 jours avant. Les deux passent par le guichet unique."
      },
      {
        q: "Le guichet unique sert à :",
        choices: ["Déclarer le projet et le transmettre aux exploitants de réseaux", "Payer les permis de construire", "Réserver la salle de spectacle", "Demander l'habilitation électrique"],
        answer: 0,
        expl: "Le guichet unique (réseaux.gouv.fr) reçoit DT et DICT, les distribue aux exploitants de réseaux concernés et centralise leurs réponses avec les positions et contraintes de leurs réseaux."
      },
      {
        q: "À quelle distance minimale d'un réseau un dégagement mécanique est-il interdit ?",
        choices: ["0,10 m", "0,50 m", "2 m", "5 m"],
        answer: 1,
        expl: "Aucun dégagement mécanique à moins de 0,50 m d'un réseau : on utilise la pelle, la barre à mine ou l'aspirateur, après détection (plans de la DICT, géoradar, sondages)."
      },
      {
        q: "Avant de creuser à proximité d'un réseau, on réalise :",
        choices: ["Une détection : plans de la DICT, géoradar, sondages", "Un devis de ciment", "Une déclaration de fin de travaux", "Un essai de charge"],
        answer: 0,
        expl: "La détection (plans de la DICT, géoradar, sondages de contrôle) localise précisément les réseaux avant la fouille. On creuse ensuite à la main à proximité du réseau."
      },
      {
        q: "Vous endommagez une canalisation de gaz. Premier réflexe :",
        choices: ["Reboucher immédiatement la fouille", "Arrêter toute activité et tout ce qui pourrait créer une étincelle, puis alerter l'exploitant", "Rincer à l'eau", "Continuer les travaux en écartant le tuyau"],
        answer: 1,
        expl: "On arrête toute activité et toute source d'étincelle, on alerte l'exploitant du réseau et le responsable du chantier, on balise et on éloigne le public. On ne rebouche jamais avant l'autorisation de l'exploitant."
      },
      {
        q: "Le dossier consultable au chantier pendant les travaux est :",
        choices: ["La DICT, avec les positions et contraintes des réseaux", "Le contrat de location du chapiteau", "Le plan de feu", "La fiche technique des projecteurs"],
        answer: 0,
        expl: "La DICT (et sa réponse des exploitants) doit être consultable en permanence au chantier : elle contient les positions exactes des réseaux et les contraintes à respecter."
      },
      {
        q: "Pour un festival en extérieur, l'AIPR concerne :",
        choices: ["Uniquement les gros chantiers de BTP", "Toute intervention à proximité de réseaux, y compris les scènes temporaires", "Seulement les réseaux de fibre optique", "Seulement les réseaux sous chaussée"],
        answer: 1,
        expl: "L'AIPR s'applique à toute intervention à proximité des réseaux (enterrés ou aériens), y compris la préparation d'un festival : tranchées pour câbles, ancrages, plateformes, alimentation temporaire."
      }
    ]
  }
];
