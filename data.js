/* =====================================================================
   Formascène — Contenu pédagogique
   Technicien scène : électricité, son, lumière, vidéo / audiovisuel
   ===================================================================== */

const MODULES = [
  {
    id: "electricite",
    icon: "⚡",
    title: "Électricité",
    subtitle: "Sécurité, réseaux et distributions de scène",
    color: "#f59e0b",
    lessons: [
      {
        title: "Grandeurs électriques fondamentales",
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
        body: [
          "En <b>monophasé</b> : une phase + neutre + terre, 230 V entre phase et neutre. C'est le standard des prises de courant de puissance modérée.",
          "En <b>triphasé</b> : trois phases décalées de 120° + neutre + terre. 400 V entre deux phases, 230 V entre une phase et le neutre.",
          "L'intérêt du triphasé sur scène : répartir les charges sur les trois phases (équilibrage) et alimenter des machines de forte puissance (automates, suiveurs, tableaux lumière).",
          "Le <b>couleur de phase</b> et l'ordre des phases comptent pour les variateurs et moteurs. Toujours vérifier avec un VAT (vérificateur d'absence de tension) avant intervention.",
          "Les connecteurs de puissance courants : P17, P19 (CEE), Powercon, Schuko. Chaque connecteur a un calibre maximal à respecter."
        ]
      },
      {
        title: "Sécurité électrique : les règles d'or",
        body: [
          "Le <b>disjoncteur différentiel 30 mA</b> protège les personnes : il coupe le circuit dès qu'une fuite de courant vers la terre est détectée.",
          "La <b>prise de terre</b> relie les masses métalliques des appareils au sol : elle permet au courant de défaut de s'écouler et de déclencher la protection.",
          "Avant toute intervention : <b>consignation</b> — séparation de la source, condamnation, VAT, mise à la terre si nécessaire.",
          "Ne jamais dépasser le calibre d'une ligne : un prolongateur de 10 A ne supporte pas 16 A, même si la prise « rentre ».",
          "Règle du spectacle : un seul Distribution Boards / tableau par source, aucun cavalier entre deux sources différentes (risque de court-circuit entre régies).",
          "Un choc électrique peut être mortel dès 30 mA à travers le corps. Le corps humain humide voit sa résistance chuter : jamais de manipulation pied nus, dans l'eau ou sur scène détrempée."
        ]
      },
      {
        title: "Distributions et coffrets de scène",
        body: [
          "Le <b>tableau de distribution</b> reçoit la puissance (souvent en triphasé 63 A ou 125 A) et la répartit en départs protégés.",
          "Chaque départ est protégé par un <b>disjoncteur</b> (protection des câbles contre les surcharges et courts-circuits).",
          "Calcul de charge : additionner la puissance de tous les appareils d'un départ, diviser par la tension, et garder une marge de sécurité (~20 %).",
          "Sur scène, les <b>barris de scène</b> et <b>coffrets de distribution</b> alimentent ponts, trusses et régies. Les câbles de puissance passent séparément des signaux pour éviter les parasites.",
          "Traçage : étiqueter chaque départ (source, calibre, usage). Un plan de distribution à jour fait partie du dossier technique du spectacle."
        ]
      }
    ],
    quiz: [
      {
        q: "Quelle formule donne la puissance active en courant alternatif ?",
        choices: ["P = U × I", "P = U × I × cos φ", "P = U / I", "P = R × I"],
        answer: 1
      },
      {
        q: "Un projecteur de 1000 W alimenté en 230 V consomme environ…",
        choices: ["0,23 A", "2,3 A", "4,35 A", "43,5 A"],
        answer: 2
      },
      {
        q: "À partir de quelle intensité traversant le corps le risque devient-il mortel ?",
        choices: ["1 mA", "10 mA", "30 mA", "1 A"],
        answer: 2
      },
      {
        q: "Que signifie consigner un circuit avant intervention ?",
        choices: [
          "Éteindre les projecteurs",
          "Séparer la source, condamner, vérifier l'absence de tension",
          "Mettre un ruban de signalisation",
          "Baisser le disjoncteur général"
        ],
        answer: 1
      },
      {
        q: "Quelle est la tension entre deux phases d'un réseau triphasé standard en France ?",
        choices: ["110 V", "230 V", "400 V", "1000 V"],
        answer: 2
      },
      {
        q: "Pourquoi ne jamais créer de cavalier entre deux sources de courant différentes ?",
        choices: [
          "C'est interdit par le régisseur",
          "Risque de court-circuit entre les deux régimes de neutre",
          "Cela fait sauter les variateurs",
          "Cela dérègle les DMX"
        ],
        answer: 1
      },
      {
        q: "À quoi sert la prise de terre ?",
        choices: [
          "À alimenter les appareils",
          "À écouler le courant de défaut et déclencher la protection",
          "À stabiliser la tension",
          "À éviter les parasites audio"
        ],
        answer: 1
      },
      {
        q: "Un départ est protégé par un disjoncteur 16 A. Quelle charge maximale est raisonnable ?",
        choices: ["16 A permanents, sans marge", "Environ 12–13 A en gardant une marge", "20 A pendant 1 h", "32 A si le câble chauffe peu"],
        answer: 1
      }
    ]
  },

  {
    id: "son",
    icon: "🎚️",
    title: "Son",
    subtitle: "Chaîne audio, microphonie et mixage live",
    color: "#22c55e",
    lessons: [
      {
        title: "La chaîne du son live",
        body: [
          "Le parcours du signal : <b>source → micro/ligne → préamplificateur → console → traitement (EQ, compresseur) → amplification → enceintes</b>.",
          "Deux niveaux de signal coexistent : le niveau <b>micro</b> (très faible, quelques millivolts) et le niveau <b>ligne</b> (professionnel +4 dBu, grand public −10 dBV).",
          "La liaison <b>symétrique</b> (XLR, 3 conducteurs) rejette les parasites par annulation de phase. C'est le standard des longueurs de câble importantes.",
          "La liaison asymétrique (jack mono, RCA) convient aux courtes distances uniquement. Ne jamais transformer une liaison longue en asymétrique.",
          "Le <b>gain staging</b> : régler chaque étage de gain pour que le signal reste fort sans saturer. Le réglage du préamp est la première décision de tout mixage."
        ]
      },
      {
        title: "Microphonie",
        body: [
          "<b>Micro dynamique</b> : robuste, tolère de forts niveaux (SM58 sur voix, SM57 sur caisse claire et amplis). Pas d'alimentation nécessaire.",
          "<b>Micro statique (à condensateur)</b> : plus sensible et plus détaillé (chœurs, prise de son, overheads). Nécessite une alimentation <b>phantom 48 V</b>.",
          "Les <b>micros cravate</b> et <b>micros HF</b> (sans fil) sont omniprésents en théâtre : gérer les fréquences pour éviter les intermodulations, pile neuve chaque représentation.",
          "<b>Techniques de placement</b> : proche (voix, isolant), lointain (prise d'ambiance, choeurs). La règle des 3 pour 1 : la distance entre deux micros doit être au moins 3 fois la distance micro-source pour limiter l'annulation de peigne.",
          "Toujours vérifier la <b>polarité</b> (phase) entre micros proches d'une même source : un micro inversé vide le son d'une source captée par deux."
        ]
      },
      {
        title: "Diffusion et retours",
        body: [
          "Le <b>FA/FO (face/avant de scène)</b> désigne la diffusion principale vers le public. Les <b>retours de scène</b> (wedges) permettent aux artistes de s'entendre.",
          "Les <b>enceintes actives</b> intègrent l'amplification ; les <b>passives</b> nécessitent un ampli externe et un câblage de puissance dimensionné (section en mm², impédance totale ≥ charge mini de l'ampli).",
          "La <b>balance retours / façade</b> : trop de retours = larsen et façade polluée. Les systèmes in-ear réduisent le volume sur scène.",
          "Le <b>larsen (feedback)</b> apparaît quand un micro capte sa propre diffusion : corriger par placement, EQ ciblé (couper la fréquence qui accroche) ou réduction de gain.",
          "Le <b>son d'ambiance / délai</b> : dans les grandes salles, des enceintes décalées nécessitent un retard électronique pour rester synchronisées avec la façade."
        ]
      },
      {
        title: "Signaux, câbles et raccordements",
        body: [
          "<b>XLR</b> : symétrique, pour micro et ligne. <b>Jack 6,35</b> : mono (asymétrique) ou stéréo (TRS symétrique). <b>RCA</b> : grand public, asymétrique.",
          "Attention : un <b>câble HP</b> n'est pas un câble micro ! Le câble HP a deux gros conducteurs sans blindage ; utilisé en micro, il génère ronflette et pertes.",
          "Le <b>Dante / AES67 / AVB</b> : transport du son sur réseau IP. Une console + scène numérique se connecte via un simple câble RJ45 ou fibre, remplaçant des multiboîtiers analogiques.",
          "<b>Boîtier de scène numérique</b> : placé côté plateau, il convertit les micros en flux réseau vers la régie. Toujours tester chaque ligne (signal generator + micro de test).",
          "Bonne pratique : étiqueter les deux extrémités de chaque câble, tester les lignes avant la balance, garder un jeu de câbles de secours préparés."
        ]
      }
    ],
    quiz: [
      {
        q: "Quel connecteur correspond à une liaison symétrique professionnelle ?",
        choices: ["RCA", "Jack mono", "XLR", "Mini-jack 3,5"],
        answer: 2
      },
      {
        q: "Quelle tension d'alimentation phantom est nécessaire aux micros statiques ?",
        choices: ["9 V", "12 V", "24 V", "48 V"],
        answer: 3
      },
      {
        q: "Quel micro choisir pour une voix de chanteur sur scène, robuste et insensible aux larsens ?",
        choices: ["Statique à large membrane", "Dynamique type SM58", "Micro cravate HF", "Micro canon"],
        answer: 1
      },
      {
        q: "Que risque-t-on en utilisant un câble HP comme câble micro ?",
        choices: ["Rien", "Perte de niveau sonore uniquement", "Ronflette et parasites", "Destruction du préampli"],
        answer: 2
      },
      {
        q: "Que signifie FA/FO ?",
        choices: ["Façade / Fond", "Face / Front de scène (diffusion principale)", "Faible / Fort", "Fréquence / Oscillation"],
        answer: 1
      },
      {
        q: "Un micro siffle en larsen. Première action logique ?",
        choices: [
          "Monter le gain du micro",
          "Couper la fréquence fautive à l'EQ ou repositionner le micro",
          "Ajouter un compresseur",
          "Baisser la console en ligne"
        ],
        answer: 1
      },
      {
        q: "Quel niveau correspond au standard professionnel « ligne » ?",
        choices: ["−10 dBV", "+4 dBu", "−60 dB", "0 dB SPL"],
        answer: 1
      },
      {
        q: "Pourquoi appliquer la règle des 3 pour 1 entre deux micros ?",
        choices: [
          "Pour économiser les câbles",
          "Pour limiter l'annulation de phase entre micros",
          "Pour respecter la réglementation",
          "Pour équilibrer les retours"
        ],
        answer: 1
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
        body: [
          "<b>PCE / PAR</b> : projecteur simple, faisceau fixe, utilisé pour la couleur et la texture. Les PAR LED dominent aujourd'hui.",
          "<b>PC (Plano-Convexe)</b> : faisceau doux et homogène, historique du théâtre.",
          "<b>Découpe (profile / source four)</b> : optique à lenses permettant de découper le faisceau (volets), projeter des formes (gobos) et obtenir une image nette. Standard du théâtre pour éclairer un comédien sans débordement.",
          "<b>DEC (Découpe elliptique)</b>, <b>Fresnel</b> (flou doux pour le théâtre), <b>cyclo</b> (éclairage fond de scène), <b>Followspot (suiveur)</b> : faisceau piloté à la main sur un interprète.",
          "Température de couleur : tungstène ≈ 3200 K, LED variable 2700–6500 K, lumière du jour ≈ 5600 K. Cohérence entre sources = couleur homogène sur scène."
        ]
      },
      {
        title: "Protocole DMX512",
        body: [
          "Le <b>DMX512</b> est le protocole universel de pilotage des projecteurs : 512 canaux sur une liaison série 250 kbauds.",
          "Chaque appareil occupe un nombre de canaux selon son mode (ex. : PAR LED 7 canaux : intensité, R, G, B, W, strobe, macro).",
          "Câblage en <b>bus/daisy-chain</b> : un câble DMX part de la console et traverse tous les appareils. Le dernier appareil reçoit une <b>bouchon de terminaison 120 Ω</b>.",
          "Un <b>adresse DMX</b> (adresse de départ) est attribuée à chaque appareil : l'appareil consomme les canaux suivant son mode. Deux appareils sur la même adresse font la même chose (utile pour les symétries).",
          "Câble DMX ≠ câble micro : la norme impose une impédance de 120 Ω. Un XLR audio « qui rentre » n'est pas un câble DMX conforme.",
          "Pour les gros systèmes : <b>RDM</b> (retour d'état et configuration), <b>Art-Net / sACN</b> (DMX sur réseau IP), <b>nodes</b> et <b>splitteurs</b> pour multiplier les univers."
        ]
      },
      {
        title: "Gradation et circuit lumière",
        body: [
          "Les <b>gradateurs</b> (dimmers) varient l'intensité des projecteurs. En tungstène, la gradation fait baisser la température de couleur (le rouge ressort).",
          "Chaque circuit gradé est protégé par un <b>disjoncteur</b> ; la charge maximale par circuit (ex. : 10 A ≈ 2300 W) doit être respectée.",
          "Avec les LED, la gradation se fait directement dans l'appareil (courbe de dimming, 8-bit ou 16-bit pour éviter les sauts à basse intensité).",
          "Le <b>préheat</b> évite l'apparition de filament à froid sur les tungstènes à très basse intensité.",
          "Toujours vérifier le <b>mode de l'appareil</b> et l'adresse avant la conduite : 90 % des « projecteurs HS » en conduite sont des erreurs d'adresse ou de mode."
        ]
      },
      {
        title: "Conduite et écriture lumière",
        body: [
          "La <b>console lumière</b> mémorise des états (cues). Conduire, c'est enchaîner les cues au signal du régisseur (« Go »).",
          "Le <b>pré-rig</b> : accrocher et câbler les projecteurs selon le plan d'accroche, brancher les circuits, adresser les appareils.",
          "Le <b>plan de feu (patch)</b> fait correspondre chaque projecteur à un circuit et un canal de commande : c'est le document de référence de toute l'équipe lumière.",
          "Notions d'écriture : <b>pools de couleur</b>, <b>ambiances</b>, <b>effets</b> (chases, strobes), <b>timing</b> des fondus (fade in/out).",
          "Sécurité : surettes de sécurité (safety bonds) obligatoires sur tout projecteur en hauteur, gants pour les projecteurs chauds, vérification des grilles de protection."
        ]
      }
    ],
    quiz: [
      {
        q: "Combien de canaux contient un univers DMX512 ?",
        choices: ["128", "256", "512", "1024"],
        answer: 2
      },
      {
        q: "Quel projecteur permet de découper le faisceau avec des volets et de projeter des gobos ?",
        choices: ["PAR", "PC", "Découpe (profile)", "Cyclo"],
        answer: 2
      },
      {
        q: "Que place-t-on sur le dernier appareil d'une ligne DMX ?",
        choices: ["Un splitteur", "Un bouchon de terminaison 120 Ω", "Un node Art-Net", "Une surette"],
        answer: 1
      },
      {
        q: "Deux projecteurs réglés sur la même adresse DMX…",
        choices: ["entrent en conflit et clignotent", "font exactement la même chose", "ne s'allument pas", "consomment deux univers"],
        answer: 1
      },
      {
        q: "Un câble XLR audio peut-il servir de câble DMX ?",
        choices: ["Oui, identique", "Oui si court", "Non, impédance non conforme (120 Ω requis)", "Oui avec un adaptateur"],
        answer: 2
      },
      {
        q: "Quelle est la température de couleur approximative du tungstène ?",
        choices: ["2700 K", "3200 K", "5600 K", "6500 K"],
        answer: 1
      },
      {
        q: "Quelle sécurité est obligatoire sur un projecteur accroché en hauteur ?",
        choices: ["Un fusible", "Une surette de sécurité (safety bond)", "Un disjoncteur dédié", "Un étiquetage NF"],
        answer: 1
      },
      {
        q: "Sur une LED à basse intensité qui « saute », quelle amélioration apporter ?",
        choices: ["Ajouter du préheat", "Passer en gradation 16 bits", "Changer d'adresse", "Baisser le disjoncteur"],
        answer: 1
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
        body: [
          "Parcours du signal : <b>caméra → traitement/étalonnage → switch/mélangeur → diffusion (écrans, projection) + enregistrement</b>.",
          "Les résolutions courantes : HD (1920×1080), UHD/4K (3840×2160). Les cadences : 25i/p en Europe (50 Hz), 50p pour un rendu fluide.",
          "<b>Exposition</b> : ouverture (diaphragme), vitesse d'obturation (règle : ≈ 2× la cadence, ex. 1/50 s en 25p), gain/ISO. En spectacle, la lumière change vite : surveiller le zébra et le scopes.",
          "<b>Balance des blancs</b> : la scène mélange tungstène (3200 K) et LED variables. Étalonner sur une carte grise sous la lumière de la scène.",
          "Un <b>retour caméra</b> (viewfinder) et une <b>talkback</b> entre régie vidéo et caméramans sont indispensables en multi-caméras."
        ]
      },
      {
        title: "Mélange et diffusion (switch)",
        body: [
          "Le <b>switch</b> (mélangeur vidéo) sélectionne la source diffusée : cut, fondu (mix), balayages (wipe), incrustations (key, title).",
          "Sources typiques : caméras 1-2-3, <b>PGM</b> (programme diffusé), <b>PVW</b> (prévisualisation), <b>playback</b> (bandes/vidéos projet), <b>graphismes</b> (cartons, sous-titres).",
          "<b>Sync et genlock</b> : en diffusion professionnelle, toutes les sources sont synchronisées pour éviter les sauts d'image au cut.",
          "Les <b>écrans LED</b> et <b>video projecteurs</b> ont leurs contraintes : distance de projection (calcul du ratio image/distance), muaré entre écran LED et caméra (fréquences de rafraîchissement à harmoniser).",
          "Normes de câblage : <b>SDI</b> (professionnel, longue distance, 12G-SDI pour la 4K), <b>HDMI</b> (courte distance, fragile sur les longs câbles — utiliser des extender HDBaseT ou fibre)."
        ]
      },
      {
        title: "Enregistrement et flux",
        body: [
          "<b>Enregistrement iso</b> : chaque caméra enregistrée séparément en plus du programme, pour un remontage en post-production.",
          "<b>ProRes / DNxHD</b> : codecs de montage de qualité ; <b>H.264/H.265</b> : codecs de diffusion et de web. Débit et espace disque à dimensionner avant le tournage.",
          "<b>Streaming</b> : encodage temps réel (OBS, matériel dédié), connexion Internet dédiée et filaire, débit montant suffisant (ex. : 6–10 Mbps pour du 1080p).",
          "Le <b>son de la captation</b> se prend idéalement en double : mix console (propre) + micros d'ambiance (natation/room). Toujours synchroniser via timecode ou claquement (clap).",
          "Sauvegardes : règle du <b>3-2-1</b> — 3 copies, 2 supports différents, 1 hors site. Vérifier la lecture des fichiers avant de démonter."
        ]
      },
      {
        title: "Sécurité et organisation plateau",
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
        answer: 1
      },
      {
        q: "Quelle vitesse d'obturation est conseillée en 25p ?",
        choices: ["1/25 s", "1/50 s", "1/200 s", "1/1000 s"],
        answer: 1
      },
      {
        q: "Que signifie PGM en régie vidéo ?",
        choices: ["Le programme diffusé", "Le preview", "Le playback", "Le prompteur"],
        answer: 0
      },
      {
        q: "À quoi servent les enregistrements iso ?",
        choices: [
          "À doubler la qualité d'image",
          "À garder chaque caméra séparée pour le montage",
          "À améliorer le son",
          "À compresser le programme"
        ],
        answer: 1
      },
      {
        q: "Quel problème apparaît quand on filme un écran LED mal réglé ?",
        choices: ["Du bruit de fond", "Du muaré / bandes de balayage", "Une perte de couleur", "Un décalage audio"],
        answer: 1
      },
      {
        q: "Quel est le débit montant minimal raisonnable pour un stream 1080p ?",
        choices: ["0,5 Mbps", "2 Mbps", "6–10 Mbps", "100 Mbps"],
        answer: 2
      },
      {
        q: "Que dit la règle du 3-2-1 pour les sauvegardes ?",
        choices: [
          "3 rushes, 2 étalonnages, 1 export",
          "3 copies, 2 supports, 1 hors site",
          "3 caméras, 2 micros, 1 switch",
          "3 cadences, 2 codecs, 1 résolution"
        ],
        answer: 1
      },
      {
        q: "Comment synchroniser proprement le son d'une captation avec l'image ?",
        choices: [
          "En alignant à l'oreille",
          "Avec un timecode ou un clap au début de chaque prise",
          "En enregistrent sur la carte SD de la caméra uniquement",
          "En doublant la cadence"
        ],
        answer: 1
      }
    ]
  }
];
