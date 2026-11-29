/* =====================================================================
   FormaWorkbench — Contenu pédagogique
   Maîtriser Wireless Workbench (Shure) : inventaire, scan RF,
   coordination des fréquences, monitoring.
   Support indépendant — WWB est un logiciel gratuit édité par Shure.
   ===================================================================== */

const MODULES = [
  {
    id: "decouverte",
    icon: "📡",
    title: "Prise en main de WWB",
    subtitle: "Le logiciel, le réseau, l'inventaire et les espaces de travail",
    color: "#38bdf8",
    lessons: [
      {
        title: "Wireless Workbench, c'est quoi ?",
        figure: "ww-presentation",
        body: [
          "<b>Wireless Workbench</b> (WWB) est le logiciel <b>gratuit</b> édité par Shure pour gérer les systèmes HF sans fil : coordination des <b>fréquences</b>, inventaire du parc, <b>monitoring</b> temps réel et déploiement des réglages.",
          "Il pilote à distance les appareils Shure connectés au réseau : récepteurs SLX-D, ULX-D, QLX-D, Axient, systèmes in-ear PSM. On branche, WWB découvre, on pilote.",
          "Sans WWB, coordonner 20 canaux HF à la main demande des calculs d'intermodulation longs et risqués. Avec WWB, le calcul est automatique et documenté.",
          "Ce que WWB ne fait pas : il ne remplace ni les antennes bien placées, ni un scan réaliste, ni des oreilles attentives. C'est un outil de préparation et de surveillance, pas une baguette magique.",
          "À retenir : un show HF moderne (10, 20, 40 canaux) se prépare dans WWB — la face avant du récepteur ne sert plus qu'aux vérifications."
        ]
      },
      {
        title: "Installer et connecter les appareils",
        figure: "ww-reseau",
        body: [
          "WWB s'installe sur <b>PC ou Mac</b> (téléchargement gratuit sur shure.com). Les appareils se connectent par <b>câble Ethernet</b> : récepteurs reliés à un <b>switch</b>, switch relié à l'ordinateur.",
          "Un switch <b>PoE</b> alimente en plus les appareils par le câble réseau : un seul câble par récepteur, un rack propre, moins de blocs secteur.",
          "Au lancement, WWB <b>découvre automatiquement</b> les appareils présents sur le réseau : chacun apparaît avec son modèle et son état. Un appareil qui n'apparaît pas = problème de câble, de port ou d'adresse réseau.",
          "Bonne pratique réseau : un réseau dédié à la HF (pas partagé avec la vidéo ou l'accueil), des adresses IP organisées, et un switch de qualité. Le réseau HF est critique : c'est lui qui porte le déploiement et le monitoring.",
          "Ordre de branchement : le switch d'abord, les récepteurs ensuite, WWB en dernier — et on vérifie que chaque récepteur répond avant de coordonner."
        ]
      },
      {
        title: "Construire l'inventaire",
        figure: "ww-inventaire",
        body: [
          "L'<b>inventaire</b> (Inventory) liste chaque appareil du parc : modèle, n° de série, <b>accès</b> (la bande de fréquences dans laquelle il fonctionne), emplacement et état.",
          "Chaque appareil ajouté définit des <b>canaux</b> : un récepteur SLX-D4Q+ porte 4 canaux, un micro main SLXD2/SM58 un seul, un émetteur P10T+ deux canaux in-ear.",
          "Renseigner l'<b>emplacement</b> (scène, régie, retours, loges) permet de filtrer l'inventaire pendant le show : on retrouve un canal en deux clics.",
          "Un inventaire à jour se prépare <b>avant</b> d'arriver sur site : on sait combien de canaux coordonner, sur quelles bandes, et on repère le matériel manquant ou en panne.",
          "Astuce : sauvegarder l'inventaire type de la structure (fichiers .wwb). Le show suivant repart du parc déjà documenté."
        ]
      },
      {
        title: "Les espaces de travail",
        figure: "ww-interface",
        body: [
          "WWB s'organise en <b>espaces de travail</b> (workspaces) : <b>Inventory</b> pour le parc, <b>Coordination</b> pour le calcul des fréquences, <b>Monitor</b> pour le suivi temps réel.",
          "Les <b>Show Modes</b> séparent le travail de préparation du spectacle proprement dit : en mode show, l'interface se verrouille sur le monitoring — plus de manœuvre accidentelle.",
          "Chaque espace se compose librement : fenêtres, colonnes, filtres, vues par emplacement. Chacun organise son poste selon sa méthode.",
          "Les colonnes à activer dès le départ : fréquence, niveau RF, niveau audio, batterie, emplacement. Ce sont les cinq informations qui pilotent une régie HF.",
          "Pensez aux <b>sauvegardes</b> : une coordination sauvegardée (.wwb) se recharge telle quelle pour la date suivante."
        ]
      }
    ],
    quiz: [
      { q: "Wireless Workbench (WWB) est…", choices: ["Un logiciel payant de gestion lumière", "Un logiciel gratuit de Shure pour gérer les systèmes HF", "Une application sur les récepteurs uniquement", "Un analyseur de spectre matériel"], answer: 1, expl: "WWB est un logiciel GRATUIT édité par Shure, installé sur PC ou Mac. Il pilote les systèmes HF Shure par le réseau : coordination des fréquences, inventaire, monitoring. Ce n'est pas un matériel, et il ne gère pas la lumière." },
      { q: "Les appareils se connectent à WWB via…", choices: ["Le câble USB", "Le Bluetooth", "Un réseau Ethernet (switch)", "Le Wi-Fi du micro"], answer: 2, expl: "Les récepteurs Shure se branchent au réseau Ethernet (via un switch, souvent PoE), relié au PC qui fait tourner WWB. WWB découvre automatiquement les appareils présents sur ce réseau. Ni USB, ni Bluetooth, ni Wi-Fi du micro." },
      { q: "À quoi sert un switch PoE dans un rack HF ?", choices: ["À amplifier le signal audio", "À transporter données ET alimentation dans le même câble", "À convertir le HF en Dante", "À stocker les sauvegardes"], answer: 1, expl: "Le PoE (Power over Ethernet) transporte l'alimentation et les données dans un seul câble : chaque récepteur ou antenne active n'a besoin que de son câble réseau. Attention au budget de puissance du switch." },
      { q: "La première étape pour préparer un show dans WWB est…", choices: ["Déployer des fréquences", "Construire l'inventaire du parc", "Régler le squelch", "Faire le walk test"], answer: 1, expl: "On commence par l'inventaire : chaque appareil (modèle, n° de série, accès/bande, emplacement) est documenté. Sans inventaire complet, impossible de savoir combien de canaux coordonner. Déployer vient en dernier." },
      { q: "Quels systèmes WWB peut-il piloter directement ?", choices: ["Tous les HF du marché", "Les systèmes Shure connectés au réseau (SLX-D, ULX-D, QLX-D, Axient, PSM…)", "Uniquement les micros filaires", "Les systèmes en 2,4 GHz uniquement"], answer: 1, expl: "WWB pilote les équipements Shure connectés au réseau : SLX-D, ULX-D, QLX-D, Axient, PSM… Les HF d'autres marques ne sont pas pilotés par WWB : leurs fréquences se gèrent manuellement, en tenant compte des mêmes règles de compatibilité." },
      { q: "Un récepteur SLX-D4Q+ compte combien de canaux HF ?", choices: ["1", "2", "4", "8"], answer: 2, expl: "Le SLX-D4Q+ est un récepteur QUADRUPLE : 4 canaux dans un châssis. Un micro main SLXD2 compte 1 canal, un émetteur stéréo P10T+ (in-ear) 2 canaux. Chaque canal = une fréquence à coordonner." },
      { q: "Pourquoi renseigner l'emplacement (scène, régie, retours) dans l'inventaire ?", choices: ["Pour la facturation", "Pour filtrer et retrouver un canal rapidement pendant le show", "Pour calculer la portée", "Pour activer le PoE"], answer: 1, expl: "L'emplacement permet de filtrer l'inventaire : en pleine représentation, on retrouve les canaux de la scène ou des retours en deux clics. C'est aussi une aide précieuse pour documenter le patch." },
      { q: "Un espace de travail (workspace) dans WWB est…", choices: ["Un dossier de sauvegarde", "Une disposition de fenêtres et de colonnes dédiée à une tâche", "Une fréquence réservée", "Un mot de passe"], answer: 1, expl: "Un workspace = une composition de fenêtres et de colonnes pour une tâche : Inventory, Coordination, Monitor… Chacun organise son poste selon sa méthode, et les Show Modes verrouillent l'interface pendant le spectacle." },
      { q: "Un récepteur branché au réseau n'apparaît pas dans WWB. Que vérifier en premier ?", choices: ["La batterie du micro", "Le câble réseau, le port du switch et la configuration IP", "Le squelch", "La sortie XLR"], answer: 1, expl: "Un appareil invisible est d'abord un problème réseau : câble, port, adresse IP, VLAN. On vérifie la chaîne Ethernet (et les témoins de lien) avant de suspecter l'appareil lui-même." },
      { q: "Quand ajoute-t-on les appareils à l'inventaire ?", choices: ["Pendant le concert", "De préférence avant d'arriver sur site, à partir du parc de la structure", "Après le déploiement", "Jamais, WWB le fait seul"], answer: 1, expl: "L'inventaire se prépare avant d'arriver : on sait combien de canaux coordonner et sur quelles bandes. Sur place, il ne reste qu'à vérifier que tout est présent, connecté et à jour (firmware, batteries)." }
    ]
  },

  {
    id: "coordination",
    icon: "📶",
    title: "Coordination RF et show",
    subtitle: "Scan, intermodulation, fréquences compatibles, déploiement, monitoring",
    color: "#a855f7",
    lessons: [
      {
        title: "Scanner l'environnement RF",
        figure: "ww-scan",
        body: [
          "Avant de choisir des fréquences, il faut savoir ce qui est déjà pris : le <b>scan RF</b> balaie la bande (UHF 470–694 MHz en France) avec le matériel connecté et enregistre le spectre réel du lieu.",
          "Les <b>canaux TV</b> occupent l'UHF avec des puissances énormes : WWB les exclut automatiquement grâce à sa base de données par localisation — à mettre à jour avant chaque tournée.",
          "Le scan se fait <b>sur place, avec le plateau monté</b> : structures métalliques, LED, écrans et même le public modifient le spectre. Un scan fait à vide dans une salle vide ment sur les conditions réelles.",
          "Plusieurs scans se cumulent (matin/soir, salle pleine/vide) : WWB conserve les <b>pics</b> de chaque scan pour ne garder aucune zone risquée.",
          "Règle : pas de scan fiable = pas de coordination fiable. Le scan est la matière première de tout le reste."
        ]
      },
      {
        title: "Comprendre l'intermodulation",
        figure: "ww-imd",
        body: [
          "Deux porteuses qui traversent un étage électronique <b>non linéaire</b> (émetteur, entrée RF) se mélangent et créent des <b>produits d'intermodulation</b> : des fréquences fantômes.",
          "Les produits de 3ᵉ ordre sont les plus gênants : <b>2f₁−f₂</b> et <b>2f₂−f₁</b>, proches des porteuses d'origine donc difficiles à filtrer. Si l'un tombe sur un canal, on entend grésillements et souffle.",
          "Le problème croît très vite : 10 canaux génèrent déjà des centaines de produits. Les espacer « à l'oreille » ne suffit plus — c'est un calcul.",
          "Autres sources d'intermodulation : émetteurs trop proches des antennes (surcharge), antennes mal implantées, amplificateurs saturés.",
          "C'est précisément le travail de WWB : calculer les jeux de fréquences dont les produits d'intermodulation ne tombent sur aucun canal utilisé."
        ]
      },
      {
        title: "Calculer et déployer la coordination",
        figure: "ww-coordination",
        body: [
          "<b>Calculate Compatibility</b> prend en entrée le scan, les <b>canaux TV</b>, les appareils de l'inventaire et les exclusions, puis propose des <b>fréquences compatibles</b> : chaque canal fonctionne sans perturber ni subir les autres.",
          "On choisit le nombre de canaux à coordonner et les marges de sécurité. Un jeu « serré au maximum » laisse au show ; un jeu avec marges absorbe les aléas du terrain.",
          "Le <b>déploiement</b> (Deploy) envoie les fréquences vers les récepteurs via le réseau, puis vers les émetteurs synchronisés. WWB vérifie que chaque canal applique bien sa fréquence.",
          "On déploie <b>avant</b> le show : une fréquence changée en pleine représentation coupe le canal le temps de la synchronisation.",
          "Après déploiement : vérification des niveaux RF de chaque canal, puis <b>walk test</b>. La coordination n'est terminée que validée sur le terrain."
        ]
      },
      {
        title: "Monitoring, walk test et Show Mode",
        figure: "ww-monitor",
        body: [
          "Pendant le show, le <b>Monitor</b> affiche en direct chaque canal : <b>niveau RF</b> reçu, niveau audio, <b>batterie</b> (charge et temps restant), connexion réseau.",
          "Les alertes remontent avant la panne : <b>batterie faible</b>, chute de RF, <b>perte de diversité</b>. On agit au changement de plateau, pas pendant le solo.",
          "Le <b>walk test</b> circule avec un émetteur dans toute la salle (scène, coulisses, loges) : on vérifie qu'aucune zone ne descend vers le seuil de <b>squelch</b> et qu'aucune interférence n'apparaît.",
          "Le <b>gain RF</b> se règle au plus bas niveau qui garantit un signal confortable partout : trop de gain augmente les risques d'intermodulation et de surcharge.",
          "Le <b>Show Mode</b> verrouille l'interface sur le monitoring : plus de modification accidentelle pendant la représentation. Les sauvegardes .wwb rechargent la coordination au show suivant."
        ]
      }
    ],
    quiz: [
      { q: "Pourquoi réaliser le scan RF sur place, avec le plateau monté ?", choices: ["Pour gagner du temps au déchargement", "Parce que le décor, les structures et le public modifient le spectre réel", "Parce que WWB refuse les scans externes", "Pour tester les batteries"], answer: 1, expl: "Le spectre vu par les récepteurs dépend du lieu et du moment : structures métalliques, LED, écrans et public changent la réception. Un scan fait dans une salle vide ou ailleurs ne reflète pas les conditions réelles du show." },
      { q: "L'intermodulation est créée par…", choices: ["Le mélange non linéaire de plusieurs porteuses", "Des batteries faibles", "Un câble XLR trop long", "Le mode Show"], answer: 0, expl: "Quand plusieurs porteuses traversent des étages non linéaires (émetteurs, entrées RF), elles se mélangent et créent des produits parasites (2f₁−f₂, 2f₂−f₁…). Ces fréquences fantômes peuvent tomber sur un canal utilisé : grésillements garantis." },
      { q: "Le produit 2f₁−f₂ est…", choices: ["Une harmonique de f₁", "Un produit d'intermodulation de 3ᵉ ordre", "La fréquence image de f₂", "Un canal TV"], answer: 1, expl: "2f₁−f₂ (et 2f₂−f₁) sont des produits d'intermodulation de 3ᵉ ordre : les plus dangereux car proches des porteuses d'origine, donc difficiles à filtrer. S'ils tombent sur un canal, on entend une interférence." },
      { q: "Que fait Calculate Compatibility ?", choices: ["Il augmente la puissance des émetteurs", "Il calcule des jeux de fréquences sans interférence mutuelle", "Il répare les récepteurs", "Il mesure l'autonomie des batteries"], answer: 1, expl: "Calculate Compatibility trouve des jeux de fréquences compatibles : chaque canal fonctionne sans perturber ni subir les autres (porteuses et produits d'intermodulation), en tenant compte du scan, des canaux TV et des marges." },
      { q: "Pourquoi exclure les canaux TV de la coordination ?", choices: ["Parce que la TV est en stéréo", "Parce que les émetteurs TV occupent l'UHF avec des puissances très supérieures aux micros", "Parce que la TV utilise le PoE", "Parce que les TV émettent en 2,4 GHz"], answer: 1, expl: "Les émetteurs TV hertziens émettent en UHF avec des puissances de l'ordre du kilowatt : aucun micro ne peut cohabiter sur leur canal. WWB intègre une base de données TV par localisation et exclut ces zones automatiquement." },
      { q: "Déployer (Deploy) signifie…", choices: ["Envoyer les fréquences calculées vers les appareils", "Déplier les antennes", "Répartir les câbles au sol", "Ouvrir le show mode"], answer: 0, expl: "Le déploiement envoie les fréquences calculées vers les récepteurs (par le réseau) puis vers les émetteurs synchronisés. WWB vérifie l'application sur chaque canal. On déploie avant le show, jamais pendant." },
      { q: "Que surveille le Monitor pendant le show ?", choices: ["Uniquement l'audio", "Niveau RF, niveau audio, batteries et réseau en temps réel", "La température du switch", "Le débit Internet"], answer: 1, expl: "Le Monitor affiche en direct : niveau RF reçu, niveau audio, état des batteries (charge, temps restant) et connexion réseau — avec des alertes (batterie faible, chute RF, perte de diversité) pour agir au bon moment." },
      { q: "À quoi sert le Show Mode ?", choices: ["À éteindre les écrans", "À verrouiller l'interface sur le monitoring pendant le spectacle", "À passer les fréquences en 2,4 GHz", "À éteindre les émetteurs entre deux plateaux"], answer: 1, expl: "Le Show Mode simplifie et verrouille l'interface de WWB pendant la représentation : plus de modification accidentelle de fréquences, un écran centré sur le monitoring et les alertes." },
      { q: "Le walk test consiste à…", choices: ["Tester les câbles XLR un par un", "Circuler dans toute la salle avec un émetteur pour valider la couverture", "Marcher sur scène pendant le show", "Réarmer le squelch"], answer: 1, expl: "Le walk test : on parcourt scène, coulisses, loges avec un émetteur allumé pendant que le Monitor enregistre le niveau RF. On valide qu'aucune zone de jeu ne descend vers le seuil de squelch ni ne subit d'interférence." },
      { q: "Quand déploie-t-on les fréquences ?", choices: ["Pendant le show, canal par canal", "Après le show", "Avant le show, après coordination et vérification", "Jamais, les appareils se synchronisent seuls"], answer: 2, expl: "Le déploiement se fait avant le show : coordonner, déployer, vérifier les niveaux RF, walk test — le tout terminé avant l'arrivée du public. Une fréquence changée en pleine représentation coupe le canal le temps de la synchro." }
    ]
  },

  {
    id: "materiel",
    icon: "📻",
    title: "Parc HF : gammes et antennes",
    subtitle: "Gammes Shure, antennes, coupleurs et rack",
    color: "#f59e0b",
    lessons: [
      {
        title: "Les gammes Shure, du SLX-D \u00e0 l'Axient",
        figure: "ww-gammes",
        body: [
          "Shure propose plusieurs gammes HF num\u00e9riques : <b>SLX-D</b> (entr\u00e9e de gamme, id\u00e9ale jusqu'\u00e0 une trentaine de canaux par bande), <b>QLX-D</b>, <b>ULX-D</b> (r\u00e9cepteurs dual et quad, haute densit\u00e9) et <b>Axient</b> Digital (haut de gamme).",
          "<b>Axient</b> Digital apporte la redondance : frequency diversity (deux porteuses simultan\u00e9es, bascule sans coupure) et Spectrum Manager (scanner d\u00e9di\u00e9). Pour les grandes productions \u00e0 30\u2013100 canaux, c'est la r\u00e9f\u00e9rence.",
          "C\u00f4t\u00e9 retours, les syst\u00e8mes <b>in-ear</b> PSM1000+ (\u00e9metteur P10T+, r\u00e9cepteurs P10R+) se coordonnent dans WWB comme les micros : leurs canaux comptent au m\u00eame titre.",
          "Le choix de gamme d\u00e9pend du nombre de canaux, du budget et du niveau de s\u00e9curit\u00e9 requis : un plateau TV, un festival et un th\u00e9\u00e2tre n'exigent pas la m\u00eame redondance.",
          "Toutes ces gammes se pilotent dans WWB : m\u00eame m\u00e9thode de pr\u00e9paration, m\u00eame inventaire, m\u00eame coordination."
        ]
      },
      {
        title: "Les antennes : types et placement",
        figure: "ww-antennes",
        body: [
          "Trois types d'antennes dominent : la <b>antenne directionnelle</b> (log-p\u00e9riodique, qui vise la zone de jeu et rejette les c\u00f4t\u00e9s), l'<b>antenne h\u00e9lice</b> (polarisation circulaire, haut gain, rejette les r\u00e9flexions) et l'omnidirectionnelle (couvre tout autour, port\u00e9e r\u00e9duite).",
          "Le placement fait plus que le mat\u00e9riel : vue directe vers les artistes, en hauteur, \u00e0 3\u201310 m du plateau, jamais dans le rack m\u00e9tallique ni derri\u00e8re un d\u00e9cor m\u00e9tallique.",
          "Deux antennes suffisent \u00e0 un r\u00e9cepteur diversity (A et B) : on les espace et on les oriente pour couvrir toute la zone de jeu.",
          "Pr\u00e8s des \u00e9crans LED, des variateurs et des alimentations de puissance, le bruit RF augmente : on \u00e9loigne les antennes de ces sources.",
          "Apr\u00e8s implantation : v\u00e9rification des niveaux RF dans le Monitor, puis walk test pour valider toute la zone de jeu."
        ]
      },
      {
        title: "Coupleurs et distribution RF",
        figure: "ww-coupleurs",
        body: [
          "Un <b>coupleur</b> d'antennes partage deux antennes entre tous les r\u00e9cepteurs d'un rack : chaque r\u00e9cepteur re\u00e7oit A et B sans antennes propres.",
          "Avantages : moins de c\u00e2bles, niveau RF homog\u00e8ne, alimentation centralis\u00e9e \u2014 et surtout un spectre d'entr\u00e9e propre pour tous les r\u00e9cepteurs.",
          "Le coupleur est <b>actif</b> (amplificateur-distributeur) : un simple r\u00e9partiteur passif divise le niveau et d\u00e9grade le bruit.",
          "Avec des coupleurs, deux antennes bien plac\u00e9es alimentent 8, 16 r\u00e9cepteurs et plus : c'est l'architecture standard des r\u00e9gies HF en rack.",
          "Attention aux c\u00e2bles d'antennes : courts, de qualit\u00e9 (perte minimale en UHF), jamais enroul\u00e9s derri\u00e8re le rack."
        ]
      },
      {
        title: "Organiser le rack HF",
        figure: "ww-rack",
        body: [
          "Un rack HF se lit de haut en bas : <b>distribution secteur</b> (prot\u00e9g\u00e9e par onduleur), <b>switch PoE</b> (r\u00e9seau vers WWB), <b>coupleur</b> en t\u00eate, puis les r\u00e9cepteurs.",
          "Le switch PoE connecte tous les r\u00e9cepteurs \u00e0 WWB et alimente les antennes actives : un seul c\u00e2ble par appareil.",
          "Les antennes restent <b>hors du rack</b>, mont\u00e9es en hauteur et orient\u00e9es : le m\u00e9tal du rack masque le signal UHF.",
          "Tout est <b>rep\u00e9r\u00e9</b> : c\u00e2bles num\u00e9rot\u00e9s, r\u00e9cepteurs \u00e9tiquet\u00e9s (canal, artiste, emplacement) \u2014 en pleine repr\u00e9sentation, on remplace un \u00e9metteur en quelques secondes.",
          "Le rack se pr\u00e9pare \u00e0 chaud en salle : brancher, d\u00e9couvrir dans WWB, coordonner, d\u00e9ployer, walk test \u2014 dans cet ordre."
        ]
      }
    ],
    quiz: [
      { q: "Quelle gamme Shure choisir pour 50 canaux avec redondance de fr\u00e9quence ?", choices: ["SLX-D", "QLX-D", "Axient Digital", "PSM1000+"], answer: 2, expl: "Axient Digital est la gamme haut de gamme : forte densit\u00e9 de canaux, frequency diversity (deux porteuses simultan\u00e9es, bascule sans coupure) et Spectrum Manager. Les grandes productions \u00e0 30\u2013100 canaux l'utilisent." },
      { q: "La gamme SLX-D convient \u00e0…", choices: ["Uniquement \u00e0 l'ext\u00e9rieur", "Les configurations num\u00e9riques compactes (entr\u00e9e de gamme)", "Uniquement aux in-ear", "La diffusion TV"], answer: 1, expl: "SLX-D est la gamme num\u00e9rique d'entr\u00e9e de gamme de Shure : parfaite pour les configurations compactes (r\u00e9unions, petites sc\u00e8nes, \u00e9coles). Elle se pilote aussi dans WWB par le r\u00e9seau." },
      { q: "Pour viser la sc\u00e8ne depuis la r\u00e9gie en rejetant les signaux des c\u00f4t\u00e9s, on utilise…", choices: ["Une antenne omnidirectionnelle", "Une antenne directionnelle (log-p\u00e9riodique)", "Une antenne h\u00e9lice", "L'antenne fouet du r\u00e9cepteur"], answer: 1, expl: "L'antenne directionnelle (log-p\u00e9riodique) concentre la r\u00e9ception vers la zone de jeu et rejette les c\u00f4t\u00e9s : moins de parasites capt\u00e9s dans la salle. L'omni couvre tout autour (port\u00e9e r\u00e9duite), l'h\u00e9lice est sp\u00e9cialis\u00e9e anti-r\u00e9flexions." },
      { q: "La sp\u00e9cialit\u00e9 de l'antenne h\u00e9lice (polarisation circulaire) est…", choices: ["Couvrir 360\u00b0", "Rester insensible \u00e0 l'angle du bodypack et rejeter les r\u00e9flexions", "Alimenter les r\u00e9cepteurs", "Scanner le spectre"], answer: 1, expl: "En polarisation circulaire, l'antenne h\u00e9lice re\u00e7oit quelle que soit l'orientation du micro ou du bodypack, et rejette les ondes r\u00e9fl\u00e9chies (polarisation invers\u00e9e) : id\u00e9ale dans les salles tr\u00e8s r\u00e9verb\u00e9rantes." },
      { q: "\u00c0 quoi sert un coupleur d'antennes en r\u00e9gie HF ?", choices: ["\u00c0 amplifier le signal audio", "\u00c0 partager deux antennes entre tous les r\u00e9cepteurs du rack", "\u00c0 changer les fr\u00e9quences automatiquement", "\u00c0 recharger les batteries"], answer: 1, expl: "Le coupleur (distributeur actif d'antennes) alimente tous les r\u00e9cepteurs du rack depuis deux antennes communes : moins de c\u00e2bles, niveau RF homog\u00e8ne, spectre propre. Un r\u00e9partiteur passif n'en est pas un : il divise le niveau et d\u00e9grade le bruit." },
      { q: "O\u00f9 place-t-on les antennes de r\u00e9ception ?", choices: ["Dans le rack, au-dessus des r\u00e9cepteurs", "En hauteur, avec vue directe sur la zone de jeu, \u00e0 3\u201310 m du plateau", "Au sol derri\u00e8re la console", "Contre le mur m\u00e9tallique"], answer: 1, expl: "R\u00e8gles de placement : vue directe vers les artistes, en hauteur, \u00e0 3\u201310 m du plateau, loin des racks m\u00e9talliques et des d\u00e9cors m\u00e9talliques. Le m\u00e9tal masque le signal UHF." },
      { q: "Pourquoi les antennes restent-elles hors du rack ?", choices: ["Pour l'esth\u00e9tique", "Parce que le m\u00e9tal du rack masque et att\u00e9nue le signal UHF", "Pour \u00e9conomiser les c\u00e2bles", "Parce que le PoE les chauffe"], answer: 1, expl: "Le rack est m\u00e9tallique : une antenne \u00e0 l'int\u00e9rieur re\u00e7oit un signal fortement att\u00e9nu\u00e9 et parasit\u00e9 par les convertisseurs et alimentations du rack. Les antennes se montent dehors, en hauteur, orient\u00e9es." },
      { q: "Les syst\u00e8mes PSM1000+ sont…", choices: ["Des micros main", "Des syst\u00e8mes in-ear (\u00e9metteur P10T+, r\u00e9cepteurs P10R+)", "Des coupleurs d'antennes", "Des scanners de spectre"], answer: 1, expl: "PSM1000+ est la gamme de retours in-ear de Shure : \u00e9metteur P10T+ et r\u00e9cepteurs bodypack P10R+. Leurs canaux se coordonnent dans WWB comme ceux des micros." },
      { q: "Dans un rack HF bien organis\u00e9, l'ordre du haut vers le bas est…", choices: ["R\u00e9cepteurs, coupleur, switch, distribution", "Distribution secteur, switch PoE, coupleur, r\u00e9cepteurs", "Coupleur, distribution, r\u00e9cepteurs, switch", "L'ordre n'a pas d'importance"], answer: 1, expl: "Ordre classique : distribution secteur (prot\u00e9g\u00e9e) en haut, switch PoE, coupleur en t\u00eate des r\u00e9cepteurs (c\u00e2bles courts), puis les r\u00e9cepteurs. Les antennes, elles, restent hors du rack." },
      { q: "Dans quel ordre pr\u00e9pare-t-on le rack HF en salle ?", choices: ["Walk test, coordonner, brancher", "Brancher, d\u00e9couvrir dans WWB, coordonner, d\u00e9ployer, walk test", "D\u00e9ployer, brancher, scanner", "Coordonner pendant le show"], answer: 1, expl: "S\u00e9quence : brancher (r\u00e9seau, antennes), laisser WWB d\u00e9couvrir l'inventaire, scanner, coordonner (Calculate Compatibility), d\u00e9ployer, puis valider au walk test \u2014 le tout avant le show." }
    ]
  }
];
