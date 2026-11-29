/* =====================================================================
   DantePrep — Glossaire des sous-fiches
   Chaque entrée : un terme cliquable dans les fiches, une définition
   claire et un schéma explicatif. Les figures dg-* sont propres au
   glossaire ; les autres réutilisent les schémas existants.
   ===================================================================== */

Object.assign(DIAGRAMS, {

  "dg-mdns": {
    caption: "mDNS : les appareils se publient et se découvrent seuls en broadcast (port 5353) sur le même sous-réseau",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="240" y="120" width="160" height="60" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">SWITCH</text>
  <text x="320" y="164" text-anchor="middle" font-size="11" fill="#9aa2b5">broadcast 5353</text>
  <g font-size="12" text-anchor="middle">
    <rect x="50" y="30" width="130" height="46" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="115" y="58" fill="#e8eaf0">🎹 Console</text>
    <rect x="460" y="30" width="130" height="46" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="525" y="58" fill="#e8eaf0">🎚 Stagebox</text>
    <rect x="50" y="240" width="130" height="46" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="115" y="268" fill="#e8eaf0">🔊 Ampli</text>
    <rect x="460" y="240" width="130" height="46" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="525" y="268" fill="#e8eaf0">💻 PC DVS</text>
  </g>
  <g stroke="#22c55e" stroke-width="2" stroke-dasharray="5 4">
    <line x1="115" y1="76" x2="115" y2="120"/><line x1="115" y1="120" x2="240" y2="140"/>
    <line x1="525" y1="76" x2="525" y2="120"/><line x1="525" y1="120" x2="400" y2="140"/>
    <line x1="115" y1="240" x2="115" y2="200"/><line x1="115" y1="200" x2="240" y2="165"/>
    <line x1="525" y1="240" x2="525" y2="200"/><line x1="525" y1="200" x2="400" y2="165"/>
  </g>
  <rect x="150" y="140" width="340" height="30" rx="6" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="320" y="160" text-anchor="middle" font-size="12" fill="#f59e0b">⚠ découverte limitée au MÊME sous-réseau</text>
</svg>`
  },

  "dg-fanout": {
    caption: "Fan-out : un émetteur peut alimenter plusieurs récepteurs, au-delà de 5 on passe en multicast",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="130" width="150" height="60" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="115" y="156" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">ÉMETTEUR</text>
  <text x="115" y="174" text-anchor="middle" font-size="11" fill="#9aa2b5">8 canaux audio</text>
  <rect x="260" y="130" width="120" height="60" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="320" y="165" text-anchor="middle" font-size="13" fill="#e8eaf0">SWITCH</text>
  <line x1="190" y1="160" x2="260" y2="160" stroke="#22c55e" stroke-width="2"/>
  <g stroke="#22c55e" stroke-width="2">
    <line x1="380" y1="145" x2="460" y2="45"/>
    <line x1="380" y1="152" x2="460" y2="98"/>
    <line x1="380" y1="160" x2="460" y2="150"/>
    <line x1="380" y1="168" x2="460" y2="205"/>
    <line x1="380" y1="175" x2="460" y2="260"/>
  </g>
  <g font-size="12" text-anchor="middle">
    <rect x="460" y="25" width="140" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="530" y="50" fill="#e8eaf0">Récepteur 1</text>
    <rect x="460" y="78" width="140" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="530" y="103" fill="#e8eaf0">Récepteur 2</text>
    <rect x="460" y="130" width="140" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="530" y="155" fill="#e8eaf0">Récepteur 3</text>
    <rect x="460" y="185" width="140" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="530" y="210" fill="#e8eaf0">Récepteur 4</text>
    <rect x="460" y="240" width="140" height="40" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="530" y="262" fill="#f59e0b">Récepteur 5…</text>
    <text x="530" y="278" font-size="10" fill="#fca5a5">⚠ &gt; 5 : passer en multicast</text>
  </g>
</svg>`
  }

});

