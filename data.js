/* =====================================================================
   Formascène — Contenu pédagogique
   Technicien scène : électricité, son, lumière, vidéo / audiovisuel
   Chaque fiche est illustrée par un schéma (voir diagrams.js / diagrams2.js)
   ===================================================================== */

const MODULES = [
  {
    id: "electricite",
    icon: "⚡",
    title: "Électricité",
    subtitle: "Sécurité, réseaux et distributions de scène",
    color: "#f59e0b",
    crosses: [
      {
        href: "formaelec/",
        icon: "🔌",
        title: "FormaElec — Habilitation électrique",
        sub: "Préparation à la formation NF C 18-510 : dangers, zones, indices, consignation",
        color: "#f59e0b"
      },
      {
        href: "formahab/",
        icon: "🦺",
        title: "FormaHab — B0, B0V, BS",
        sub: "Exécutant non électricien et interventions à proximité des lignes aériennes",
        color: "#f59e0b"
      }
    ],
    lessons: [
      {
        title: "Grandeurs électriques fondamentales",
        figure: "elec-ohm",
        body: [
          "La <b>tension (U)</b> se mesure en volts (V) : c'est la différence de potentiel entre deux points.",
          "Le <b>courant (I)</b> se mesure en ampères (A) : c'est le débit d'électrons dans un conducteur.",
          "La <b>puissance (P)</b> se mesure en watts (W) : P = U × I en courant continu ; en alternatif, P = U × I × cos φ (facteur de puissance).",
          "La <b>résistance (R)</b> se mesure en ohms (Ω) et relie ces grandeurs par la loi d'Ohm : U = R × I.",
          "Exemple concret : un projecteur de 1000 W sur du 230 V consomme I = 1000 / 230 ≈ 4,35 A. Cette conversion est le réflexe quotidien du technicien pour équilibrer une distribution."
        ]
      },
      {
        title: "Réseaux mono et triphasé",
        figure: "elec-triphase",
        body: [
          "En <b>monophasé</b> : une phase + neutre + terre, 230 V entre phase et neutre. C'est le standard des prises de courant de puissance modérée.",
          "En <b>triphasé</b> : trois phases décalées de 120° + neutre + terre. 400 V entre deux phases, 230 V entre une phase et le neutre.",
          "L'intérêt du triphasé sur scène : répartir les charges sur les trois phases (équilibrage) et alimenter des machines de forte puissance (automates, poursuites, tableaux lumière).",
          "Le <b>couleur de phase</b> et l'ordre des phases comptent pour les variateurs et moteurs. Toujours vérifier avec un VAT (vérificateur d'absence de tension) avant intervention.",
          "Les connecteurs de puissance courants : P17, P19 (CEE), Powercon, Schuko. Chaque connecteur a un calibre maximal à respecter."
        ]
      },
      {
        title: "Sécurité électrique : les règles d'or",
        figure: "elec-differentiel",
        body: [
          "Le <b>disjoncteur différentiel 30 mA</b> protège les personnes : il coupe le circuit dès qu'une fuite de courant vers la terre est détectée.",
          "La <b>prise de terre</b> relie les masses métalliques des appareils au sol : elle permet au courant de défaut de s'écouler et de déclencher la protection.",
          "Avant toute intervention : <b>consignation</b> — séparation de la source, condamnation, VAT, mise à la terre si nécessaire.",
          "Ne jamais dépasser le calibre d'une ligne : un prolongateur de 10 A ne supporte pas 16 A, même si la prise « rentre ».",
          "Règle du spectacle : un seul tableau par source, aucun cavalier entre deux sources différentes (risque de court-circuit entre régies).",
          "Un choc électrique peut être mortel dès 30 mA à travers le corps. Le corps humain humide voit sa résistance chuter : jamais de manipulation pied nus, dans l'eau ou sur scène détrempée."
        ]
      },
      {
        title: "Distributions et coffrets de scène",
        figure: "elec-distribution",
        body: [
          "Le <b>tableau de distribution</b> reçoit la puissance (souvent en triphasé 63 A ou 125 A) et la répartit en départs protégés.",
          "Chaque départ est protégé par un <b>disjoncteur</b> (protection des câbles contre les surcharges et courts-circuits).",
          "Calcul de charge : additionner la puissance de tous les appareils d'un départ, diviser par la tension, et garder une marge de sécurité (~20 %).",
          "Sur scène, les <b>barris de scène</b> et <b>coffrets de distribution</b> alimentent ponts, trusses et régies. Les câbles de puissance passent séparément des signaux pour éviter les parasites.",
          "Traçage : étiqueter chaque départ (source, calibre, usage). Un plan de distribution à jour fait partie du dossier technique du spectacle."
        ]
      },
      {
        title: "Disjoncteurs, fusibles et protections",
        figure: "elec-disjoncteur",
        body: [
          "Le <b>disjoncteur</b> protège le câble, pas l'appareil. Sa courbe de déclenchement comporte deux zones : <b>thermique</b> (surcharge lente) et <b>magnétique</b> (court-circuit, coupure instantanée).",
          "<b>Fusibles</b> : encore présents dans certains gradateurs et projecteurs. Toujours remplacer par un fusible de même type et même calibre (gG, tardif, rapide).",
          "Calibre courant en spectacle : 16 A (≈ 3700 W en 230 V). Charge utile : garder ~20 % de marge, soit environ 12–13 A.",
          "Le <b>différentiel</b> (30 mA) protège les <b>personnes</b> ; le disjoncteur protège les <b>câbles</b>. Les deux rôles sont complémentaires et obligatoires.",
          "Les <b>parafoudres</b> protègent les électroniques sensibles (consoles, dimmers) contre les surtensions. En tournée, vérifier le régime de neutre du lieu (TT, TN-S, TN-C) avant de brancher son tableau.",
          "Un disjoncteur qui « saute » répétitivement signale une surcharge ou un défaut : chercher la cause, ne jamais « remonter » le calibre."
        ]
      },
      {
        title: "Câbles, sections et pertes en ligne",
        figure: "elec-cables",
        body: [
          "La <b>section (mm²)</b> du conducteur détermine l'intensité admissible : 1,5 mm² → 10 A, 2,5 mm² → 16 A, 4 mm² → 25 A, 6 mm² → 32 A (indicatif).",
          "Un câble trop fin <b>chauffe</b> : perte d'énergie, chute de tension, risque d'incendie. Les pertes en ligne augmentent avec la longueur et l'intensité.",
          "<b>Chute de tension</b> : sur une longue ligne, la tension arrive plus basse au bout — les gradateurs et amplis y sont sensibles.",
          "Les rallonges et prolongateurs ont un calibre marqué sur la fiche ou la gaine. En spectacle, on préfère les <b>rouleaux déroulés entièrement</b> : un rouleau enroulé sous forte intensité surchauffe.",
          "Rangement : enrouler les câbles « à la française » (over-under) pour éviter les torsions, contrôler les fiches et gaines avant chaque montage, retirer du parc tout câble endommagé.",
          "Repérage couleur : bleu = neutre, vert/jaune = terre, phases selon la norme du lieu. Ne jamais se fier aux couleurs sans tester."
        ]
      },
      {
        title: "Connecteurs de puissance",
        figure: "elec-connecteurs",
        body: [
          "<b>Schuko</b> : prise domestique 16 A, pas verrouillable — acceptable pour les petites puissances, à éviter pour les lignes de puissance mobiles.",
          "<b>Powercon (NAC3)</b> : 16 à 20 A, verrouillable, très utilisé pour le son et les LED. Bleu = entrée (source), gris = sortie (vers l'appareil suivant).",
          "<b>P17 / P19 (CEE)</b> : standards industriels du spectacle, de 16 A (P17) à 125 A (P19). Ils alimentent tableaux lumière et distributions de plateau.",
          "Règle d'or : <b>jamais de connecteur dépassé en calibre</b>, jamais de disjoncteur dont le calibre dépasse celui du connecteur en aval.",
          "<b>Powercon True1</b> : version débranchable sous charge, présente sur beaucoup d'appareils LED récents.",
          "Contrôle avant branchement : état des fiches (brûlure, noircissement = contact oxydé), verrouillage complet, aucun adaptateur « bricolé »."
        ]
      }
    ],
    quiz: [
      {
        q: "Quelle formule donne la puissance active en courant alternatif ?",
        choices: ["P = U × I", "P = U × I × cos φ", "P = U / I", "P = R × I"],
        answer: 1,
        expl: "En alternatif, la puissance active vaut P = U × I × cos φ. Le facteur de puissance (cos φ) mesure le déphasage tension/courant : plus il est faible, plus il faut de courant pour la même puissance utile — d'où les condensateurs de compensation."
      },
      {
        q: "Un projecteur de 1000 W alimenté en 230 V consomme environ…",
        choices: ["0,23 A", "2,3 A", "4,35 A", "43,5 A"],
        answer: 2,
        expl: "I = P / U = 1000 / 230 ≈ 4,35 A. C'est le réflexe de base du technicien : on calcule l'intensité pour choisir la section des câbles et le calibre des protections."
      },
      {
        q: "À partir de quelle intensité traversant le corps le risque devient-il mortel ?",
        choices: ["1 mA", "10 mA", "30 mA", "1 A"],
        answer: 2,
        expl: "Le seuil de fibrillation cardiaque se situe autour de 30 mA traversant le corps. C'est pourquoi les différentiels 30 mA (haute sensibilité) protègent les personnes : ils coupent en quelques millisecondes, bien avant le danger."
      },
      {
        q: "Que signifie consigner un circuit avant intervention ?",
        choices: [
          "Éteindre les projecteurs",
          "Séparer la source, condamner, vérifier l'absence de tension",
          "Mettre un ruban de signalisation",
          "Baisser le disjoncteur général"
        ],
        answer: 1,
        expl: "Consigner = 3 étapes obligatoires : séparer la source (ouvrir le circuit), condamner (cadenas + pancarte « ne pas manœuvrer »), puis vérifier l'absence de tension avec un VAT avant de toucher quoi que ce soit."
      },
      {
        q: "Quelle est la tension entre deux phases d'un réseau triphasé standard en France ?",
        choices: ["110 V", "230 V", "400 V", "1000 V"],
        answer: 2,
        expl: "En triphasé standard : 230 V entre phase et neutre, 400 V entre deux phases (= 230 × √3 ≈ 400 V). Les grosses charges et les lignes de puissance utilisent ces 400 V."
      },
      {
        q: "Pourquoi ne jamais créer de cavalier entre deux sources de courant différentes ?",
        choices: [
          "C'est interdit par le régisseur",
          "Risque de court-circuit entre les deux régimes de neutre",
          "Cela fait sauter les variateurs",
          "Cela dérègle les DMX"
        ],
        answer: 1,
        expl: "Deux régimes de neutre différents (TT, IT, TN…) peuvent avoir des potentiels de référence distincts : les relier crée un court-circuit par la terre, avec des courants de défaut incontrôlables. Chaque régime garde sa distribution."
      },
      {
        q: "Que protège en priorité un disjoncteur de 16 A ?",
        choices: ["L'appareil branché", "Le câble en aval", "La personne qui touche le câble", "Le transformateur du bâtiment"],
        answer: 1,
        expl: "Un disjoncteur protège le câble en aval contre surcharges et courts-circuits : sa courbe de déclenchement suit la limite thermique de la section du câble. Il ne protège pas l'appareil branché au bout."
      },
      {
        q: "Un disjoncteur disjoncte régulièrement. Que faire ?",
        choices: [
          "Remplacer par un 32 A",
          "Maintenir avec du ruban adhésif",
          "Chercher la cause : surcharge ou défaut",
          "Le réarmer à distance"
        ],
        answer: 2,
        expl: "Un déclenchement répété signale un problème : surcharge (trop de puissance sur la ligne) ou défaut (fuite, court-circuit). On cherche la cause et on corrige ; remplacer par un calibre plus fort supprime la protection et risque l'échauffement jusqu'à l'incendie."
      },
      {
        q: "Pourquoi dérouler entièrement un rouleau de câble sous forte intensité ?",
        choices: [
          "Pour mesurer sa longueur",
          "Parce qu'enroulé il surchauffe (pas de refroidissement)",
          "Pour éviter qu'il s'emmêle",
          "Pour vérifier la section"
        ],
        answer: 1,
        expl: "Un câble enroulé se refroidit mal : l'échauffement par effet Joule (P = R × I²) s'accumule entre les spires et peut faire fondre l'isolant. On déroule toujours entièrement un câble sous forte intensité."
      },
      {
        q: "Quel connecteur de puissance est verrouillable et courant sur les appareils LED ?",
        choices: ["Schuko", "Powercon", "RCA", "Mini-DIN"],
        answer: 1,
        expl: "Le powerCON (Neutrik) est verrouillable par baïonnette, supporte 16 à 32 A et est devenu le standard d'alimentation des appareils LED — le XLR restant réservé à la commande (DMX)."
      }
    ]
  },

  {
    id: "son",
    icon: "🎚️",
    title: "Son",
    subtitle: "Chaîne audio, microphonie et mixage live",
    color: "#22c55e",
    crosses: [
      {
        href: "dante/",
        icon: "🎧",
        title: "DantePrep — Certification Dante",
        sub: "Préparation à la certification Audinate : Niveaux 1, 2, 3, DDM &amp; examen",
        color: "#38bdf8"
      },
      {
        href: "formaworkbench/",
        icon: "📡",
        title: "FormaWorkbench — Wireless Workbench",
        sub: "Maîtriser le logiciel Shure : inventaire, scan RF, coordination des fréquences, monitoring",
        color: "#a855f7"
      }
    ],
    lessons: [
      {
        title: "La chaîne du son live",
        figure: "son-chaine",
        body: [
          "<img class=\"fig-img\" src=\"images/chaine-audio.jpeg\" alt=\"Chaîne audio : micro, préampli, table de mixage, égaliseur, ampli, haut-parleur\"><span class=\"fig-cap\">La chaîne audio élémentaire : sortie micro → préampli → table de mixage → égaliseur → ampli stéréo → haut-parleur.</span>",
          "Le parcours du signal : <b>source → micro/ligne → préamplificateur → console → traitement (EQ, compresseur) → amplification → enceintes</b>.",
          "Deux niveaux de signal coexistent : le niveau <b>micro</b> (très faible, quelques millivolts) et le niveau <b>ligne</b> (professionnel +4 dBu, grand public −10 dBV).",
          "La liaison <b>symétrique</b> (XLR, 3 conducteurs) rejette les parasites par annulation de phase. C'est le standard des longueurs de câble importantes.",
          "La liaison asymétrique (jack mono, RCA) convient aux courtes distances uniquement. Ne jamais transformer une liaison longue en asymétrique.",
          "Le <b>gain staging</b> : régler chaque étage de gain pour que le signal reste fort sans saturer. Le réglage du préamp est la première décision de tout mixage."
        ]
      },
      {
        title: "Microphonie",
        figure: "son-micros",
        body: [
          "<b>Micro dynamique</b> : robuste, tolère de forts niveaux (SM58 sur voix, SM57 sur caisse claire et amplis). Pas d'alimentation nécessaire.",
          "<b>Micro statique (à condensateur)</b> : plus sensible et plus détaillé (chœurs, prise de son, overheads). Nécessite une alimentation <b>phantom 48 V</b>.",
          "Les <b>directivités</b> : cardioïde (voix, isolant), omnidirectionnel (cravate, ambiance), bidirectionnel (interviews). Une directivité mal choisie = larsens et prises de son parasites.",
          "Les <b>couples stéréo</b> (deux micros pour capter la largeur d'une source) : <b>AB</b> = deux omnis espacés de 40 cm à 1 m (beau sens de l'espace, mais annulation de peigne possible en mono) ; <b>ORTF</b> = deux cardioïdes écartés de 17 cm et ouverts à 110° (le standard français, bon compromis espace/compatibilité mono) ; <b>XY</b> = deux cardioïdes croisés, membranes quasi au même point (image très stable, parfaitement mono-compatible) ; <b>MS</b> = un cardioïde (Middle, au centre) + un bidirectionnel en figure 8 (Side, vers les côtés) : la console fait M + S et M − S pour reconstruire la stéréo, largeur réglable après coup.",
          "Les <b>micros cravate</b> et <b>micros HF</b> (sans fil) sont omniprésents en théâtre : gérer les fréquences pour éviter les intermodulations, pile neuve chaque représentation.",
          "<b>Techniques de placement</b> : proche (voix, isolant), lointain (prise d'ambiance, chœurs). La règle des 3 pour 1 : la distance entre deux micros doit être au moins 3 fois la distance micro-source pour limiter l'annulation de peigne.",
          "Toujours vérifier la <b>polarité</b> (phase) entre micros proches d'une même source : un micro inversé vide le son d'une source captée par deux."
        ]
      },
      {
        title: "La boîte de direct (DI)",
        figure: "son-di",
        body: [
          "La <b>DI (Direct Injection)</b> est un boîtier de direct : il convertit le signal d'instrument — <b>haute impédance</b> et asymétrique (guitare, basse, clavier) — en signal <b>basse impédance</b> et <b>symétrique</b>, compatible avec une entrée micro de console.",
          "Pourquoi c'est indispensable : un signal instrument est faible et fragile. Branché directement au bout d'un long câble, il perd des aigus et capte des parasites. La DI adapte l'impédance et symétrise la liaison : le signal voyage sur 20–30 m de XLR sans dégradation.",
          "<b>DI passive</b> : transformateur seul, aucune alimentation, très robuste — parfaite pour les sources puissantes (guitare électrique, sorties ligne). <b>DI active</b> : électronique alimentée (phantom 48 V ou pile), plus adaptée aux sources faibles (capteurs piézo, instruments passifs).",
          "<b>Sortie link (ou thru)</b> : elle restitue le signal instrument d'origine tel quel. On branche la guitare dans la DI, la <b>link part vers l'ampli du guitariste</b> sur scène, tandis que la sortie XLR symétrique part vers la console : le musicien garde son ampli, la régie reçoit un signal propre.",
          "La <b>ground lift</b> (coupe-masse) isole la masse entre entrée et sortie : indispensable pour supprimer les ronflettes dues aux boucles de masse entre ampli, scène et régie.",
          "Usages typiques : guitares et basses électro-acoustiques, claviers et pianos numériques, lecteurs audio, ordinateurs — toute source ligne à envoyer loin sans perte."
        ]
      },
      {
        title: "Diffusion et retours",
        figure: "son-diffusion",
        body: [
          "<img class=\"fig-img\" src=\"images/synoptique-sono.jpeg\" alt=\"Synoptique d'une sono live : micro, table de mixage, multipaire, amplis, façade et retours\"><span class=\"fig-cap\">Synoptique d'une sono live : micro → table de mixage → multipaire → amplis → façade (façade gauche/droite) et retours.</span>",
          "Le <b>FOH (front of house)</b> désigne la diffusion principale vers le public. Les <b>retours de scène</b> (wedges) permettent aux artistes de s'entendre.",
          "Les <b>enceintes actives</b> intègrent l'amplification ; les <b>passives</b> nécessitent un ampli externe et un câblage de puissance dimensionné (section en mm², impédance totale ≥ charge mini de l'ampli).",
          "La <b>balance retours / façade</b> : trop de retours = larsen et façade polluée. Les systèmes in-ear réduisent le volume sur scène.",
          "Le <b>larsen (feedback)</b> apparaît quand un micro capte sa propre diffusion : corriger par placement, EQ ciblé (couper la fréquence qui accroche) ou réduction de gain.",
          "Le <b>delay (retard électronique)</b> : dans les grandes salles, des enceintes décalées (balcon, fond de salle) doivent être retardées pour que leur son arrive en même temps que celui de la façade — sans ce retard, deux fronts d'onde décalés brouillent l'intelligibilité et donnent une sensation d'écho.",
          "Le <b>line array</b> : en grand concert, la façade est une colonne d'enceintes suspendues et couplées. Cette géométrie produit un <b>front d'onde cylindrique</b> : l'énergie se répartit sur un « rideau » au lieu d'une sphère, la perte avec la distance est donc environ <b>3 dB par doublement de distance</b> au lieu de 6 — le fond de salle est couvert sans suralimenter les premiers rangs.",
          "<b>Impédance</b> : brancher deux enceintes 8 Ω en parallèle donne 4 Ω. Descendre sous la charge minimale de l'ampli le fait surchauffer ou se mettre en protection."
        ]
      },
      {
        title: "Niveaux et modulation (dBu, dBFS, headroom)",
        figure: "son-niveaux",
        body: [
          "<b>dBu / dBV</b> mesurent des niveaux analogiques (références 0,775 V et 1 V). <b>dBFS</b> mesure le numérique : 0 dBFS = saturation absolue du convertisseur.",
          "Zone utile : mixer avec les crêtes vers <b>−12 à −6 dBFS</b> et une moyenne autour de <b>−18 dBFS</b> (~0 VU) : assez fort, avec du <b>headroom</b> pour les crêtes.",
          "Le <b>clipping</b> (0 dBFS) = distorsion, parfois inaudible mais irrécupérable en enregistrement. Sur scène : limiter la LED rouge du préamp aux crêtes réelles.",
          "<b>VU-mètre / crête-mètre</b> : le VU suit la perception (moyenne), le crête-mètre suit les transitoires. Un son peut saturer les crêtes avec un VU tranquille.",
          "En enregistrement multipiste, garder <b>12 dB de headroom</b> par piste : la place pour les traitements en post-production.",
          "Automatisation de la console : mieux vaut automatiser les niveaux d'un mixage de théâtre que tout compresser."
        ]
      },
      {
        title: "Systèmes HF sans fil",
        figure: "son-hf",
        body: [
          "Une chaîne HF = <b>émetteur</b> (sangle, cravate, micro-main) + <b>récepteur</b> en régie. La liaison radio (UHF) est sensible à l'environnement.",
          "<b>Gestion des fréquences</b> : les bandes dépendent de la réglementation du pays et des licences. Coordonner tous les canaux pour éviter les <b>intermodulations</b> (fréquences parasites créées par combinaisons).",
          "<b>Diversité d'antennes</b> : deux antennes + commutation automatique limitent les pertes de signal. Placer les antennes en vue directe de la scène, à hauteur correcte.",
          "<b>Piles</b> : pile neuve à chaque représentation, gestion des indications de batterie en début de balance.",
          "<b>Squelch</b> : seuil de réception — trop bas, on capte des parasites ; trop haut, le signal se coupe.",
          "Scan des fréquences avant la balance : la bande est partagée avec la TV, les talkies-walkies et parfois d'autres événements à proximité."
        ]
      },
      {
        title: "Égalisation et dynamique",
        figure: "son-eq",
        body: [
          "<b>Égaliser</b>, c'est modifier le niveau de bandes de fréquences : graves 20–250 Hz, médiums 250 Hz–4 kHz, aigus 4–20 kHz.",
          "Règle de base : <b>couper avant de monter</b>. Retirer ce qui gêne (résonance, ronflette, son boîteux) est plus efficace et plus propre que tout surmonter.",
          "EQ <b>paramétrique</b> : fréquence, niveau (atténuation ou renfort), Q (largeur). Utilisé pour corriger ; EQ <b>graphique</b> (bandes fixes) pour les retours et la façade.",
          "Il existe aussi des <b>EQ dynamiques</b> : chaque bande ne se creuse que lorsque son énergie dépasse un seuil — la correction suit le signal au lieu d'être permanente.",
          "Le <b>compresseur</b> réduit la dynamique : au-dessus du <b>seuil</b>, le signal est atténué selon le <b>ratio</b> (3:1 à 4:1 pour voix et batterie). <b>Attaque</b> et <b>relâchement</b> contrôlent la rapidité de la réduction.",
          "<b>Gate (expandeur)</b> : coupe le signal sous un seuil — utile pour isoler une caisse claire ou éliminer le souffle entre les phrases.",
          "Ordre classique du traitement : <b>EQ correctif → compression → EQ créatif</b>. Compresser un signal avec un défaut amplifie le défaut."
        ]
      },
      {
        title: "Signaux, câbles et raccordements",
        figure: "son-cables",
        body: [
          "<b>XLR</b> : symétrique, pour micro et ligne. <b>Jack 6,35</b> : mono (asymétrique) ou stéréo (TRS symétrique). <b>RCA</b> : grand public, asymétrique.",
          "Attention : un <b>câble HP</b> n'est pas un câble micro ! Le câble HP a deux gros conducteurs sans blindage ; utilisé en micro, il génère ronflette et pertes.",
          "Le <b>Dante / AES67 / AVB</b> : transport du son sur réseau IP. Une console + scène numérique se connecte via un simple câble RJ45 ou fibre, remplaçant des multiboîtiers analogiques.",
          "Le <b>MADI</b> : jusqu'à <b>64 canaux</b> dans un seul câble (BNC ou <b>fibre optique</b>) entre boîtier de scène et console — la liaison point à point historique, toujours très répandue.",
          "<b>Boîtier de scène numérique</b> : placé côté plateau, il convertit les micros en flux réseau vers la régie. Toujours tester chaque ligne (générateur de signal + micro de test).",
          "Bonne pratique : étiqueter les deux extrémités de chaque câble, tester les lignes avant la balance, garder un jeu de câbles de secours préparés."
        ]
      },
      {
        title: "La numérisation du son",
        figure: "num-son",
        body: [
          "Le son est une <b>variation de pression acoustique</b> continue : pour le traiter en informatique (console numérique, Dante, effets), il faut le convertir en nombres. C'est l'<b>échantillonnage</b> : on mesure la valeur du signal à intervalles réguliers, puis on arrondit chaque mesure à un niveau disponible : la <b>quantification</b>. Deux réglages pilotent tout : la fréquence de mesure et la finesse de l'arrondi.",
          "La <b>fréquence d'échantillonnage</b> est le nombre de mesures par seconde, en Hz. Le théorème de <b>Shannon</b> (Nyquist) impose fs > 2 × fmax : à 48 kHz, on couvre jusqu'à 24 kHz, au-delà de l'oreille humaine. Usages : 44,1 kHz (CD), 48 kHz (vidéo, standard Dante), 96 kHz (haute définition).",
          "<img class=\"fig-img\" src=\"images/quantif-44100-4bits.png\" alt=\"Sinus 1 000 Hz échantillonné à 44 100 Hz, quantifié sur 4 bits\"><span class=\"fig-cap\">Un sinus 1 000 Hz échantillonné à 44 100 Hz et quantifié sur 4 bits : 16 niveaux seulement (0000 → 1111), l'escalier suit grossièrement la courbe.</span>",
          "<img class=\"fig-img\" src=\"images/quantif-44100-5bits.png\" alt=\"Le même sinus quantifié sur 5 bits\"><span class=\"fig-cap\">Le même signal sur 5 bits : 32 niveaux — l'escalier colle davantage à la courbe. Chaque bit ajouté double la précision (≈ 6 dB de dynamique).</span>",
          "<img class=\"fig-img\" src=\"images/quantif-48000-4bits.png\" alt=\"Le même sinus à 48 000 Hz sur 4 bits\"><span class=\"fig-cap\">Toujours 4 bits, mais échantillonné à 48 000 Hz : davantage de mesures par période, la forme du signal est mieux suivie dans le temps.</span>",
          "La <b>profondeur en bits</b> fixe le nombre de niveaux de l'arrondi : 16 bits = 65 536 niveaux, 24 bits = 16,7 millions. Chaque bit supplémentaire gagne environ 6 dB de dynamique : 16 bits ≈ 96 dB, 24 bits ≈ 144 dB, ce qui couvre tout l'écart entre souffle de fond et cris dans un micro.",
          "Les <b>limites</b> : si on échantillonne trop lentement, les hautes fréquences disparaissent et reviennent décalées : c'est le <b>repliement de spectre</b> (parasites étranges, inaudibles avant conversion mais bien audibles après) — d'où le filtre anti-repliement en entrée. L'arrondi crée un léger <b>bruit de quantification</b>, masqué par le <b>dither</b>. Au-delà de 0 dBFS, le signal sature (clipping) irrémédiablement. Débit binaire : 48 kHz × 24 bits × 2 canaux ≈ 2,3 Mbits/s en stéréo (1,15 par canal).",
          "Sur scène : Dante transporte le son numérisé sur le réseau. Une seule fréquence d'échantillonnage doit être partagée par tous les appareils connectés (48 kHz le plus souvent). Passer à 96 kHz double le débit par canal et divise d'autant le nombre de canaux transportés par la même liaison.",
          "Pour <b>dimensionner</b> un enregistrement : débit (kbits/s) = fréquence × bits × canaux ÷ 1000 — ex. 48 000 × 24 × 2 = 2,3 Mbits/s ≈ 17 Mo/min ≈ 1 Go par heure en WAV stéréo ; en MP3 320 kbits/s, comptez ≈ 140 Mo/h."
        ]
      }
    ],
    quiz: [
      {
        q: "Quel connecteur correspond à une liaison symétrique professionnelle ?",
        choices: ["RCA", "Jack mono", "XLR", "Mini-jack 3,5"],
        answer: 2,
        expl: "Le XLR est la liaison symétrique professionnelle : deux conducteurs en inversion de phase + blindage, les parasites captés identiquement sur les deux fils s'annulent (rejet de mode commun). C'est le standard micro et ligne."
      },
      {
        q: "Quelle tension d'alimentation phantom est nécessaire aux micros statiques ?",
        choices: ["9 V", "12 V", "24 V", "48 V"],
        answer: 3,
        expl: "L'alimentation phantom standard est de 48 V (norme DIN), envoyée sur les deux fils chaud/froid via des résistances d'appairage : elle alimente les micros à condensateur sans perturber les micros dynamiques."
      },
      {
        q: "Quel micro choisir pour une voix de chanteur sur scène, robuste et insensible aux larsens ?",
        choices: ["Statique à large membrane", "Dynamique type SM58", "Micro cravate HF", "Micro canon"],
        answer: 1,
        expl: "Le micro dynamique (type SM58) est robuste, tient la pression sonore de la scène, et son cardioïde plus sa sensibilité modérée le rendent peu sujet au larsen. Le statique, plus précis, reste réservé au studio ou aux sources calmes."
      },
      {
        q: "Que risque-t-on en utilisant un câble HP comme câble micro ?",
        choices: ["Rien", "Perte de niveau sonore uniquement", "Ronflette et parasites", "Destruction du préampli"],
        answer: 2,
        expl: "Un câble HP n'a pas de blindage : utilisé en micro, il capte les champs parasites (secteur, variateurs, éclairage) → ronflette 50 Hz et sifflements. Le câble micro est blindé, c'est précisément sa fonction."
      },
      {
        q: "Que signifie FOH (front of house) ?",
        choices: ["La diffusion principale, face au public — et par extension la position de mixage façade", "La console retours côté scène", "Le fond de la salle", "Le front de scène des artistes"],
        answer: 0,
        expl: "FOH = Front of House : la diffusion principale face au public. La console façade (FOH) se place côté public ; la console retours (monitor) se place côté scène, dédiée aux mix des musiciens."
      },
      {
        q: "Un micro siffle en larsen. Première action logique ?",
        choices: [
          "Monter le gain du micro",
          "Couper la fréquence fautive à l'EQ ou repositionner le micro",
          "Ajouter un compresseur",
          "Baisser la console en ligne"
        ],
        answer: 1,
        expl: "Le larsen vient d'une boucle micro → HP → micro qui se referme sur une fréquence précise. On coupe cette fréquence à l'EQ (filtre fin) ou on change la géométrie : micro plus près de la source, HP moins face au micro."
      },
      {
        q: "Où faut-il placer les crêtes sur un enregistreur numérique ?",
        choices: ["À 0 dBFS", "Entre −12 et −6 dBFS", "À −40 dBFS", "Peu importe, on montera après"],
        answer: 1,
        expl: "En numérique, au-delà de 0 dBFS tout est écrêté et perdu irrémédiablement. On garde les crêtes entre −12 et −6 dBFS pour laisser de la marge (headroom) : les transitoires ne saturent pas."
      },
      {
        q: "Deux enceintes 8 Ω branchées en parallèle présentent une impédance de…",
        choices: ["16 Ω", "8 Ω", "4 Ω", "2 Ω"],
        answer: 2,
        expl: "En parallèle : 1/Z = 1/8 + 1/8, donc Z = 4 Ω. Attention à l'amplificateur : sous 4 Ω le courant monte, l'échauffement aussi, et les protections thermiques entrent en jeu."
      },
      {
        q: "À quoi sert le squelch d'un récepteur HF ?",
        choices: [
          "À régler le volume casque",
          "À fixer le seuil de réception pour éviter les parasites",
          "À choisir la fréquence",
          "À tester la pile"
        ],
        answer: 1,
        expl: "Le squelch fixe le seuil de réception du récepteur HF : en dessous, la sortie se coupe. Ça évite d'entendre les parasites du canal quand l'émetteur s'éloigne, s'éteint ou change de position."
      },
      {
        q: "Quel est le bon ordre de traitement d'une voix ?",
        choices: [
          "Compression puis EQ correctif",
          "EQ correctif puis compression",
          "Aucun traitement avant l'ampli",
          "Gate puis EQ créatif directement"
        ],
        answer: 1,
        expl: "On corrige d'abord (EQ : enlever ce qui gêne), puis on dynamise (compresseur : égaliser les niveaux). L'inverse fait travailler le compresseur sur un spectre encore faux : résultat moins propre."
      }
    ]
  },

  {
    id: "lumiere",
    icon: "💡",
    title: "Lumière",
    subtitle: "Projecteurs, gradation et protocole DMX",
    color: "#8b5cf6",
    lessons: [
      {
        title: "Les projecteurs de spectacle",
        figure: "lumi-projecteurs",
        body: [
          "<b>PCE / PAR</b> : projecteur simple, faisceau fixe, utilisé pour la couleur et la texture. Les PAR LED dominent aujourd'hui.",
          "<b>PC (Plano-Convexe)</b> : faisceau doux et homogène, historique du théâtre.",
          "<b>Découpe (profile / source four)</b> : optique à lentilles permettant de découper le faisceau (volets), projeter des formes (gobos) et obtenir une image nette. Standard du théâtre pour éclairer un comédien sans débordement.",
          "<b>DEC (Découpe elliptique)</b> : la découpe à optique elliptique, taillée pour la longue portée.",
          "<b>Fresnel</b> : flou doux et homogène, très utilisé au théâtre.",
          "<b>Horiziode</b> : éclaire le fond de scène — le « cyclo » (cyclorama) désignant le fond de toile lui-même.",
          "<b>Poursuite (followspot)</b> : faisceau piloté à la main sur un interprète.",
          "Température de couleur : tungstène ≈ 3200 K, LED variable 2700–6500 K, lumière du jour ≈ 5600 K. Cohérence entre sources = couleur homogène sur scène."
        ]
      },
      {
        title: "Protocole DMX512",
        figure: "lumi-dmx",
        body: [
          "Le <b>DMX512</b> est le protocole universel de pilotage des projecteurs : 512 canaux sur une liaison série 250 kbauds.",
          "Chaque appareil occupe un nombre de canaux selon son mode (ex. : PAR LED 7 canaux : intensité, R, G, B, W, strobe, macro).",
          "Câblage en <b>bus/daisy-chain</b> : un câble DMX part de la console et traverse tous les appareils. Le dernier appareil reçoit un <b>bouchon de terminaison 120 Ω</b>.",
          "Une <b>adresse DMX</b> (adresse de départ) est attribuée à chaque appareil : l'appareil consomme les canaux suivant son mode. Deux appareils sur la même adresse font la même chose (utile pour les symétries).",
          "Câble DMX ≠ câble micro : la norme impose une impédance de 120 Ω. Un XLR audio « qui rentre » n'est pas un câble DMX conforme.",
          "Pour les gros systèmes : <b>RDM</b> (retour d'état et configuration), <b>Art-Net / sACN</b> (DMX sur réseau IP), <b>nodes</b> et <b>splitteurs</b> pour multiplier les univers."
        ]
      },
      {
        title: "Gradateurs",
        figure: "lumi-gradateur",
        body: [
          "Un <b>gradateur (dimmer)</b> fait varier l'intensité en <b>découpant la phase</b> : un triac retarde l'allumage de chaque alternance. Moins de tension fournie = moins d'intensité.",
          "Chaque circuit gradé est protégé par un <b>disjoncteur</b> ; la charge maximale par circuit (ex. : 10 A ≈ 2300 W) doit être respectée.",
          "Le gradateur est conçu pour une <b>charge inductive ou résistive</b> : tungstène OK, LED et fluos uniquement compatibles « dimmables ». Un appareil non dimmable sur un gradateur = grésillement, surchauffe, destruction.",
          "Les <b>racks dimmers</b> de théâtre regroupent 6 à 48 circuits. Leur courbe de gradation (linéaire, S-curve) se choisit selon le projecteur.",
          "Sur les gradateurs tungstène, la <b>charge minimale</b> compte aussi : un circuit prévu pour 1000 W avec une seule petite lampe peut rester « collé » à l'allumage.",
          "En tournée, vérifier le <b>régime de neutre</b> du lieu avant de raccorder un rack : un neutre mal référencé détruit les cartes de gradation."
        ]
      },
      {
        title: "Préheat et lampes tungstène",
        figure: "lumi-gradateur",
        body: [
          "Le <b>filament</b> d'une lampe tungstène est fragile à froid : à 0 % de gradation, un courant brutal peut faire « apparaître » le filament (cassure visible à l'allumage).",
          "Le <b>préheat</b> maintient une tension résiduelle faible à 0 % de commande : le filament reste tiède, l'allumage est doux et la vie de la lampe allongée.",
          "Le préheat se règle sur le gradateur ou dans la console (paramètre par circuit). Attention : le projecteur « éclaire très légèrement » même à 0 % — le connaître pour les noirs de scène.",
          "Durée de vie des tungstènes : très sensible aux <b>à-coups d'allumage</b> et aux vibrations. Le préheat + montées douces (fade-in) les préservent.",
          "<b>Manipulation</b> : ne jamais toucher une ampoule tungstène/halogène à mains nues (les traces de doigts créent des points chauds qui cassent la verrine). Utiliser un chiffon ou des gants.",
          "Remplacement : lampe froide, calibre et culot identiques (GY9,5 ; G22 ; GY16…), contrôle du bon enclenchement avant remontée en puissance."
        ]
      },
      {
        title: "Couleur, gels et température de couleur",
        figure: "lumi-kelvin",
        body: [
          "La <b>température de couleur</b> (Kelvin) décrit la teinte de la lumière : ~1900 K bougie, 3200 K tungstène, 5600 K lumière du jour.",
          "Les <b>gels</b> (filtres colorés) se posent devant le projecteur : gels de <b>conversion</b> (CTB bleuit, CTO orangé — change la température), gels <b>saturés</b> (rouge, ambre, bleu profond) pour l'ambiance.",
          "Les LED <b>RGB / RGBW</b> produisent les couleurs par mélange : plus besoin de gels, mais la saturation et le rendu des peaux diffèrent. Le <b>blanc</b> (W) améliore la fidélité.",
          "L'<b>IRC (indice de rendu de couleur)</b> mesure la fidélité des couleurs rendues : ≥ 90 pour un éclairage de visage correct. Les LED bas de gamme (IRC 70) verdissent les visages.",
          "Cohérence : mélanger tungstène (3200 K) et LED mal réglées crée des écarts visibles — caler les LED sur 3200 K dans les ambiances chaudes.",
          "Les gels fondent près des sources chaudes : respecter les distances de sécurité et utiliser des gels haute température (HT) sur les découpes."
        ]
      },
      {
        title: "Projecteurs LED et courbes de gradation",
        figure: "lumi-led",
        body: [
          "Avec les LED, la gradation se fait <b>dans l'appareil</b> (électronique de puissance), plus besoin de gradateur externe.",
          "<b>Résolution 8 bits vs 16 bits</b> : en 8 bits, la faible intensité donne des <b>paliers visibles</b> (sauts). Le 16 bits lisse la courbe — indispensable pour les fondus lents de théâtre.",
          "La <b>courbe de dimming</b> (linéaire, gamma, S-curve) se choisit dans le menu de l'appareil : elle définit la réponse entre la commande et la lumière réelle.",
          "Une LED consomme peu mais son <b>adresse DMX est longue</b> : RGBW = 4 canaux minimum, jusqu'à 10+ avec strobe, macro, contrôle de fréquence.",
          "Les LED <b>chauffent peu</b> mais leurs drivers électroniques craignent la poussière et l'humidité : entretien des filtres et ventilateurs.",
          "Vérifier le <b>mode</b> de l'appareil et l'adresse avant la conduite : 90 % des « projecteurs HS » en conduite sont des erreurs d'adresse ou de mode."
        ]
      },
      {
        title: "Conduite et écriture lumière",
        figure: "lumi-patch",
        body: [
          "La <b>console lumière</b> mémorise des états (cues). Conduire, c'est enchaîner les cues au signal du régisseur (« Go »).",
          "Le <b>pré-rig</b> : accrocher et câbler les projecteurs selon le plan d'accroche, brancher les circuits, adresser les appareils.",
          "Le <b>plan de feu (patch)</b> fait correspondre chaque projecteur à un circuit et un canal de commande : c'est le document de référence de toute l'équipe lumière.",
          "Notions d'écriture : <b>pools de couleur</b>, <b>ambiances</b>, <b>effets</b> (chases, strobes), <b>timing</b> des fondus (fade in/out).",
          "Répétitions : noter chaque modification de cue (papier ou console), sinon impossible de rejouer le rendu validé.",
          "En cas de panne console : savoir conduire en <b>two-scene manuel</b> (deux rangées de potentiomètres) et garder le plan de feu imprimé en régie."
        ]
      },
      {
        title: "Accroche, pré-rig et sécurité mécanique",
        figure: "lumi-truss",
        body: [
          "<b>Élingue de sécurité (safety bond)</b> obligatoire sur tout projecteur accroché en hauteur : elle retient l'appareil si la fixation lâche.",
          "Les <b>colliers (clamps)</b> doivent être serrés à fond et adaptés au diamètre du tube (48 mm standard). Un collier desserré glisse et casse.",
          "<b>Charge</b> : respecter la charge admissible des trusses et perches. Les élingues et points d'accrochage relèvent de la prévention (souvent contre-visés par la sécurité du lieu).",
          "Vérifier les <b>grilles de protection</b> sur les projecteurs accessibles, et la <b>chaîne de levage</b> des ponts (manuel ou motorisé) avant toute montée de charge.",
          "<b>Travail en hauteur</b> : nacelle ou échelle stabilisée, jamais sur une table ou une chaise. Porter un casque au-dessus des personnes qui travaillent en hauteur.",
          "Câblage suspendu : pas de câble qui pend en boucle sous un projecteur (poids + courants d'air) — fixer le câble au tube avec du velcro ou des serre-câbles."
        ]
      },
      {
        title: "La numérisation de la lumière",
        figure: "num-pwm",
        body: [
          "La lumière elle-même est analogique, mais sa commande est numérique : une console DMX envoie 512 canaux, chacun codé sur une valeur de 0 à 255, soit 8 <b>bits</b>. La numérisation est partout : dans la console, dans le pilote du projecteur, dans les échanges réseau (Art-Net, sACN).",
          "La <b>profondeur</b> détermine le nombre de niveaux : 8 bits = 256 niveaux de 0 à 255. Sur un fondu lent, ces paliers peuvent se voir (sauts de luminosité visibles). Les projecteurs proposent donc des modes 16 bits qui utilisent deux canaux par fonction (65 536 niveaux) pour des fondus parfaitement lisses.",
          "Pour varier l'intensité d'une LED, le pilote utilise la <b>PWM</b> (modulation de largeur d'impulsion) : la LED s'allume et s'éteint très vite, et le <b>rapport cyclique</b> (proportion du temps allumé) détermine l'intensité perçue par l'œil. Si la fréquence PWM est trop basse, une caméra montre du muaré ou des bandes sombres : passer le projecteur en mode PWM haute fréquence.",
          "Les <b>limites</b> : un univers DMX = 512 canaux, vite insuffisant avec des LEDRGBW en 16 bits (une seule source peut consommer 10 canaux). On multiplie les univers via Art-Net ou sACN sur réseau. Et chaque bit de profondeur supplémentaire coûte des canaux et de la bande passante.",
          "À retenir : adresse DMX, mode de l'appareil (8/16 bits, nombre de canaux) et courbe de réponse expliquent 90 % des « appareils HS » en réalité mal configurés. Vérifier ces trois réglages avant de suspecter le matériel."
        ]
      }
    ],
    quiz: [
      {
        q: "Combien de canaux contient un univers DMX512 ?",
        choices: ["128", "256", "512", "1024"],
        answer: 2,
        expl: "Un univers DMX512 = 512 canaux, une valeur de 0 à 255 par canal, trame rafraîchie environ 44 fois par seconde. Au-delà, on ajoute des univers via Art-Net ou sACN sur réseau."
      },
      {
        q: "Quel projecteur permet de découper le faisceau avec des volets et de projeter des gobos ?",
        choices: ["PAR", "PC", "Découpe (profile)", "Horiziode"],
        answer: 2,
        expl: "La découpe (profile) a un axe optique à lentilles conjuguées : volets pour découper le faisceau, porte-gobos pour projeter des motifs. Le PAR (faisceau fixe) et le PC (fresnel flou) n'ont pas cet axe."
      },
      {
        q: "Que place-t-on sur le dernier appareil d'une ligne DMX ?",
        choices: ["Un splitteur", "Un bouchon de terminaison 120 Ω", "Un node Art-Net", "Une élingue"],
        answer: 1,
        expl: "Le dernier appareil de la ligne reçoit un bouchon de terminaison 120 Ω : il absorbe le signal réfléchi en fin de ligne (impédance caractéristique du câble), qui sinon corrompt les données (scintillements, sauts)."
      },
      {
        q: "Deux projecteurs réglés sur la même adresse DMX…",
        choices: ["entrent en conflit et clignotent", "font exactement la même chose", "ne s'allument pas", "consomment deux univers"],
        answer: 1,
        expl: "Deux appareils à la même adresse lisent les mêmes données : ils font exactement la même chose, à l'unison. C'est voulu quand on double des appareils (salle symétrique), un bug partout ailleurs."
      },
      {
        q: "Un câble XLR audio peut-il servir de câble DMX ?",
        choices: ["Oui, identique", "Oui si court", "Non, impédance non conforme (120 Ω requis)", "Oui avec un adaptateur"],
        answer: 2,
        expl: "Non : même connecteur, mais les câbles audio ne sont pas calibrés 120 Ω. Les réflexions en fin de ligne corrompent la trame DMX : scintillements, sauts d'adresses, appareils perdus. Utiliser un vrai câble DMX."
      },
      {
        q: "Quelle est la température de couleur approximative du tungstène ?",
        choices: ["2700 K", "3200 K", "5600 K", "6500 K"],
        answer: 1,
        expl: "Le filament tungstène rayonne vers 3200 K (blanc chaud). En gradant, il rougit (loi de Planck : un corps chaud moins chaud rayonne plus rouge) : à 50 % on est déjà vers 2900 K."
      },
      {
        q: "Quelle sécurité est obligatoire sur un projecteur accroché en hauteur ?",
        choices: ["Un fusible", "Une élingue de sécurité (safety bond)", "Un disjoncteur dédié", "Un étiquetage NF"],
        answer: 1,
        expl: "L'élingue (safety bond) est obligatoire sur tout projecteur accroché en hauteur : si le collier lâche, elle retient l'appareil. Le collier seul ne suffit jamais — c'est vérifié en commission de sécurité."
      },
      {
        q: "Sur une LED à basse intensité qui « saute », quelle amélioration apporter ?",
        choices: ["Ajouter du préheat", "Passer en gradation 16 bits", "Changer d'adresse", "Baisser le disjoncteur"],
        answer: 1,
        expl: "Un « saut » à basse intensité = les paliers 8 bits (256 niveaux, trop grossiers en bas de course). Le mode 16 bits (2 canaux, 65 536 niveaux) lisse le fondu. Suivant le projecteur, on peut aussi adoucir la courbe."
      },
      {
        q: "À quoi sert le préheat sur un gradateur tungstène ?",
        choices: [
          "À préchauffer la salle",
          "À garder le filament tiède à 0 % pour éviter sa cassure",
          "À augmenter la puissance max",
          "À refroidir le triac"
        ],
        answer: 1,
        expl: "Le préheat maintient un léger préchauffage du filament à 0 % : moins de choc thermique à l'allumage (le filament casse au démarrage, pas en régime), durée de vie accrue sur les allumages fréquents."
      },
      {
        q: "Pourquoi ne pas toucher une ampoule halogène à mains nues ?",
        choices: [
          "Pour ne pas se brûler",
          "Les traces de doigts créent des points chauds et cassent la verrine",
          "Parce que c'est interdit par la prévention",
          "Pour ne pas dérégler le filament"
        ],
        answer: 1,
        expl: "Les doigts déposent du gras sur la verrine : au chauffage, ce point surchauffe (différence de dilatation locale) et la verrine éclate. Gants ou chiffon propre obligatoires pour manipuler une lampe halogène."
      },
      {
        q: "Quelle valeur d'IRC minimum pour un éclairage correct des visages ?",
        choices: ["50", "70", "90", "100"],
        answer: 2,
        expl: "L'IRC (indice de rendu des couleurs) mesure la fidélité de restitution des teintes. IRC ≥ 90 : visages et costumes paraissent naturels. En dessous, peaux cireuses et couleurs fausses — c'est le critère d'achat d'un projecteur LED."
      }
    ]
  },

  {
    id: "video",
    icon: "🎥",
    title: "Vidéo & Audiovisuel",
    subtitle: "Captation, diffusion et enregistrement",
    color: "#3b82f6",
    lessons: [
      {
        title: "Chaîne de captation vidéo",
        figure: "video-captation",
        body: [
          "Parcours du signal : <b>caméra → traitement/étalonnage → switch/mélangeur → diffusion (écrans, projection) + enregistrement</b>.",
          "Les résolutions courantes : HD (1920×1080), UHD/4K (3840×2160). Les cadences : 25i/p en Europe (50 Hz), 50p pour un rendu fluide.",
          "<b>Exposition</b> : ouverture (diaphragme), vitesse d'obturation (règle : ≈ 2× la cadence, ex. 1/50 s en 25p), gain/ISO. En spectacle, la lumière change vite : surveiller le zébra et les scopes.",
          "<b>Balance des blancs</b> : la scène mélange tungstène (3200 K) et LED variables. Étalonner sur une carte grise sous la lumière de la scène.",
          "Un <b>retour caméra</b> (viewfinder) et une <b>talkback</b> entre régie vidéo et caméramans sont indispensables en multi-caméras."
        ]
      },
      {
        title: "Exposition : ouverture, obturation, ISO",
        figure: "video-exposition",
        body: [
          "L'<b>ouverture</b> (f/x) contrôle la quantité de lumière et la <b>profondeur de champ</b> : grande ouverture (f/2.8) = beaucoup de lumière, fond flou ; petite ouverture (f/11) = tout net, moins de lumière.",
          "La <b>vitesse d'obturation</b> : règle standard ≈ 2× la cadence (1/50 s en 25p). Plus rapide : image plus nette mais mouvement saccadé. Plus lente : flou de mouvement.",
          "Le <b>gain/ISO</b> : amplifie électroniquement le signal. Monter l'ISO éclaircit mais ajoute du <b>bruit</b> (grain). En spectacle sombre, préférer ouvrir et stabiliser plutôt que pousser le gain.",
          "Le <b>zébra</b> : sur-impression signalant les zones sur-exposées. Les <b>scopes</b> (waveform, histogramme) donnent une mesure objective.",
          "Sur scène : la lumière change à chaque tableau. Faire un réglage par ambiance pendant les répétitions et le noter (feuille d'exposition).",
          "Attention aux <b>projecteurs dans l'objectif</b> (contre-jour, flare) : utiles esthétiquement, dévastateurs pour l'exposition si non maîtrisés."
        ]
      },
      {
        title: "Mélange et diffusion (switch)",
        figure: "video-switch",
        body: [
          "Le <b>switch</b> (mélangeur vidéo) sélectionne la source diffusée : cut, fondu (mix), balayages (wipe), incrustations (key, title).",
          "Sources typiques : caméras 1-2-3, <b>PGM</b> (programme diffusé), <b>PVW</b> (prévisualisation), <b>playback</b> (bandes/vidéos projet), <b>graphismes</b> (cartons, sous-titres).",
          "<b>Sync et genlock</b> : en diffusion professionnelle, toutes les sources sont synchronisées pour éviter les sauts d'image au cut.",
          "Les <b>écrans LED</b> et <b>vidéoprojecteurs</b> ont leurs contraintes : distance de projection (calcul du ratio image/distance), muaré entre écran LED et caméra (fréquences de rafraîchissement à harmoniser).",
          "Normes de câblage : <b>SDI</b> (professionnel, longue distance, 12G-SDI pour la 4K), <b>HDMI</b> (courte distance, fragile sur les longs câbles — utiliser des extender HDBaseT ou fibre)."
        ]
      },
      {
        title: "Étalonnage et gestion de la couleur",
        figure: "video-scopes",
        body: [
          "<b>Étalonner</b>, c'est harmoniser les caméras entre elles : même température de couleur, même gamma, mêmes niveaux. Une seule caméra décalée se voit immédiatement au cut.",
          "Étalonner sur une <b>carte grise</b> (ou mires) sous la lumière réelle de la scène, caméra par caméra, à chaque changement de décor ou d'éclairage.",
          "Le <b>waveform monitor</b> affiche la luminance (0–100 IRE) : il objective l'exposition — les visages doivent se situer autour de 50–70 IRE.",
          "<b>Vectorscope</b> : visualise la saturation et les teintes. Les tons chair ont une direction caractéristique (ligne « peau »).",
          "Post-production : étalonnage secondaire (par zones), <b>LUTs</b> (tables de correspondance) pour unifier un rendu, correction des LED (teinte verte parasite).",
          "Sur le direct : un <b>ingénieur image (shading)</b> équilibre les caméras en temps réel depuis la régie — c'est lui qui garantit la cohérence du programme."
        ]
      },
      {
        title: "Écrans, projection et câblage vidéo",
        figure: "video-ecran",
        body: [
          "<b>Projection</b> : la distance = largeur d'image × facteur de lentille (throw ratio). Calculer avant l'installation pour éviter les mauvaises surprises.",
          "<b>Muaré</b> : motif ondulant quand une caméra filme un écran LED. Solution : harmoniser la fréquence de rafraîchissement de l'écran avec la cadence de la caméra (et régler la vitesse d'obturation).",
          "<b>SDI</b> : le standard pro — coaxial 75 Ω, jusqu'à 100 m et plus, le 12G-SDI transporte la 4K. <b>HDMI</b> : pratique mais limité (~10–15 m), connecteurs fragiles.",
          "<b>HDBaseT</b> : transmission HDMI + contrôle sur RJ45 jusqu'à 100 m — solution standard des salles équipées.",
          "<b>Matrices et distributeurs</b> : router les sources vers plusieurs écrans. Toujours vérifier la boucle de synchronisation et les protocoles (EDID).",
          "Contrôle avant représentation : tester chaque écran, chaque retour, chaque source — une image figée ou un écran noir en représentation est le classique de la régie vidéo."
        ]
      },
      {
        title: "Enregistrement et flux",
        figure: "video-workflow",
        body: [
          "<b>Enregistrement iso</b> : chaque caméra enregistrée séparément en plus du programme, pour un remontage en post-production.",
          "<b>ProRes / DNxHD</b> : codecs de montage de qualité ; <b>H.264/H.265</b> : codecs de diffusion et de web. <b>Dimensionner le débit</b> et l'espace disque avant le tournage.",
          "La <b>numérisation</b> vidéo sépare chaque image en <b>luminance</b> (Y, le détail) et <b>chrominance</b> (Cb/Cr, la couleur), avec sous-échantillonnage de la chroma (4:2:2 broadcast, 4:2:0 web). Chaque <b>codec</b> compresse ensuite ce flux en ne gardant que ce qui change.",
          "<b>Streaming</b> : encodage temps réel (OBS, matériel dédié), connexion Internet dédiée et filaire, débit montant suffisant (ex. : 6–10 Mbps pour du 1080p).",
          "Le <b>son de la captation</b> se prend idéalement en double : mix console (propre) + micros d'ambiance (room). Toujours synchroniser via timecode ou claquement (clap).",
          "Sauvegardes : règle du <b>3-2-1</b> — 3 copies, 2 supports différents, 1 hors site. Vérifier la lecture des fichiers avant de démonter."
        ]
      },
      {
        title: "Sécurité et organisation plateau",
        figure: "video-talkback",
        body: [
          "Les <b>caméras sur trépied/pied</b> : lester les pieds en contre-poids, sécuriser les passages de câbles (gaines, rampes) pour éviter les chutes du personnel et du matériel.",
          "Les <b>écrans LED suspendus</b> exigent une étude de charge, des élingues et surettes conformes, souvent validées par la régie technique et la prévention.",
          "Communication : canaux <b>talkback</b> distincts (régie vidéo, sons, lumière, plateau). Vocabulaire standard : « Caméra 1, cadre large… Cut 1… ».",
          "La <b>feuille de conduite</b> vidéo liste les séquences, sources et cartons : elle est distribuée à toutes les régies avant les répétitions.",
          "Après représentation : sauvegarde des rushes, copie du programme, déchargement des cartes avec vérification, rendu du matériel avec contrôle des optiques et filtres."
        ]
      }
    ],
    quiz: [
      {
        q: "Quel câble est le standard professionnel longue distance pour la vidéo ?",
        choices: ["HDMI", "SDI", "RCA", "VGA"],
        answer: 1,
        expl: "Le SDI (coaxial 75 Ω) est le standard professionnel : longue distance sans compression, temps réel, verrouillage sur référence de studio. Le HDMI reste un lien court-couronne, grand public, fragile sur longues distances."
      },
      {
        q: "Quelle vitesse d'obturation est conseillée en 25p ?",
        choices: ["1/25 s", "1/50 s", "1/200 s", "1/1000 s"],
        answer: 1,
        expl: "En 25p, la règle de l'angle de obturation 180° donne 1/50 s : flou de mouvement naturel. Une obturation plus rapide fige trop (image saccadée), plus lente = flou excessif."
      },
      {
        q: "Que signifie PGM en régie vidéo ?",
        choices: ["Le programme diffusé", "Le preview", "Le playback", "Le prompteur"],
        answer: 0,
        expl: "PGM = programme : ce qui est réellement diffusé ou enregistré. PVW (preview) = la source préparée sur le « next ». La switch fait passer une source de PVW à PGM par la transition (cut, fondu, mix)."
      },
      {
        q: "À quoi servent les enregistrements iso ?",
        choices: [
          "À doubler la qualité d'image",
          "À garder chaque caméra séparée pour le montage",
          "À améliorer le son",
          "À compresser le programme"
        ],
        answer: 1,
        expl: "Les enregistrements ISO gardent chaque caméra séparée : au montage, on peut recadrer, refaire la coupe, rattraper une erreur de switch. Coût : débit et supports multipliés par le nombre de caméras."
      },
      {
        q: "Quel problème apparaît quand on filme un écran LED mal réglé ?",
        choices: ["Du bruit de fond", "Du muaré / bandes de balayage", "Une perte de couleur", "Un décalage audio"],
        answer: 1,
        expl: "Filmer un écran LED dont la fréquence de rafraîchissement ne correspond pas à l'obturation → muaré et bandes de balayage. On règle la shutter en multiple de la fréquence de l'écran, ou on synchronise (genlock)."
      },
      {
        q: "Quel est le débit montant minimal raisonnable pour un stream 1080p ?",
        choices: ["0,5 Mbps", "2 Mbps", "6–10 Mbps", "100 Mbps"],
        answer: 2,
        expl: "Pour du 1080p, 6 à 10 Mbps montant est un plancher raisonnable : en dessous, artefacts et images perdues. Toujours tester la connexion du lieu en conditions réelles avant l'événement."
      },
      {
        q: "Que dit la règle du 3-2-1 pour les sauvegardes ?",
        choices: [
          "3 rushes, 2 étalonnages, 1 export",
          "3 copies, 2 supports, 1 hors site",
          "3 caméras, 2 micros, 1 switch",
          "3 cadences, 2 codecs, 1 résolution"
        ],
        answer: 1,
        expl: "3-2-1 : 3 copies du contenu, sur 2 types de supports différents, dont 1 hors site (cloud ou autre bâtiment). Une seule copie = pas de sauvegarde, juste un espoir."
      },
      {
        q: "Comment synchroniser proprement le son d'une captation avec l'image ?",
        choices: [
          "En alignant à l'oreille",
          "Avec un timecode ou un clap au début de chaque prise",
          "En enregistrant sur la carte SD de la caméra uniquement",
          "En doublant la cadence"
        ],
        answer: 1,
        expl: "Un timecode partagé (ou un clap au début de chaque prise) donne un point de synchronisation commun : en post, on aligne les pistes au sample près. Sans ça, synchro à l'oreille = des heures perdues."
      },
      {
        q: "Où doivent se situer les visages sur un waveform monitor ?",
        choices: ["0–10 IRE", "Environ 50–70 IRE", "À 100 IRE", "Peu importe, on voit à l'œil"],
        answer: 1,
        expl: "Sur le waveform monitor, les visages se placent vers 50-70 IRE : c'est là que l'œil attend une peau correctement exposée. Trop haut = brûlé (irrécupérable), trop bas = visages sombres."
      },
      {
        q: "Sur quoi étalonner les caméras en spectacle ?",
        choices: [
          "Sur l'image la plus jolie",
          "Sur une carte grise sous la lumière réelle de la scène",
          "Sur la lumière du jour",
          "Sur le retour du switch"
        ],
        answer: 1,
        expl: "On étalonne toutes les caméras sur une carte grise éclairée par la lumière réelle de la scène : même référence = même couleur entre caméras. Étalonner sur une image « jolie » ne garantit pas l'homogénéité au montage."
      }
    ]
  },
  {
    id: "securite",
    icon: "🦺",
    title: "Sécurité & organisation",
    subtitle: "Prévention, réglementation et conduite d'événement",
    color: "#ef4444",
    crosses: [
      {
        href: "formacaces/",
        icon: "🏗️",
        title: "FormaCaces — Engins & levage",
        sub: "Préparation aux CACES : nacelles R486, chariots R489, grues R483/R490",
        color: "#f59e0b"
      },
      {
        href: "formahab/",
        icon: "💥",
        title: "FormaHab — ATEX & AIPR",
        sub: "Zones à atmosphère explosive et interventions à proximité des réseaux",
        color: "#f59e0b"
      }
    ],
    lessons: [
      {
        title: "Cadre réglementaire et responsabilités",
        figure: "sec-cadre",
        body: [
          "Un spectacle qui accueille du public est un <b>ERP</b> (Établissement Recevant du Public) : capacité maximale affichée, issues et dégagements, éclairage de secours, consignes d'évacuation. Avant l'ouverture, la <b>commission de sécurité</b> visite l'installation : tout ce qui touche au public est réglementé, pas seulement la scène.",
          "L'<b>employeur</b> (organisateur, entreprise) porte une <b>obligation de sécurité</b> envers tous ceux qu'il fait travailler, y compris intermittents et freelances : évaluer les risques, les réduire, former. Déléguer une tâche ne délègue pas la responsabilité.",
          "Côté travailleur : respecter les consignes, ne pas mettre autrui en danger, signaler tout danger constaté. Le <b>droit de retrait</b> permet de cesser le travail en cas de <b>danger grave et imminent</b>, sans sanction : le signaler au chef d'équipe et au référent sécurité.",
          "Sur les montages impliquant plusieurs entreprises (structure, lumière, son…), un <b>coordinateur SPS</b> harmonise les plannings et les zones de travail : on ne démonte pas une toiture au-dessus d'une équipe qui câble.",
          "Les autorisations viennent de la <b>mairie ou de la préfecture</b> (déclaration de manifestation, arrêtés) ; l'<b>inspection du travail</b> contrôle les conditions de travail. Sur le terrain : un référent sécurité identifiable, une main courante, et des contacts d'urgence affichés à la régie."
        ]
      },
      {
        title: "Évaluation des risques et DUERP",
        figure: "sec-duerp",
        body: [
          "Le <b>DUERP</b> (Document Unique d'Évaluation des Risques Professionnels) est <b>obligatoire pour tout employeur</b>, même un seul salarié. Il recense les risques par poste et les mesures de prévention, et se met à jour <b>au moins une fois par an</b> et à chaque changement notable.",
          "La démarche : <b>identifier</b> les dangers poste par poste (régie, perche, plateau, chargement), <b>évaluer</b> chaque risque en croisant <b>gravité × probabilité</b>, puis prioriser. On ne cherche pas le zéro risque, mais les réductions les plus efficaces d'abord.",
          "La hiérarchie de prévention s'impose dans l'ordre : <b>supprimer</b> le risque (down-filling plutôt que grimper), <b>réduire à la source</b> (protections collectives : garde-corps, filets, capots), <b>organiser</b> (rotation, signalisation), et seulement en dernier les <b>EPI</b> (harnais, casque, gants).",
          "Quand des entreprises extérieures interviennent, un <b>plan de prévention</b> est rédigé conjointement : qui fait quoi, avec quels risques croisés (électricité + travail en hauteur), quelles interdictions.",
          "Risques typiques d'un événement : électrique, chute de hauteur et d'objets, circulation d'engins, bruit, public, fatigue et horaires décalés. Documenter chaque incident, même sans blessure : c'est la matière première de la prévention."
        ]
      },
      {
        title: "Travail en hauteur et manutention",
        figure: "sec-hauteur",
        body: [
          "Au-delà de 3 m (règle courante du spectacle), le <b>travail en hauteur</b> exige une plateforme sécurisée (échafaudage avec <b>garde-corps</b>) ou un <b>harnais</b> + <b>longe</b> reliés à un <b>point d'ancrage</b> sérieux (poutre, <b>ligne de vie</b>) — jamais un rail de scène ni une canalette.",
          "Avant chaque montée : EPI <b>vérifiés</b> (date de contrôle du harnais), compétence validée (formation port du harnais, CACES nacelle), météo (vent sur les toits de scène). Une longe trop longue transforme une chute de 2 m en chute de 4 m : se lier court.",
          "<b>Manutention</b> : au-delà d'environ 25 kg, aide mécanique ou binôme. Dos droit, charge près du corps, ne pas pivoter le buste en portant. Les fly-cases se poussent plus qu'ils ne se soulèvent : utiliser rampes et roulettes.",
          "Tout objet suspendu (projecteur, ligne son, drap) reçoit une <b>surette</b> (safety). Colliers serrés, élingues contrôlées, marquage CMU (charge maximale d'utilisation) lisible. Ne jamais rester sous une charge en mouvement : la zone se balise.",
          "Coordination : une seule consigne pour lever/baisser, radio claire (qui parle à qui), un opérateur et un guetteur pour les ponts et moteurs, périmètre matérialisé autour de toute zone de charge suspendue."
        ]
      },
      {
        title: "Public, jauge et gestion des foules",
        figure: "sec-public",
        body: [
          "La <b>jauge</b> est le nombre maximal de personnes admises : elle découle de l'arrêté ERP (surface, issues) et se respecte sans négociation à l'entrée. Le dispositif de sécurité (stewards, agents) est dimensionné sur cette jauge, pas sur les billets vendus.",
          "Devant une scène : la <b>fosse</b> (safety pit) surélevée + <b>barrièrage</b> à T-bar permet aux stewards d'extraire un spectateur en difficulté sans fouler le public. Placement des stewards : face au public, espacés, en contact radio.",
          "Les <b>issues de secours</b> restent dégagées et signalées en permanence (jamais « juste pendant le show »), <b>éclairage de secours</b> testé, sens d'évacuation fléché. Le comptage entrées/sorties suit la jauge en temps réel.",
          "<b>Effets de foule</b> : repérer les signaux d'alerte (compression de la première ligne, spectateurs soulevés, cris de détresse confondus avec l'ambiance). Une consigne simple passée au micro, calmée par l'artiste (« reculez de 3 pas »), sauve plus de vies qu'un mouvement de foule subi.",
          "Le <b>show stop</b> (arrêt du spectacle) est une décision préparée : qui la prend, qui l'annonce, message type prêt. Mieux vaut 10 minutes d'attente qu'une catastrophe : les grands événements s'arrêtent régulièrement pour des raisons de sécurité."
        ]
      },
      {
        title: "Plan d'urgence et secours",
        figure: "sec-urgence",
        body: [
          "Le <b>plan d'urgence</b> est un document court et écrit : qui décide, qui alerte les secours, qui accueille les pompiers, qui fait évacuer, qui s'occupe des artistes. Chaque chef de poste connaît sa ligne. Il se répète (exercice verbal) <b>avant l'ouverture</b>.",
          "Le réflexe de base : <b>protéger</b> (couper la tension, baliser, empêcher l'accès), <b>alerter</b> (SST présent, puis 15 / 18 / 112 avec l'adresse exacte du site et la voie engin), <b>secourir</b> dans les limites de sa formation.",
          "Des <b>SST</b> (sauveteurs secouristes du travail) formés sont présents sur chaque événement, visibles et joignables par radio. Une trousse de premiers soins et un <b>DAE</b> (défibrillateur) identifiés : tout le monde doit savoir où ils sont sans réfléchir.",
          "La <b>voie engin</b> (accès pompiers) reste dégagée en permanence, le <b>point de rassemblement</b> est défini et connu : on y compte le personnel et les artistes. Ne jamais bloquer une issue « 2 minutes » pour un casse : c'est là que les pompiers viendront.",
          "Après chaque incident : soigner, puis <b>écrire</b> (main courante, déclaration d'accident du travail si applicable, photos). Un incident sans blessure qui est documenté évite souvent l'accident suivant."
        ]
      },
      {
        title: "Effets spéciaux : flamme, pyrotechnie, fumées",
        figure: "sec-pyro",
        body: [
          "Tout ce qui peut brûler doit être classé : décors, tentures, toiles = <b>traitement flamme</b> avec classement <b>M1/M2</b> (respectivement incombustible / difficilement inflammable). Le classement se prouve (certificat du fournisseur ou attestation de traitement) et se contrôle en commission.",
          "<b>Pyrotechnie</b> : tir réservé à un <b>artificier habilité</b> (certification, déclaration, plan de tir). Zones de <b>distance de sécurité</b> calculées, stockage réglementé, essais répétés <b>sans public</b> avant la répétition générale.",
          "Pendant le tir : un <b>cerbère</b> surveille chaque zone pyro (personne n'y entre), les <b>extincteurs</b> adaptés sont en place, et la procédure de <b>show stop</b> pyro (coupure générale) est répétée avec la régie lumière.",
          "<b>Fumées et machines</b> : fluides autorisés (fiche technique), ventilation suffisante, information du public et du personnel (asthme, allergies). La détection incendie de l'établissement se gère par procédure écrite avec l'exploitant — jamais en « bidouillant ».",
          "Machines à flamme et faisceaux intenses : distances avec le décor et le public, personne dans le faisceau, coupure feu testée. Règle d'or : un effet spécial qui n'a pas été répété dans les conditions réelles ne passe pas devant le public."
        ]
      },
      {
        title: "Organisation, feuille de route et communication",
        figure: "sec-orga",
        body: [
          "La <b>feuille de route</b> centralise horaires, adresses, contacts (technique, sécurité, artistes), repères d'accès et plans. Chaque intervenant doit pouvoir répondre à « qui j'appelle pour ça ? » sans chercher.",
          "<b>Briefing sécurité</b> chaque matin au montage : risques du jour (hauteur, électricité, engins), zone de premiers soins, canal radio, point de rassemblement. 5 minutes qui évitent l'essentiel des incidents de montage.",
          "<b>Handrail</b> (réunion de fin de journée) : ce qui a été fait, ce qui reste, les incidents, les décisions. Les informations qui ne sont pas partagées à voix haute se perdent au changement d'équipe.",
          "<b>Communication radio</b> : un canal par domaine (électricité, son, lumière, sécurité), discipline d'appel (« Lumière pour régie »). Le <b>référent sécurité</b> reste joignable en permanence, y compris pendant le show.",
          "<b>Planning réaliste</b> : pauses réelles, rotations sur les postes durs (perche, chargement), temps de repos entre deux journées. Un montage qui finit à 4 h du matin prépare un accident à 9 h : l'organisation EST de la sécurité."
        ]
      },
      {
        title: "Santé au travail : fatigue, TMS, audition",
        figure: "sec-sante",
        body: [
          "La <b>fatigue</b> est le premier facteur d'accident du technicien : vigilance réduite, jugement altéré, gestes moins précis. Règle : <b>11 h de repos minimum</b> entre deux prises de poste, rotations et jours off protégés en festival.",
          "Les <b>TMS</b> (troubles musculo-squelettiques) — dos, épaules, poignets — viennent des gestes répétés et des postures : fly-cases, perche, roulage de câbles. Réponses : <b>gestes et postures</b>, <b>aides mécaniques</b>, rotation des tâches, réglage des postes de régie.",
          "L'<b>audition</b> s'use irréversiblement : port de protection devant la façade, en retours et pendant les balances longues. Rappeler la réglementation bruit (limites et obligations de l'exploitant) et l'usage des limiteurs.",
          "<b>Alcool et stupéfiants</b> : interdits pendant le travail, y compris « juste une » avant le show. L'entreprise a un devoir de protection ; les équipeurs ont le droit (et le devoir) d'écarter du travail une personne en insécurité.",
          "Conditions de vie en événement : hydratation, repas chauds à horaires décalés, sanitaires et douches, hébergement digne. Prévention du <b>harcèlement</b> : un référent désigné, une procédure connue, un climat où l'on peut dire les choses."
        ]
      }
    ],
    quiz: [
      {
        q: "Que permet le droit de retrait ?",
        choices: [
          "Quitter son poste à la pause",
          "Cesser le travail en cas de danger grave et imminent",
          "Refuser une tâche désagréable",
          "Partir plus tôt si la journée est finie"
        ],
        answer: 1,
        expl: "Le droit de retrait (Code du travail) permet de cesser le travail face à un <b>danger grave et imminent</b>, sans sanction ni retenue de salaire, à condition de le signaler au chef d'équipe ou au référent sécurité."
      },
      {
        q: "Le DUERP doit être…",
        choices: [
          "Optionnel pour moins de 10 salariés",
          "Mis à jour au moins une fois par an",
          "Réservé au BTP",
          "Rédigé uniquement pour les grands festivals"
        ],
        answer: 1,
        expl: "Le DUERP (document unique) est obligatoire pour tout employeur, même un seul salarié, et se met à jour <b>au moins une fois par an</b>, plus à chaque changement notable de poste, d'organisation ou après accident."
      },
      {
        q: "Quel est l'ordre correct du réflexe de secours ?",
        choices: [
          "Alerter, Protéger, Secourir",
          "Secourir, Alerter, Protéger",
          "Protéger, Alerter, Secourir",
          "Protéger, Secourir, Alerter"
        ],
        answer: 2,
        expl: "L'ordre Protéger → Alerter → Secourir : on ne touche pas à une victime avant d'avoir supprimé le danger (tension, circulation, chute d'objets), et l'alerte se fait avec les bons éléments (adresse exacte, nature, nombre de victimes)."
      },
      {
        q: "Quel est le dernier recours dans la hiérarchie de prévention ?",
        choices: [
          "Supprimer le risque",
          "La protection collective (garde-corps, filets)",
          "L'organisation du travail",
          "Les EPI (harnais, casque…)"
        ],
        answer: 3,
        expl: "La hiérarchie de prévention commence par supprimer le risque et finit par les EPI : un collectif (garde-corps, filet) protège même celui qui est fatigué ou distrait, un EPI dépend de la personne à chaque instant."
      },
      {
        q: "Quelle est la durée de repos minimum entre deux prises de poste ?",
        choices: ["6 h", "8 h", "11 h", "14 h"],
        answer: 2,
        expl: "11 h de repos quotidien minimum entre deux prises de poste (Code du travail). En festival, les nuits enchaînées se planifient : rotations, jours off protégés, aménagement des retours de soirée."
      },
      {
        q: "Qui peut tirer les effets pyrotechniques devant le public ?",
        choices: [
          "Tout technicien expérimenté",
          "Le régisseur général",
          "Un artificier habilité",
          "Le responsable du lieu"
        ],
        answer: 2,
        expl: "Les effets pyrotechniques sont réservés à un <b>artificier habilité</b> : certification, déclaration préfectorale, plan de tir, distances de sécurité calculées, essais répétés sans public. Aucune improvisation, même « juste une gerbe »."
      },
      {
        q: "Le classement M1 / M2 concerne :",
        choices: [
          "Les câbles électriques",
          "La réaction au feu des décors et tentures",
          "Les indices de protection IP des projecteurs",
          "La puissance sonore maximale"
        ],
        answer: 1,
        expl: "M1/M2 classe la <b>réaction au feu</b> des matériaux : M1 = incombustible, M2 = difficilement inflammable. Décors, tentures et toiles doivent être traités et classés, certificat à l'appui — premier point contrôlé par la commission de sécurité."
      },
      {
        q: "À quoi sert la fosse (safety pit) devant la scène ?",
        choices: [
          "Améliorer le son côté public",
          "Permettre aux stewards d'intervenir et d'évacuer un spectateur",
          "Ranger les câbles de façade",
          "Isoler les vibrations de la scène"
        ],
        answer: 1,
        expl: "La fosse (safety pit) surélevée + le barrièrage à T-bar créent un espace de travail pour les stewards : extraire un spectateur en difficulté, raffermir la première ligne, évacuer sans fouler la foule compacte."
      },
      {
        q: "Que contient la feuille de route ?",
        choices: [
          "Uniquement le setlist",
          "Horaires, contacts, adresses et repères de la journée",
          "Le plan de feu uniquement",
          "Les fiches de paie de l'équipe"
        ],
        answer: 1,
        expl: "La feuille de route centralise horaires, contacts, adresses et repères de la journée : chacun sait qui appeler pour chaque problème. Les informations qui restent à l'oral se perdent au changement d'équipe."
      },
      {
        q: "Face à des signaux d'effet de foule (compression de la première ligne), on :",
        choices: [
          "Monte le son pour couvrir la panique",
          "Attend la fin du morceau",
          "Applique la procédure préparée (consigne publique, show stop si besoin)",
          "Demande au public de faire attention"
        ],
        answer: 2,
        expl: "Face à une compression de première ligne, on applique la procédure préparée : consigne au micro (souvent portée par l'artiste), ouverture des flancs, show stop si besoin. C'est une décision répétée, jamais improvisée."
      }
    ]
  }
];
