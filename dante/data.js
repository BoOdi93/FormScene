/* =====================================================================
   DantePrep — Contenu pédagogique
   Préparation à la certification Dante (Audinate) — d'après getdante.com
   Chaque fiche est illustrée par un schéma (voir diagrams.js / diagrams2.js)
   ===================================================================== */

const MODULES = [
  {
    id: "dante-l1",
    icon: "🔵",
    title: "Certification Dante — Niveau 1",
    subtitle: "Les fondamentaux : Dante, audio numérique, réseaux IP, Dante Controller",
    color: "#38bdf8",
    lessons: [
      {
        title: "Qu'est-ce que Dante ?",
        figure: "d1-dante",
        body: [
          "<b>Dante</b> (Audinate) est la technologie de référence pour transporter de l'audio professionnel sur un réseau IP standard (Ethernet). Un seul câble par appareil transporte l'audio, l'horloge, le contrôle et parfois l'alimentation (PoE).",
          "Dante n'est <b>pas fermé</b> côté réseau : il utilise IP, UDP, et des standards comme mDNS et PTP. Résultat : n'importe quel switch Gigabit standard peut transporter du Dante.",
          "Les appareils « Dante-enabled » (consoles, stagebox, amplis, processeurs, PC) se connectent tous au même switch et se découvrent automatiquement. Plus de câbles analogiques par canal : un câble Cat5e/6 transporte des centaines de canaux.",
          "Dante est devenu le standard de fait du live et de l'installation : la grande majorité des fabricants (Yamaha, Allen &amp; Heath, Shure, d&amp;b, QSC, Lawo…) propose des produits Dante. C'est pourquoi Audinate a créé une <b>certification officielle</b> reconnue par l'industrie.",
          "Les briques de la gamme : <b>Dante Controller</b> (logiciel de routage, gratuit), <b>Dante Virtual Soundcard</b> (un PC devient un appareil Dante), <b>Dante Via</b> (router les sons d'un ordinateur), <b>Dante Domain Manager</b> (gestion avancée, niveau 3)."
        ]
      },
      {
        title: "L'audio numérique : échantillonnage et flux",
        figure: "d1-audio",
        body: [
          "Pour transporter l'audio sur IP, on le <b>numérise</b> : échantillonnage (fréquence) + quantification (profondeur de bits). Dante fonctionne nativement en <b>48 kHz / 24 bits</b>, la norme professionnelle, avec d'autres fréquences selon les appareils (44,1 / 96 kHz…).",
          "Le calcul à connaître : 48 000 échantillons/s × 24 bits × 2 canaux (stéréo) ÷ 8 = <b>288 000 octets/s</b> par paire stéréo — en pratique on retient <b>≈ 1,5 Mbit/s par canal audio</b> (paquets UDP encapsulés compris).",
          "Les canaux audio sont regroupés dans des <b>paquets UDP</b> : un flux = un groupe de canaux envoyés vers une même destination. C'est ce découpage qui définit la bande passante réelle consommée.",
          "Pas de compression par défaut : Dante transmet de l'audio <b>non compressé, sans perte</b>, avec une latence très faible. C'est la différence majeure avec le streaming Internet.",
          "L'audio Dante n'est <b>pas un fichier</b> : c'est un flux temps réel. Si un paquet est perdu, il est perdu — d'où l'importance d'un réseau sain (câblage propre, switchs corrects, pas de saturation)."
        ]
      },
      {
        title: "Réseaux IP de base pour techniciens",
        figure: "d1-network",
        body: [
          "Chaque appareil Dante possède une <b>adresse IP</b> (ex. 192.168.1.101), un <b>masque</b> (ex. 255.255.255.0) et communique sur un réseau Ethernet. Trois façons d'obtenir son IP : <b>DHCP</b> (un serveur la distribue), <b>statique</b> (fixée manuellement), ou <b>Auto-IP</b> (repli automatique en 169.254.x.x quand rien d'autre n'est disponible).",
          "Sur un réseau Dante simple : un <b>switch Gigabit</b>, des appareils, un ordinateur avec Dante Controller. Pas besoin de routeur ni d'accès Internet : Dante fonctionne en réseau <b>fermé</b>.",
          "<b>Gigabit est la référence</b> pour Dante. Du 100 Mbit/s peut fonctionner pour peu de canaux, mais c'est déconseillé (entêtes de paquets plus lourds en proportion, marge réduite).",
          "La <b>découverte</b> des appareils utilise <b>mDNS (port 5353)</b>, un mécanisme de diffusion local. Il fonctionne uniquement <b>dans le même sous-réseau</b> — un point clé des niveaux 2 et 3.",
          "À retenir pour l'examen : Dante = IP + UDP + mDNS (découverte) + PTP (horloge). Aucun équipement Dante propriétaire n'est nécessaire dans le réseau lui-même."
        ]
      },
      {
        title: "Dante Controller : le poste de pilotage",
        figure: "d1-controller",
        body: [
          "<b>Dante Controller</b> est le logiciel gratuit (Windows / macOS) qui permet de <b>router l'audio</b> : à gauche les émetteurs (Transmitters), en haut les récepteurs (Receivers), et chaque case de la matrice = un abonnement (subscription) d'un canal vers un autre.",
          "Il affiche aussi les <b>états critiques</b> : horloge (qui est maître), latence réelle, erreurs, bande passante (onglet <b>Network Status</b>), et les diagnostics avancés (Latency Monitor, Event Log).",
          "Le routage est <b>entièrement logiciel</b> : changer un patch ne demande aucun recâblage. On peut sauvegarder et rappeler des presets, et rejouer une configuration sur un autre réseau.",
          "Chaque récepteur s'<b>abonne</b> aux canaux qu'il veut recevoir ; Dante Controller reste la référence pour la vision d'ensemble du routage, même si certains appareils gèrent aussi leur patch en face avant.",
          "Réflexe de dépannage niveau 1 : Dante Controller voit l'appareil ? → réseau IP OK, vérifier le routage. Il ne le voit pas ? → problème physique/IP (câble, switch, port mort, mauvais VLAN)."
        ]
      },
      {
        title: "L'horloge PTP : le batteur du réseau",
        figure: "d1-clock",
        body: [
          "Pour que chaque appareil convertisse les échantillons au même rythme, ils doivent partager <b>une horloge commune</b>. Dante utilise <b>PTP (Precision Time Protocol, IEEE 1588)</b> : un appareil devient <b>maître d'horloge</b>, tous les autres s'y synchronisent (esclaves), avec une précision de l'ordre de <b>1 microseconde</b>.",
          "Le maître est <b>élu automatiquement</b> : l'appareil avec la meilleure priorité (puis le plus petit identifiant) gagne. On peut forcer un appareil avec l'option <b>Preferred Master</b> — pratique pour désigner la console comme référence.",
          "<b>Règle d'or : exactement UN maître</b> par réseau Dante. Deux maîtres (par exemple deux réseaux Dante câblés ensemble par erreur) = clics et coupures audio.",
          "Un appareil Dante ne rejoue pas l'audio à l'heure de son horloge locale : il met les paquets en <b>mémoire tampon</b> (buffer) et les rejoue au rythme PTP. C'est ce buffer qui détermine la latence.",
          "Si un appareil perd le maître (câble coupé vers le seul switch, par exemple), il dérive et peut tomber en erreur d'horloge. D'où l'importance d'un réseau bien câblé et, en niveau 2, de la redondance."
        ]
      },
      {
        title: "Latence : comprendre et régler",
        figure: "d1-latency",
        body: [
          "La <b>latence Dante</b> est le temps de traversée du réseau (émetteur → récepteur). La valeur par défaut est <b>1 ms</b> ; 0,5 ms est courant sur des réseaux simples et sains.",
          "La latence règle la taille du <b>buffer de réception</b> : plus elle est basse, plus le système est réactif — mais moins il tolère les à-coups du réseau (switch lent, trafic parasite).",
          "Le réglage se fait par appareil (Device Latency) dans Dante Controller. On reste en pratique à <b>0,5 – 1 ms</b> en live ; descendre très bas (0,25 ms) sans mesurer est risqué.",
          "L'outil de mesure est le <b>Latency Monitor</b> de Dante Controller : il affiche la latence réelle mesurée par appareil et le pourcentage d'utilisation du buffer. On garde une bonne marge (la latence réelle doit rester nettement sous la latence configurée).",
          "Latence totale d'une chaîne : latence Dante + latences de conversion A/N et de traitement DSP de chaque appareil. Pour un retour musicien, on vise quelques millisecondes au total."
        ]
      },
      {
        title: "Flux et bande passante",
        figure: "d1-flows",
        body: [
          "L'audio voyage dans des <b>flux</b> (flows) : un flux = un paquet UDP contenant un groupe de canaux vers une même destination. La taille des flux est limitée, d'où des règles de calcul à connaître.",
          "En <b>unicast</b> : un flux transporte <b>au maximum 4 canaux</b>, soit environ <b>6 Mbit/s</b> (4 × 1,5 Mbit/s). Envoyer 8 canaux en unicast vers un appareil consomme donc 2 flux et ~12 Mbit/s.",
          "En <b>multicast</b> : un flux transporte <b>au maximum 8 canaux</b>. Le multicast envoie une seule copie des paquets sur le réseau, quel que soit le nombre de récepteurs — indispensable au-delà de quelques destinations.",
          "Règle du <b>fan-out</b> : au-delà de <b>5 récepteurs</b> d'une même source, Dante recommande de passer en multicast (sinon l'émetteur sature et lève un avertissement de fan-out).",
          "Le switch compte aussi : chaque port a une limite de flux qu'il peut gérer. Un switch Gigabit bien dimensionné gère sans mal un réseau Dante de spectacle courant — les très grosses configurations passent en multicast (niveau 2)."
        ]
      }
    ],
    quiz: [
      { q: "Quelle est la fréquence d'échantillonnage native de Dante ?", choices: ["44,1 kHz", "48 kHz", "96 kHz", "192 kHz"], answer: 1, expl: "Dante fonctionne nativement à 48 kHz / 24 bits : la fréquence du standard vidéo et professionnel. D'autres fréquences (44,1, 96 kHz) sont possibles, mais tout le réseau doit partager la même." },
      { q: "Quelle bande passante approximative occupe un canal Dante à 48 kHz / 24 bits ?", choices: ["0,15 Mbit/s", "1,5 Mbit/s", "15 Mbit/s", "64 kbit/s"], answer: 1, expl: "Un canal Dante 48 kHz / 24 bits ≈ 1,5 Mbit/s (échantillons + encapsulation). C'est l'ordre de grandeur qui dimensionne le réseau : 4 canaux ≈ 6 Mbit/s, 64 canaux ≈ 96 Mbit/s." },
      { q: "Quel protocole Dante utilise-t-il pour la découverte automatique des appareils ?", choices: ["DHCP", "mDNS (port 5353)", "SNMP", "SIP"], answer: 1, expl: "Dante utilise mDNS (Zeroconf / Bonjour, UDP 5353) pour la découverte automatique : les appareils s'annoncent sans serveur central. C'est pourquoi le multicast doit circuler librement sur le réseau." },
      { q: "Quel logiciel gratuit permet de router l'audio Dante ?", choices: ["Dante Via", "Dante Virtual Soundcard", "Dante Controller", "Dante Director"], answer: 2, expl: "Dante Controller (gratuit, Windows/macOS) est la console de routage : on abonne les sorties aux entrées, on règle la latence, on surveille l'état d'horloge de chaque appareil." },
      { q: "Quel protocole fournit l'horloge commune du réseau Dante ?", choices: ["NTP", "PTP (IEEE 1588)", "SMPTE LTC", "Word Clock via câble coaxial"], answer: 1, expl: "L'horloge commune vient de PTP (IEEE 1588) : tous les appareils échantillonnent sur la même horloge. Sans horloge commune : dérives, clics, flux perdus. C'est le point le plus critique d'un réseau Dante." },
      { q: "Combien de maîtres d'horloge doit avoir un réseau Dante correctement configuré ?", choices: ["Zéro, c'est automatique", "Un seul", "Un par appareil", "Deux pour la redondance"], answer: 1, expl: "Un seul maître d'horloge actif, élu automatiquement par PTP parmi les meilleurs candidats (priorité + précision d'horloge). Deux maîtres qui se disputent = dérives et clics dans tout le réseau." },
      { q: "Quelle est la latence Dante par défaut ?", choices: ["0,25 ms", "0,5 ms", "1 ms", "10 ms"], answer: 2, expl: "La latence par défaut de Dante est de 1 ms de bout en bout : largement suffisant pour le live. Réglable de 0,25 à 5 ms selon la taille du réseau et la qualité des switchs." },
      { q: "Quel outil mesure la latence réelle d'un appareil Dante ?", choices: ["Le VU-mètre de Dante Controller", "Le Latency Monitor", "La commande ping de Windows", "L'oscilloscope de Dante Via"], answer: 1, expl: "Le Latency Monitor de Dante Controller mesure la latence réelle de chaque appareil et affiche la marge restante avant dépassement : l'outil de référence pour diagnostiquer une latence mal tenue." },
      { q: "En unicast, combien de canaux maximum un flux Dante peut-il transporter ?", choices: ["2", "4", "8", "16"], answer: 1, expl: "Un flux unicast Dante transporte au maximum 4 canaux : c'est la taille standard du paquet. Les flux multicast peuvent atteindre 8 canaux." },
      { q: "Au-delà de combien de récepteurs Dante recommande-t-il de passer en multicast ?", choices: ["2", "5", "16", "32"], answer: 1, expl: "Au-delà de 5 récepteurs d'un même flux, Audinate recommande le multicast : en unicast, chaque récepteur reçoit une copie complète du flux, donc 6 récepteurs = 6× la bande passante." }
    ]
  },
  {
    id: "dante-l2",
    icon: "🟣",
    title: "Certification Dante — Niveau 2",
    subtitle: "Réseaux avancés : adressage, switchs gérés, QoS, IGMP, redondance",
    color: "#a855f7",
    lessons: [
      {
        title: "Adressage IP et DHCP",
        figure: "d2-ip",
        body: [
          "Trois modes d'adressage Dante, dans l'ordre de repli : <b>DHCP</b> (si un serveur répond) → <b>adresse statique</b> si configurée → <b>Auto-IP</b> (169.254.x.x) si rien ne répond.",
          "L'<b>Auto-IP</b> est ce qui permet au réseau « plug and play » de fonctionner : deux appareils reliés directement par un câble obtiennent chacun une adresse 169.254.x.x et se découvrent, sans aucun switch ni serveur.",
          "En production, on préfère un <b>plan d'adressage maîtrisé</b> : DHCP avec baux longs sur le réseau Dante, ou adresses statiques documentées. L'essentiel : tous les appareils dans le <b>même sous-réseau</b> pour que la découverte mDNS et le multicast fonctionnent.",
          "Le masque 255.255.255.0 (un /24) donne 254 adresses utiles : largement suffisant pour un spectacle ; les très grosses installations passent en multi-sous-réseaux ou DDM (niveau 3).",
          "Piège classique d'examen : un appareil en 169.254.x.x alors que le reste du réseau est en 192.168.1.x = il n'est pas dans le même sous-réseau → Dante Controller ne le verra pas. Vérifier DHCP/défauts de réseau avant de suspecter l'appareil."
        ]
      },
      {
        title: "Switchs gérés, VLAN et STP",
        figure: "d2-vlan",
        body: [
          "Pour un réseau Dante simple, un switch <b>non géré</b> Gigabit peut suffire. Dès que le réseau grandit (multicast, QoS, VLAN, redondance), le switch <b>géré</b> devient nécessaire.",
          "Les <b>VLAN</b> segmentent le switch en réseaux virtuels isolés : un VLAN Dante, un VLAN contrôle, un VLAN bureautique. Le trafic de chaque VLAN ne se mélange pas avec les autres — sécurité et performance.",
          "Le <b>STP (Spanning Tree Protocol)</b> bloque les boucles physiques du réseau. Sans STP, une boucle = tempête de broadcast = réseau saturé en quelques secondes. Sur un réseau Dante : on active STP, ou on s'assure qu'il n'existe <b>aucune boucle</b>.",
          "<b>EEE (Energy Efficient Ethernet) doit être DÉSACTIVÉ</b> sur les ports Dante : ce mode d'économie d'énergie endort les liens et provoque des pertes de paquets audio et des erreurs d'horloge. C'est une des causes de panne les plus citées.",
          "Autres réglages conseillés : désactiver l'« economy mode » des ports, activer le <b>QoS</b> (fiche suivante), vérifier la gestion multicast (IGMP snooping) et choisir des switchs Gigabit de qualité (smart ou fully managed de marques sérieuses)."
        ]
      },
      {
        title: "QoS : prioriser avec DSCP",
        figure: "d2-qos",
        body: [
          "Sur un réseau qui transporte aussi de la bureautique ou de la vidéo, il faut <b>prioriser</b> les paquets Dante. Le marquage se fait par <b>DSCP</b> (champ de l'en-tête IP).",
          "Valeurs DSCP utilisées par Dante, à connaître par cœur : <b>horloge PTP = 56 (CS7)</b>, <b>audio = 46 (EF)</b>, <b>réservé = 34 (AF41)</b>, <b>autre = 0 (best effort)</b>.",
          "Le switch lit ce marquage et place les paquets dans des <b>files de priorité</b> : la file la plus haute part d'abord. PTP en priorité maximale, car une horloge qui dérive dégrade tout ; l'audio juste en dessous.",
          "Si les switchs ne respectent pas DSCP (QoS désactivée), le réseau peut encore fonctionner à faible charge — mais dès qu'il y a congestion (sauvegardes, flux vidéo), l'audio et l'horloge souffrent les premiers.",
          "À l'examen, on peut demander l'association valeur → rôle : 56 pour l'horloge, 46 pour l'audio, 34 pour les flux réservés, 0 pour le reste."
        ]
      },
      {
        title: "Multicast et IGMP",
        figure: "d2-igmp",
        body: [
          "En <b>unicast</b>, chaque paquet est envoyé à un récepteur précis. En <b>multicast</b>, un paquet est envoyé à une <b>adresse de groupe</b> (plage 224.0.0.0 à 239.255.255.255) et tous les abonnés le reçoivent — une seule copie circule sur chaque lien.",
          "Sans configuration, un switch traite le multicast comme du broadcast : il l'envoie <b>partout</b>, saturant tous les ports. La solution : <b>IGMP Snooping</b> sur le switch, qui observe qui demande quel groupe et n'envoie le multicast qu'aux ports concernés.",
          "Il faut aussi un <b>IGMP Querier</b> (interrogateur) : un équipement qui demande régulièrement aux appareils « quels groupes voulez-vous encore recevoir ? » et purge les abonnements morts. Indispensable dès qu'on utilise le multicast.",
          "Sans querier, l'IGMP snooping finit par « oublier » des abonnements et l'audio coupe de façon aléatoire — un grand classique du dépannage multicast.",
          "Réflexe : multicast = IGMP Snooping + Querier activés, sur des switchs gérés dont on contrôle la configuration. Sinon, rester en unicast pour les petites configurations."
        ]
      },
      {
        title: "Redondance primaire / secondaire",
        figure: "d2-redundancy",
        body: [
          "Les appareils Dante « redundancy capable » ont <b>deux ports réseau</b> : <b>Primary</b> et <b>Secondary</b>. L'audio est envoyé simultanément sur les deux réseaux.",
          "Règle absolue : les réseaux primaire et secondaire doivent être <b>physiquement séparés</b> — deux switchs distincts, jamais de câble entre les deux, jamais partagés. Sinon on crée une boucle et la redondance perd tout son sens.",
          "Si le réseau primaire tombe (switch HS, câble coupé), le récepteur bascule sur le secondaire <b>sans coupure audible</b> : il recevait déjà l'audio en double.",
          "L'horloge suit la même logique : le réseau secondaire a aussi son élection PTP, indépendante du primaire.",
          "En cas de mauvais câblage (primaire et secondaire reliés), symptômes typiques : tempêtes de broadcast, erreurs d'horloge, audio instable. L'examen aime cette question : <b>ne jamais relier les deux réseaux</b>."
        ]
      },
      {
        title: "Outils de diagnostic avancés",
        figure: "d2-tools",
        body: [
          "<b>Dante Virtual Soundcard (DVS)</b> transforme l'audio d'un ordinateur (Windows/macOS) en appareil Dante : <b>64 entrées × 64 sorties</b>. Idéal pour enregistrer un spectacle sur un DAW, jouer des pistes, ou brancher un logiciel sans carte son Dante.",
          "Point d'examen : <b>DVS ne peut pas être l'horloge maître</b> du réseau. Sa priorité d'horloge est au plus bas, et on l'évite comme référence de synchro (les horloges d'un PC sont moins stables qu'un appareil dédié).",
          "<b>Dante Via</b> route les applications d'un ordinateur (navigateur, lecteur, DAW) vers le réseau Dante, canal par canal, sans carte son virtuelle complète.",
          "<b>Dante Controller</b> offre aussi des outils pro : <b>Latency Monitor</b> (latence réelle), <b>Event Log</b> (journal des événements et erreurs), <b>Network Status</b> (bande passante, flux), statistiques par appareil.",
          "Côté réseau, les réflexes du niveau 2 : vérifier les compteurs d'erreurs des ports switch, s'assurer qu'EEE est off, vérifier IGMP snooping + querier si multicast, et tester la redondance en débranchant le primaire."
        ]
      },
      {
        title: "Dimensionner la bande passante",
        figure: "d2-flows",
        body: [
          "Méthode de calcul : <b>bande passante ≈ nombre de canaux × 1,5 Mbit/s</b> (à 48 kHz / 24 bits), additionnée sur chaque lien du chemin.",
          "Exemples : 64 canaux ≈ 96 Mbit/s ; un lien qui transporte 3 flux unicast de 4 canaux (12 canaux) ≈ 18 Mbit/s. Sur un lien Gigabit (1 000 Mbit/s), on garde une large marge — tant qu'on ne cumule pas des centaines de canaux sur le même port.",
          "En <b>unicast</b>, chaque destination reçoit sa propre copie : la bande passante se <b>multiplie par le nombre de récepteurs</b> sur les liens partagés (avant le switch de destination). C'est la limite du fan-out.",
          "En <b>multicast</b>, chaque lien porte <b>une seule copie</b> par flux, quel que soit le nombre de récepteurs : c'est la solution des grosses installations (distribution vers de nombreux amplis, zone par zone).",
          "L'onglet <b>Network Status</b> de Dante Controller affiche la bande passante réelle utilisée par flux : on vérifie qu'on reste loin de la saturation et on surveille les compteurs de pertes de paquets."
        ]
      }
    ],
    quiz: [
      { q: "Quelle adresse un appareil Dante prend-il quand ni DHCP ni IP statique ne sont disponibles ?", choices: ["192.168.0.1", "10.0.0.1", "169.254.x.x (Auto-IP)", "127.0.0.1"], answer: 2, expl: "Sans DHCP ni IP statique, l'appareil s'auto-attribue une adresse 169.254.x.x (Auto-IP / link-local) : le réseau local fonctionne, mais rien ne peut être routé vers l'extérieur." },
      { q: "Pourquoi EEE (Energy Efficient Ethernet) doit-il être désactivé sur un réseau Dante ?", choices: ["Il consomme trop de bande passante", "Il endort les liens et cause des pertes de paquets", "Il bloque mDNS", "Il est incompatible avec le PoE"], answer: 1, expl: "EEE (Energy Efficient Ethernet) endort les liens entre paquets pour économiser l'énergie : sur du temps réel, ça crée des pertes de paquets et des dérives d'horloge. À désactiver sur tous les switchs du réseau Dante." },
      { q: "Quelle est la valeur DSCP des paquets d'horloge PTP Dante ?", choices: ["0", "34", "46", "56"], answer: 3, expl: "Les paquets d'horloge PTP portent DSCP 56 (priorité maximale, classe CS7) : si le réseau les retarde, l'horloge dérive et tout le réseau clique. C'est la priorité la plus haute de la QoS Dante." },
      { q: "Quelle est la valeur DSCP des paquets audio Dante ?", choices: ["46 (EF)", "56 (CS7)", "34 (AF41)", "0"], answer: 0, expl: "Les paquets audio Dante portent DSCP 46 (EF, Expedited Forwarding) : la classe « voix », traitée en priorité par les switchs gérés. C'est la configuration QoS standard recommandée par Audinate." },
      { q: "Que se passe-t-il si un switch sans IGMP snooping reçoit du multicast Dante ?", choices: ["Il le jette", "Il l'envoie sur tous les ports comme un broadcast", "Il le convertit en unicast", "Il bloque l'émetteur"], answer: 1, expl: "Sans IGMP snooping, le switch ne sait pas qui est abonné au multicast : il inonde tous les ports comme un broadcast. Résultat : bande passante saturée, audio qui coupe, réseau instable." },
      { q: "À quoi sert l'IGMP Querier ?", choices: ["À chiffrer le multicast", "À interroger périodiquement les abonnements multicast et purger les morts", "À attribuer les adresses IP", "À élire le maître PTP"], answer: 1, expl: "L'IGMP Querier interroge périodiquement les abonnements multicast pour maintenir la table et purger les abonnés disparus. Sans querier, le snooping n'apprend rien : le multicast redevient de l'inondation." },
      { q: "Comment doivent être câblés les réseaux primaire et secondaire d'un appareil redondant ?", choices: ["Sur le même switch", "Sur deux réseaux totalement séparés, jamais reliés", "En boucle entre les deux switchs", "Peu importe, c'est automatique"], answer: 1, expl: "Primaire et secondaire = deux réseaux <b>totalement séparés</b>, jamais reliés (même indirectement via un autre équipement) : un seul point commun ferait passer le défaut d'un réseau à l'autre." },
      { q: "Combien de canaux Dante Virtual Soundcard peut-elle traiter ?", choices: ["8 × 8", "32 × 32", "64 × 64", "128 × 128"], answer: 2, expl: "Dante Virtual Soundcard transforme un ordinateur en boîtier Dante : 64 entrées × 64 sorties, sans matériel dédié. Idéal pour enregistrer un show sur un laptop ou créer une régie virtuelle." },
      { q: "Peut-on utiliser DVS comme maître d'horloge du réseau ?", choices: ["Oui, c'est même recommandé", "Oui, mais seulement en multicast", "Non, DVS ne peut pas être maître d'horloge", "Seulement avec DDM"], answer: 2, expl: "Non : un ordinateur n'a pas d'horloge suffisamment stable. On désigne toujours un appareil matériel (console, interface, boîtier scène) comme meilleur maître d'horloge du réseau." },
      { q: "12 canaux en unicast représentent environ…", choices: ["1,5 Mbit/s", "6 Mbit/s", "18 Mbit/s", "96 Mbit/s"], answer: 2, expl: "12 canaux × 1,5 Mbit/s ≈ 18 Mbit/s en unicast. Le calcul canaux × 1,5 Mbit/s (à 48 kHz / 24 bits) donne toujours l'ordre de grandeur pour dimensionner une liaison." }
    ]
  },
  {
    id: "dante-l3",
    icon: "🟠",
    title: "Certification Dante — Niveau 3",
    subtitle: "Expert : PTP avancé, multi-sous-réseaux, DDM, AES67 / ST 2110",
    color: "#f97316",
    lessons: [
      {
        title: "PTP avancé : v1 et v2",
        figure: "d3-ptp",
        body: [
          "PTP existe en deux versions majeures, et Dante en utilise <b>deux profils</b> selon la génération du matériel : <b>PTP v1</b> (IEEE 1588-2002) pour les appareils « Brooklyn » (première génération Dante), <b>PTP v2</b> (IEEE 1588-2008) pour les appareils « Ultimo » et « Brooklyn3 ».",
          "Les deux versions <b>ne communiquent pas entre elles</b> : un réseau qui mélange du matériel Brooklyn et Ultimo aura <b>deux maîtres d'horloge</b> (un par version). Les appareils récents le gèrent (ils servent de passerelle ou doublent les deux horloges), mais c'est un point de vigilance en intégration.",
          "L'élection PTP compare : la <b>priorité 1</b>, la <b>classe d'horloge</b>, la <b>précision</b>, la <b>priorité 2</b>, puis l'<b>UUID</b>. L'option <b>Preferred Master</b> force la victoire d'un appareil désigné.",
          "Le grand maître diffuse l'heure par messages <b>Sync/Announce</b> ; les esclaves mesurent l'offset (échange Delay Req/Resp) et se corrigent en continu, avec une précision de l'ordre de la <b>microseconde</b>.",
          "Symptômes d'un problème PTP : clics, dérives, erreurs « clock » dans Dante Controller. Diagnostic : vérifier qu'il n'y a qu'UN grand maître, que le réseau est sain (pas de tempête multicast) et que le statut d'horloge des appareils est Locked."
        ]
      },
      {
        title: "Multi-sous-réseaux et routage",
        figure: "d3-subnets",
        body: [
          "Dante est conçu pour <b>un sous-réseau</b> : la découverte (mDNS) et le multicast n'y circulent que localement. Pour relier plusieurs sous-réseaux (plusieurs bâtiments, plusieurs étages segmentés), deux approches existent.",
          "<b>Routage unicast</b> : les flux audio point-à-point peuvent traverser un routeur (on crée les abonnements en saisissant manuellement l'adresse IP de la destination). Mais : pas de découverte automatique à travers, pas de multicast à travers, et <b>chaque sous-réseau élit son propre maître PTP</b>.",
          "Deux maîtres d'horloge indépendants = horloges qui dérivent l'une par rapport à l'autre. Un flux unicast entre les deux reste jouable, mais l'interopérabilité fine (appareils qui doivent rester verrouillés) devient délicate.",
          "La solution propre, objet du niveau 3 : le <b>Dante Domain Manager</b>, qui fédère plusieurs sous-réseaux dans des domaines administrés, avec horloge et contrôle unifiés par domaine.",
          "À l'examen : savoir qu'un flux unicast peut être routé, que mDNS/multicast ne traversent pas naturellement, et que DDM est la réponse d'Audinate au multi-sous-réseaux."
        ]
      },
      {
        title: "Dante Domain Manager (DDM)",
        figure: "d3-ddm",
        body: [
          "Le <b>Dante Domain Manager</b> est un serveur (logiciel installé sur un serveur Linux / VM, ou version cloud <b>DDM-C</b>) qui apporte la <b>gestion, la sécurité et la supervision</b> à grande échelle.",
          "<b>Domaines</b> : on organise les appareils en domaines logiques (par bâtiment, par événement, par client). Un appareil doit être <b>enrôlé</b> (enrolled) dans un domaine pour être géré ; l'enrôlement se fait avec authentification.",
          "<b>Rôles utilisateurs</b> : admin (tout), concepteur (configurer le routage), opérateur (exploitation lecture / patch limité)… L'accès à chaque domaine est contrôlé par utilisateur — fini les patchs sauvages par n'importe qui sur le réseau.",
          "DDM apporte aussi : la <b>gestion multi-sous-réseaux</b> (les appareils de sous-réseaux différents se routent via le domaine), la <b>journalisation</b> (qui a fait quoi), la sauvegarde/restauration des configurations et le contrôle de l'horloge par domaine.",
          "Conséquence pratique : une fois un appareil enrôlé dans un domaine, il n'est plus accessible « anonymement » sur le réseau. Dante Controller doit s'authentifier auprès du domaine. C'est la sécurité en plus — et une étape de migration à planifier."
        ]
      },
      {
        title: "Dante Director et Managed API",
        figure: "d3-cloud",
        body: [
          "<b>Dante Director</b> est la plateforme <b>cloud</b> d'Audinate pour superviser un parc d'appareils Dante réparti sur plusieurs sites : inventaire centralisé, état de santé, alertes, gestion des firmwares — sans VPN ni serveur local.",
          "Elle complète DDM : là où DDM est un serveur que vous hébergez, Director est un service géré par Audinate, accessible par navigateur.",
          "La <b>Managed API</b> (Dante API) expose le pilotage du parc par programmation : créer des abonnements, lire l'état des appareils, recevoir des événements. Elle permet l'<b>automatisation</b> : scripts de déploiement, intégration avec les systèmes de contrôle, monitoring personnalisé.",
          "Cas d'usage : un intégrateur gère 20 églises et théâtres — Director lui donne la vue globale ; l'API recharge automatiquement le patch « soirée » ou remonte les alertes dans son outil de ticketing.",
          "À retenir niveau 3 : DDM = serveur auto-hébergé (domaines, rôles, multi-sous-réseaux) ; Director = cloud multi-sites ; Managed API = automatisation par programmation."
        ]
      },
      {
        title: "AES67 et SMPTE ST 2110",
        figure: "d3-aes67",
        body: [
          "<b>AES67</b> est la norme d'interopérabilité audio sur IP : elle définit un mode de transport commun (RTP, PTP v2) que plusieurs écosystèmes (Dante, Ravenna, Livewire+…) peuvent parler.",
          "Les appareils Dante compatibles proposent un <b>mode AES67</b> activable par appareil dans Dante Controller. Points d'attention : les flux AES67 sont en <b>multicast</b>, et l'horloge doit être alignée (profils PTP compatibles).",
          "<b>SMPTE ST 2110</b> est le standard du broadcast professionnel : il transporte des « essences » séparées (vidéo, audio, auxiliaire) sur IP, avec PTP comme référence temps. L'audio 2110-30/31 est construit sur AES67.",
          "L'interopérabilité Dante ↔ ST 2110 se fait via des <b>passerelles / cartes d'interface</b> (matrices hybrides, passerelles dédiées, cartes broadcast) : on ne branche pas une console Dante directement sur une infrastructure 2110 sans passerelle.",
          "À l'examen : Dante est l'écosystème dominant du live/install, AES67 est le pont d'interopérabilité, ST 2110 est le monde broadcast. Savoir quel rôle joue chacun et comment ils se connectent."
        ]
      },
      {
        title: "Sécurité du réseau Dante",
        figure: "d3-security",
        body: [
          "<b>Segmenter</b> : le réseau Dante sur un VLAN dédié, isolé de la bureautique et des invités. Moins de trafic parasite, moins de surface d'attaque, des problèmes de QoS évités.",
          "<b>Connaître les ports</b> utilisés par Dante (utile pour les pare-feu) : découverte mDNS <b>UDP 5353</b>, horloge PTP <b>UDP 319–320</b>, audio <b>UDP 14336–14591</b>, plus les ports de contrôle/monitoring et HTTPS pour les services cloud / DDM.",
          "<b>Contrôler l'accès</b> : DDM ajoute l'authentification par utilisateur et par rôle ; sans DDM, n'importe quel ordinateur sur le réseau peut patcher avec Dante Controller. La sécurité physique compte aussi : switchs dans un local fermé, ports inutilisés désactivés.",
          "<b>Journaliser et surveiller</b> : DDM et Dante Director offrent logging et alertes ; sur un réseau simple, on surveille les compteurs d'erreurs des switchs et le journal d'événements de Dante Controller.",
          "<b>Réseau fermé par défaut</b> : un réseau Dante n'a aucun besoin d'accès Internet pour fonctionner. Ne jamais exposer un réseau Dante directement à Internet ni le mélanger à un réseau invité ouvert."
        ]
      }
    ],
    quiz: [
      { q: "Quel profil PTP utilisent les appareils Dante « Brooklyn » (première génération) ?", choices: ["PTP v1", "PTP v2", "NTP", "Les deux simultanément"], answer: 0, expl: "Les appareils « Brooklyn » (1re génération) utilisent PTP v1 (IEEE 1588-2002). Les générations suivantes sont passées à PTP v2 : un réseau mixte exige un grand maître qui gère la traduction." },
      { q: "Quel profil PTP utilisent les appareils Ultimo et Brooklyn3 ?", choices: ["PTP v1", "PTP v2", "GPS", "Word Clock"], answer: 1, expl: "Ultimo et Brooklyn3 utilisent PTP v2 (IEEE 1588-2008) : meilleure précision, messages plus compacts. C'est le profil des appareils Dante actuels." },
      { q: "Qu'est-ce qui ne traverse PAS naturellement un routeur entre deux sous-réseaux Dante ?", choices: ["Les flux unicast", "Le multicast et la découverte mDNS", "Les paquets TCP", "Les adresses IP statiques"], answer: 1, expl: "Un routeur ne fait pas passer le multicast : ni les flux audio multicast, ni la découverte mDNS. Entre deux sous-réseaux, il faut une solution de gestion (DDM) ou des flux en unicast." },
      { q: "Qu'est-ce que Dante Domain Manager ?", choices: ["Un switch Dante dédié", "Un serveur de gestion : domaines, rôles utilisateurs, multi-sous-réseaux, journalisation", "Une carte son virtuelle", "Le nouveau nom de Dante Controller"], answer: 1, expl: "Dante Domain Manager est un serveur de gestion : domaines, rôles utilisateurs, réunion de plusieurs sous-réseaux, journalisation. Il fait passer les flux à travers les routeurs." },
      { q: "Que se passe-t-il quand un appareil est enrôlé dans un domaine DDM ?", choices: ["Il devient invisible", "Il n'est plus accessible sans s'authentifier auprès du domaine", "Il perd son adresse IP", "Il passe automatiquement en AES67"], answer: 1, expl: "Un appareil enrôlé dans un domaine DDM n'est plus accessible librement : toute connexion exige de s'authentifier (identifiants du domaine). C'est la sécurité — et ça bloque les accès sauvages." },
      { q: "Qu'est-ce que Dante Director ?", choices: ["Le manuel de Dante Controller", "La plateforme cloud d'Audinate pour superviser un parc multi-sites", "Un câble de redondance", "Le nom du protocole d'horloge"], answer: 1, expl: "Dante Director est la plateforme cloud d'Audinate : supervision multi-sites, alertes, inventaire du parc, mises à jour — sans serveur local à maintenir." },
      { q: "À quoi sert la Managed API ?", choices: ["À router l'audio en analogique", "À piloter et automatiser un parc Dante par programmation", "À mesurer la latence", "À convertir l'audio en MP3"], answer: 1, expl: "La Managed API (fournie par DDM) permet de piloter un parc Dante par programmation : abonnements, contrôle des appareils, automatisation des routages, intégration show control." },
      { q: "AES67 est…", choices: ["Un codec de compression audio", "La norme d'interopérabilité audio sur IP", "Un switch Gigabit", "Le successeur de Dante"], answer: 1, expl: "AES67 est la norme d'interopérabilité audio sur IP : Dante la supporte nativement, ce qui permet d'échanger l'audio avec Ravenna, Q-LAN ou un réseau ST 2110 via passerelle." },
      { q: "Sur quels ports UDP circulent les paquets audio Dante ?", choices: ["80 et 443", "5353", "319–320", "14336–14591"], answer: 3, expl: "Les paquets audio Dante circulent en UDP sur les ports 14336 à 14591 : à autoriser sur les pare-feu, à connaître pour la QoS et les listes de contrôle d'accès." },
      { q: "Comment un système Dante se connecte-t-il à une infrastructure SMPTE ST 2110 ?", choices: ["Directement, c'est natif", "Via AES67 uniquement, sans matériel", "Via des passerelles / cartes d'interface dédiées", "En remplaçant le PTP par du NTP"], answer: 2, expl: "Vers SMPTE ST 2110 (monde broadcast), on passe par des passerelles ou cartes d'interface dédiées : les deux mondes partagent l'audio (AES67) mais diffèrent dans la signalisation et le PTP." }
    ]
  },
  {
    id: "dante-examen",
    icon: "🎓",
    title: "Passer la certification",
    subtitle: "Le parcours officiel Audinate : inscription, examens, crédits RU / CEU",
    color: "#22c55e",
    lessons: [
      {
        title: "Comment passer la certification Dante",
        figure: "dx-exam",
        body: [
          "La certification Dante est délivrée par <b>Audinate</b> et se passe <b>en ligne</b>, sur le portail de formation officiel (voir <b>audinate.com → Certification</b> et <b>getdante.com</b>). L'inscription est <b>gratuite</b>.",
          "Le parcours : <b>Niveau 1</b> (fondamentaux) → <b>Niveau 2</b> (réseaux avancés : switchs gérés, QoS, IGMP, redondance) → <b>Niveau 3</b> (expert : PTP avancé, multi-sous-réseaux, DDM, AES67/2110) → <b>certification DDM Administrator</b> (spécialisation Dante Domain Manager).",
          "Chaque niveau combine des <b>modules de formation en ligne</b> et un <b>examen QCM</b> à passer à votre rythme. Chaque niveau est le <b>prérequis du suivant</b> : on ne passe pas le niveau 2 sans avoir validé le niveau 1.",
          "La certification donne droit à des <b>crédits de formation continue</b> reconnus par l'industrie : <b>RU (Renewal Units) AVIXA</b> pour le CTS et <b>CEU CEDIA</b>. Valeurs indicatives : Niveau 1 ≈ 5,5 RU / 3,25 CEU ; Niveau 2 ≈ 8 RU / 4 CEU ; Niveau 3 ≈ 6,25 RU / 3,5 CEU ; DDM ≈ 2,75 RU.",
          "Une fois l'examen réussi, le <b>certificat est téléchargeable</b> et votre nom apparaît dans le répertoire des certifiés Audinate — un vrai argument sur un CV de technicien ou d'intégrateur.",
          "Conseil de préparation : refaites les quiz de ce site jusqu'au sans-faute, manipulez Dante Controller sur un vrai réseau (même deux appareils ou DVS suffisent), et lisez les guides officiels sur getdante.com."
        ]
      }
    ],
    quiz: [
      { q: "Où s'inscrit-on pour la certification Dante ?", choices: ["Sur place dans un centre d'examen", "En ligne, gratuitement, sur le portail de certification Audinate", "Par courrier auprès d'AVIXA", "Uniquement via un revendeur"], answer: 1, expl: "La certification Dante s'obtient en ligne, gratuitement, sur le portail Audinate (training.audinate.com) : cours en ligne puis examen par niveau." },
      { q: "Quel est l'ordre correct du parcours de certification ?", choices: ["Niveau 3 → Niveau 2 → Niveau 1", "DDM → Niveau 1 → Niveau 2", "Niveau 1 → Niveau 2 → Niveau 3 → DDM", "On choisit librement l'ordre"], answer: 2, expl: "Le parcours : Niveau 1 (fondamentaux), Niveau 2 (réseaux avancés), Niveau 3 (multi-réseaux), puis la formation Dante Domain Manager." },
      { q: "Le niveau 2 porte principalement sur…", choices: ["Les fondamentaux de Dante Controller", "Les réseaux avancés : switchs gérés, QoS, IGMP, redondance", "AES67 et ST 2110", "La gestion DDM"], answer: 1, expl: "Le niveau 2 couvre les réseaux avancés : switchs gérés, QoS/DSCP, IGMP snooping et querier, redondance primaire/secondaire, dimensionnement de la bande passante." },
      { q: "À quels crédits de formation continue la certification Dante donne-t-elle droit ?", choices: ["RU AVIXA (CTS) et CEU CEDIA", "Des crédits ECTS universitaires", "Des points de fidélité", "Aucun crédit"], answer: 0, expl: "La certification Dante donne droit à des crédits RU AVIXA (pour le CTS) et CEU CEDIA : reconnue par les organisations professionnelles de l'AV." },
      { q: "Quel protocole transporte l'audio dans un flux Dante ?", choices: ["TCP", "UDP sur IP", "SATA", "AES/EBU sur Cat6"], answer: 1, expl: "L'audio Dante circule en UDP sur IP : rapide, sans retransmission (le temps réel prime sur la fiabilité pure), priorisé par DSCP. TCP reste réservé au contrôle et à la configuration." },
      { q: "Un flux unicast de 4 canaux consomme environ…", choices: ["1,5 Mbit/s", "6 Mbit/s", "24 Mbit/s", "100 Mbit/s"], answer: 1, expl: "4 canaux × 1,5 Mbit/s ≈ 6 Mbit/s (à 48 kHz / 24 bits). C'est le calcul de base pour vérifier la capacité d'une liaison ou d'un switch." },
      { q: "Un réseau Dante doit compter…", choices: ["Autant de maîtres d'horloge que d'appareils", "Exactement un maître d'horloge par réseau", "Deux maîtres pour la redondance", "Aucun maître"], answer: 1, expl: "Exactement un maître d'horloge actif, élu automatiquement par PTP : deux maîtres en conflit = dérives et clics. On choisit le meilleur candidat (priorité, horloge matérielle) et on le laisse gouverner." },
      { q: "Les valeurs DSCP des paquets PTP / audio / réservé / autre de Dante sont…", choices: ["0 / 46 / 34 / 56", "56 / 46 / 34 / 0", "46 / 56 / 0 / 34", "34 / 0 / 56 / 46"], answer: 1, expl: "Le tableau QoS Dante : horloge PTP = 56, audio = 46 (EF), réservé = 34, autre = 0. C'est la configuration à appliquer sur tous les switchs gérés du réseau." },
      { q: "Du multicast Dante sans IGMP snooping sur le switch, cela donne…", choices: ["Un réseau plus rapide", "Du multicast envoyé sur tous les ports comme du broadcast", "Rien, c'est automatique", "Une meilleure synchronisation"], answer: 1, expl: "Sans IGMP snooping, le switch inonde le multicast sur tous les ports comme un broadcast : saturation, coupures, réseau instable. Le snooping + querier est obligatoire dès qu'on fait du multicast Dante." },
      { q: "DVS (Dante Virtual Soundcard) ne peut pas…", choices: ["Émettre de l'audio", "Recevoir de l'audio", "Être maître d'horloge du réseau", "Fonctionner sur macOS"], answer: 2, expl: "DVS transforme un ordinateur en boîtier Dante (64×64), mais ne peut pas être maître d'horloge : l'horloge doit venir d'un appareil matériel stable (console, interface)." },
      { q: "Les réseaux primaire et secondaire d'un appareil redondant doivent être…", choices: ["Reliés par un câble entre les deux switchs", "Sur le même switch", "Deux réseaux totalement séparés", "Dans le même VLAN"], answer: 2, expl: "Primaire et secondaire = deux réseaux physiquement séparés, jamais reliés entre eux : le défaut de l'un ne doit jamais contaminer l'autre. C'est tout l'intérêt de la redondance." },
      { q: "Quelle solution Audinate fédère plusieurs sous-réseaux avec rôles utilisateurs et journalisation ?", choices: ["Dante Via", "Dante Domain Manager", "DVS", "ST 2110"], answer: 1, expl: "Dante Domain Manager fédère plusieurs sous-réseaux avec rôles utilisateurs, authentification et journalisation : c'est la solution de gestion de parc (serveur local ou virtuel)." }
    ]
  }
];