const GLOSSAIRE = [
  {
    id: "dg-ptp", label: "PTP", scope: ["dante-l1", "dante-l2", "dante-l3"], title: "PTP — Precision Time Protocol", figure: "d1-clock",
    definition: [
      "<b>PTP</b> (IEEE 1588) est le protocole d'<b>horloge commune</b> de Dante : tous les appareils se synchronisent sur une même référence temporelle pour échantillonner au même instant.",
      "Les appareils <b>élisent</b> automatiquement le meilleur horloger : il n'y a qu'<b>UN seul maître</b> à la fois (mode grand maître). La précision atteint environ <b>1 µs</b>.",
      "En pratique : laissez l'élection automatique faire son travail. Ne forcez un maître que sur un appareil stable et toujours présent (console, stagebox principal)."
    ]
  },
  {
    id: "dg-mdns", label: "mDNS", scope: ["dante-l1", "dante-l2", "dante-l3"], title: "mDNS — découverte automatique", figure: "dg-mdns",
    definition: [
      "<b>mDNS</b> (Zeroconf / Bonjour) est le mécanisme par lequel les appareils Dante <b>se publient et se découvrent seuls</b> sur le réseau, sans configurer d'adresse de contrôleur.",
      "Il fonctionne par <b>broadcast</b> sur le <b>port UDP 5353</b> : chaque appareil annonce son nom, ses canaux, ses capacités.",
      "Limite importante : le broadcast ne franchit <b>pas les routeurs</b> — la découverte ne fonctionne qu'entre appareils du <b>même sous-réseau</b>. Entre sous-réseaux, il faut un DNS relais / découverte unicast configurée."
    ]
  },
  {
    id: "dg-autoip", label: "Auto-IP", scope: ["dante-l1", "dante-l2"], title: "Auto-IP — adressage automatique", figure: "d2-ip",
    definition: [
      "<b>Auto-IP</b> (link-local) est le mode d'adressage par défaut de Dante : sans serveur DHCP, chaque appareil se choisit seul une adresse en <b>169.254.x.x</b> et peut dialoguer immédiatement.",
      "C'est pour cela qu'un réseau Dante « branché et ça marche » fonctionne : la découverte mDNS + Auto-IP assurent la mise en route sans aucune configuration.",
      "Sur un réseau géré, on bascule les appareils en <b>DHCP</b> ou en <b>adresses statiques</b> — mais Auto-IP reste le filet de sécurité en dépannage."
    ]
  },
  {
    id: "dg-unicast", label: "unicast", scope: ["dante-l1", "dante-l2"], title: "Unicast — flux point à point", figure: "d1-flows",
    definition: [
      "En <b>unicast</b>, l'émetteur envoie une <b>copie dédiée</b> du flux audio à chaque récepteur. C'est le mode par défaut de Dante.",
      "Ordre de grandeur : un flux unicast de <b>4 canaux</b> non compressés à 48 kHz consomme environ <b>6 Mbit/s</b>.",
      "Simple et robuste, mais si le même flux part vers de nombreux récepteurs, la bande passante se cumule : au-delà de quelques récepteurs, on passe en multicast."
    ]
  },
  {
    id: "dg-multicast", label: "multicast", scope: ["dante-l1", "dante-l2", "dante-l3"], title: "Multicast — un flux partagé", figure: "d2-igmp",
    definition: [
      "En <b>multicast</b>, l'émetteur n'envoie le flux qu'<b>une seule fois</b> ; le switch le duplique uniquement vers les ports qui l'ont demandé (via IGMP).",
      "Un flux multicast Dante transporte <b>8 canaux</b> (contre 4 en unicast). Idéal pour distribuer un même signal vers de nombreux récepteurs.",
      "Attention : le multicast exige un réseau <b>géré</b> avec <b>IGMP snooping</b> correctement configuré, sinon le flux inonde tous les ports."
    ]
  },
  {
    id: "dg-igmp", label: "IGMP", scope: ["dante-l2"], title: "IGMP snooping et querier", figure: "d2-igmp",
    definition: [
      "<b>IGMP</b> est le protocole par lequel les récepteurs déclarent au switch « je veux ce groupe multicast ». Le <b>snooping</b> permet au switch de n'envoyer le flux qu'aux ports concernés.",
      "Il faut <b>un querier</b> sur le réseau (souvent activé sur le switch principal) : sans lui, le snooping ne sait pas qui demande quoi et les flux se dispersent.",
      "Réglages Dante conseillés : snooping activé, querier activé, timer « fast leave » si disponible pour des coupures de flux réactives."
    ]
  },
  {
    id: "dg-vlan", label: "VLAN", scope: ["dante-l2", "dante-l3"], title: "VLAN — réseau virtuel dédié", figure: "d2-vlan",
    definition: [
      "Un <b>VLAN</b> isole logiquement le trafic Dante du reste du réseau (bureau, wifi, contrôle…) sur les mêmes câbles : chaque VLAN est un « réseau virtuel » étiqueté (802.1Q).",
      "Recommandation : un VLAN <b>dédié à l'audio Dante</b>, avec éventuellement un second pour le contrôle (Dante Controller, DSP).",
      "Le QoS DSCP traverse les VLAN ; en revanche, le multicast Dante ne passe pas d'un VLAN à l'autre sans routage spécifique (mDNS inclus)."
    ]
  },
  {
    id: "dg-dscp", label: "DSCP", scope: ["dante-l2"], title: "DSCP — priorités QoS Dante", figure: "d2-qos",
    definition: [
      "<b>DSCP</b> est le marquage de priorité des paquets (Quality of Service) que les switchs utilisent en cas de congestion.",
      "Valeurs recommandées par Audinate : <b>DSCP 56</b> (événements temps réel / PTP), <b>46</b> (audio), <b>34</b> (contrôle), <b>0</b> (autre trafic).",
      "Sur un petit réseau dédié sans congestion, la QoS est facultative ; dès que le réseau est partagé, ces réglages deviennent essentiels pour éviter les décrochages d'horloge et d'audio."
    ]
  },
  {
    id: "dg-latence", label: "latence", scope: ["dante-l1", "dante-l2"], title: "Latence Dante", figure: "d1-latency",
    definition: [
      "La <b>latence</b> Dante est le délai entre l'entrée et la sortie numérique d'un appareil. Valeur par défaut : <b>1 ms</b> (niveau « très bas »).",
      "Elle se compose de la latence d'émission + de réception + du traversée du switch. Plus le réseau est grand, plus on monte : 2 ms, 5 ms… pour de très grands réseaux.",
      "Un <b>buffer</b> plus profond = plus de stabilité mais plus de délai. Pour le FOH c'est invisible ; pour les écoutes in-ear d'un musicien, on reste sur des valeurs basses."
    ]
  },
  {
    id: "dg-flux", label: "flux", scope: ["dante-l1", "dante-l2"], title: "Flux audio (flows)", figure: "d1-flows",
    definition: [
      "Un <b>flux</b> (flow) est un transport de canaux d'un émetteur vers un ou plusieurs récepteurs. Dante Controller crée les <b>routes</b> (émetteur → récepteur) et les flux sous-jacents automatiquement.",
      "Capacités typiques : <b>4 canaux en unicast</b> par flux, <b>8 canaux en multicast</b>. Un route de 8 canaux unicast consomme donc 2 flux.",
      "Le nombre de flux émis/reçus est limité par chaque appareil : les publications et souscriptions se gèrent dans l'onglet Routing de Dante Controller."
    ]
  },
  {
    id: "dg-fanout", label: "fan-out", scope: ["dante-l1"], title: "Fan-out — plusieurs récepteurs", figure: "dg-fanout",
    definition: [
      "Le <b>fan-out</b> désigne le fait qu'un même émetteur alimente <b>plusieurs récepteurs</b> simultanément.",
      "En unicast, chaque récepteur supplémentaire coûte de la bande passante et des flux : Audinate recommande de passer en <b>multicast au-delà d'environ 5 récepteurs</b> pour un même flux.",
      "En multicast, le fan-out est « gratuit » pour l'émetteur : un seul flux envoyé, dupliqué par les switchs grâce à IGMP."
    ]
  },
  {
    id: "dg-eee", label: "EEE", scope: ["dante-l2"], title: "EEE — Energy Efficient Ethernet", figure: "d2-vlan",
    definition: [
      "<b>EEE</b> (802.3az) est une économie d'énergie des switchs qui coupe brièvement les liaisons inactives — incompatible avec l'audio temps réel.",
      "Conséquence Dante : décrochages d'horloge, clics, dropouts intermittents difficiles à diagnostiquer.",
      "Règle : <b>désactiver EEE</b> (aussi appelé Green Ethernet, 802.3az) sur TOUS les ports des switchs du réseau Dante, avant tout autre dépannage."
    ]
  },
  {
    id: "dg-redundance", label: "redondance", scope: ["dante-l2"], title: "Redondance Dante", figure: "d2-redundancy",
    definition: [
      "La <b>redondance</b> Dante duplique chaque flux sur un <b>second réseau physique</b> (primaire + secondaire) : si le primaire tombe, le secondaire prend le relais sans coupure audible.",
      "Règle d'or : les deux réseaux doivent être <b>physiquement séparés</b> (switchs distincts) et <b>jamais reliés</b> entre eux.",
      "Les appareils doivent supporter la redondance (port secondaire) ; Dante Controller permet de vérifier l'état des deux réseaux en temps réel."
    ]
  },
  {
    id: "dg-buffer", label: "buffer", scope: ["dante-l1"], title: "Buffer — mémoire tampon", figure: "d1-latency",
    definition: [
      "Le <b>buffer</b> est la mémoire tampon dans laquelle chaque récepteur stocke les paquets reçus avant de les rejouer : il absorbe la gigue (jitter) du réseau.",
      "Buffer trop court : risques de <b>dropouts</b> si un paquet arrive en retard. Buffer plus long : plus de sécurité, mais <b>latence accrue</b>.",
      "En cas d'instabilité (réseau chargé, vieux switchs), augmenter la latence configurée revient à agrandir ce tampon — dépannage rapide et efficace."
    ]
  },
  {
    id: "dg-dhcp", label: "DHCP", scope: ["dante-l1", "dante-l2"], title: "DHCP — adressage distribué", figure: "d2-ip",
    definition: [
      "<b>DHCP</b> est le service qui distribue automatiquement les adresses IP aux appareils. Sur un réseau Dante géré, on active un serveur DHCP pour le VLAN audio.",
      "Sans DHCP, les appareils retombent en <b>Auto-IP</b> (169.254.x.x) : ça fonctionne, mais les adresses sont moins prévisibles.",
      "Éviter les adresses <b>statiques mal documentées</b> : elles provoquent des conflits. En pratique : DHCP pour tout, ou statiques réservées et tracées."
    ]
  },
  {
    id: "dg-ddm", label: "DDM", scope: ["dante-l3", "dante-examen"], title: "DDM — Dante Domain Manager", figure: "d3-ddm",
    definition: [
      "<b>DDM</b> (Dante Domain Manager) est la plateforme de supervision d'Audinate : elle <b>enrôle les appareils dans des domaines</b> sécurisés, gère les utilisateurs et les permissions.",
      "Elle apporte : authentification, contrôle d'accès par rôle, <b>journalisation</b> (logs), routage inter-domaines et supervision des appareils en temps réel.",
      "Avec DDM, le réseau Dante peut traverser plusieurs sous-réseaux/VLAN : la découverte devient gérée par le serveur, plus par le broadcast mDNS."
    ]
  },
  {
    id: "dg-aes67", label: "AES67", scope: ["dante-l3"], title: "AES67 — interopérabilité audio sur IP", figure: "d3-aes67",
    definition: [
      "<b>AES67</b> est la norme d'interopérabilité audio sur IP : elle définit un socle commun (RTP, PTP, SDP) que plusieurs fabricants implémentent.",
      "Dante est <b>compatible AES67</b> : un appareil Dante en mode AES67 peut échanger de l'audio avec un système d'un autre fabricant conforme (Q-LAN, Ravenna partiellement…).",
      "Points de vigilance : latence et horloge doivent être alignées des deux côtés, et le multicast AES67 exige une configuration IGMP/QoS soignée."
    ]
  },
  {
    id: "dg-st2110", label: "ST 2110", scope: ["dante-l3"], title: "ST 2110 — essences média séparées", figure: "d3-aes67",
    definition: [
      "<b>ST 2110</b> est la suite de normes SMPTE pour les médias sur IP en <b>broadcast</b> : elle transporte les <b>essences séparées</b> (vidéo, audio, ancillary) en flux indépendants.",
      "L'audio ST 2110-30 repose sur <b>AES67</b> : c'est par là que Dante dialogue avec les infrastructures broadcast (matrices IP, caméras, régies).",
      "Différence clé avec Dante « classique » : ST 2110 impose un réseau NMOS/AMWA très structuré (inscription des flux, contrôle central) — typiquement un projet d'ingénierie, pas une installation de scène standard."
    ]
  }
];
