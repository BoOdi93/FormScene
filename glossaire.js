/* =====================================================================
   Formascène — Glossaire des sous-fiches
   Chaque entrée : un terme cliquable dans les fiches, une définition
   claire et un schéma explicatif. Les figures g-* sont propres au
   glossaire ; les autres réutilisent les schémas existants.
   ===================================================================== */

Object.assign(DIAGRAMS, {

  "g-tension": {
    caption: "La tension (U) se mesure au voltmètre ENTRE deux points, en volts",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <circle cx="140" cy="200" r="26" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="140" y="206" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">+</text>
  <circle cx="500" cy="200" r="26" fill="#1f2432" stroke="#2a3040" stroke-width="2"/>
  <text x="500" y="206" text-anchor="middle" font-size="14" fill="#9aa2b5">−</text>
  <line x1="140" y1="174" x2="140" y2="90" stroke="#f59e0b" stroke-width="2"/>
  <line x1="500" y1="174" x2="500" y2="90" stroke="#2a3040" stroke-width="2"/>
  <rect x="230" y="60" width="180" height="60" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="2"/>
  <text x="320" y="86" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">VOLTMÈTRE</text>
  <text x="320" y="106" text-anchor="middle" font-size="12" fill="#e8eaf0">U = 230 V</text>
  <line x1="140" y1="90" x2="230" y2="90" stroke="#f59e0b" stroke-width="2"/>
  <line x1="410" y1="90" x2="500" y2="90" stroke="#2a3040" stroke-width="2"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="140" y="250" text-anchor="middle">Point A</text>
    <text x="500" y="250" text-anchor="middle">Point B</text>
    <text x="320" y="160" text-anchor="middle" fill="#e8eaf0" font-weight="bold">différence de potentiel</text>
    <text x="320" y="300" text-anchor="middle">La tension est toujours mesurée entre DEUX points — jamais « en un point »</text>
  </g>
</svg>`
  },

  "g-courant": {
    caption: "Le courant (I) est le débit d'électrons dans un conducteur, mesuré en ampères",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="130" width="520" height="60" rx="10" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
  <text x="320" y="118" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">Conducteur (câble)</text>
  <g fill="#f59e0b" font-size="18">
    <text x="120" y="167">→</text><text x="200" y="167">→</text><text x="280" y="167">→</text>
    <text x="360" y="167">→</text><text x="440" y="167">→</text><text x="520" y="167">→</text>
  </g>
  <rect x="40" y="30" width="170" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="125" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Source</text>
  <text x="125" y="72" text-anchor="middle" font-size="11" fill="#9aa2b5">pousse les électrons</text>
  <rect x="430" y="30" width="170" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="515" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Récepteur</text>
  <text x="515" y="72" text-anchor="middle" font-size="11" fill="#9aa2b5">convertit (lumière, son…)</text>
  <g font-size="12" fill="#9aa2b5">
    <text x="320" y="230" text-anchor="middle" fill="#e8eaf0" font-weight="bold">I s'exprime en ampères (A)</text>
    <text x="320" y="255" text-anchor="middle">Exemple : 1000 W sur 230 V → I = 1000 / 230 ≈ 4,35 A</text>
    <text x="320" y="285" text-anchor="middle" fill="#fca5a5">Dès 30 mA traversant le corps humain, le danger est mortel</text>
  </g>
</svg>`
  },

  "g-puissance": {
    caption: "Puissance : P = U × I — le réflexe du technicien pour équilibrer une distribution",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="200" y="40" width="240" height="80" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="320" y="75" text-anchor="middle" font-size="24" font-weight="bold" fill="#f59e0b">P = U × I</text>
  <text x="320" y="102" text-anchor="middle" font-size="12" fill="#9aa2b5">Watts = Volts × Ampères</text>
  <g font-size="12" text-anchor="middle">
    <rect x="60" y="180" width="240" height="90" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="180" y="205" font-weight="bold" fill="#e8eaf0">Exemple direct</text>
    <text x="180" y="228" fill="#9aa2b5">Projecteur 1000 W sur 230 V</text>
    <text x="180" y="248" fill="#9aa2b5">I = 1000 / 230 ≈ 4,35 A</text>
    <rect x="340" y="180" width="240" height="90" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="460" y="205" font-weight="bold" fill="#e8eaf0">En alternatif</text>
    <text x="460" y="228" fill="#9aa2b5">P = U × I × cos φ</text>
    <text x="460" y="248" fill="#9aa2b5">(facteur de puissance)</text>
  </g>
  <text x="320" y="300" text-anchor="middle" font-size="12" fill="#f59e0b">Additionner les puissances d'un départ, diviser par la tension → vérifier le calibre</text>
</svg>`
  },

  "g-consignation": {
    caption: "Consignation : 5 étapes obligatoires avant toute intervention sur une installation",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="40" y="50" width="110" height="80" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="95" y="80" font-weight="bold" fill="#38bdf8">1</text>
    <text x="95" y="100" fill="#e8eaf0">Séparation</text>
    <text x="95" y="118" font-size="10" fill="#9aa2b5">ouvrir tous les</text>
    <text x="95" y="131" font-size="10" fill="#9aa2b5">organes de coupure</text>
    <rect x="170" y="50" width="110" height="80" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="225" y="80" font-weight="bold" fill="#38bdf8">2</text>
    <text x="225" y="100" fill="#e8eaf0">Condamnation</text>
    <text x="225" y="118" font-size="10" fill="#9aa2b5">cadenas +</text>
    <text x="225" y="131" font-size="10" fill="#9aa2b5">pancarte</text>
    <rect x="300" y="50" width="110" height="80" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="355" y="80" font-weight="bold" fill="#38bdf8">3</text>
    <text x="355" y="100" fill="#e8eaf0">Identifier</text>
    <text x="355" y="118" font-size="10" fill="#9aa2b5">le circuit</text>
    <text x="355" y="131" font-size="10" fill="#9aa2b5">à consigner</text>
    <rect x="430" y="50" width="110" height="80" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="485" y="80" font-weight="bold" fill="#22c55e">4</text>
    <text x="485" y="100" fill="#e8eaf0">VAT</text>
    <text x="485" y="118" font-size="10" fill="#9aa2b5">vérifier l'absence</text>
    <text x="485" y="131" font-size="10" fill="#9aa2b5">de tension</text>
    <rect x="560" y="50" width="60" height="80" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="590" y="80" font-weight="bold" fill="#22c55e">5</text>
    <text x="590" y="100" fill="#e8eaf0">MALT</text>
    <text x="590" y="118" font-size="10" fill="#9aa2b5">si besoin</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="150" y1="90" x2="170" y2="90"/><line x1="280" y1="90" x2="300" y2="90"/>
    <line x1="410" y1="90" x2="430" y2="90"/><line x1="540" y1="90" x2="560" y2="90"/>
  </g>
  <rect x="40" y="170" width="580" height="110" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="55" y="196" font-weight="bold" fill="#fca5a5">Jamais de VAT sans vérification préalable du VAT lui-même (sur source connue)</text>
    <text x="55" y="220">• Une personne = un cadenas : celui qui consigne est le seul à pouvoir déconsigner</text>
    <text x="55" y="244">• La consignation protège contre une remise en tension involontaire pendant le travail</text>
    <text x="55" y="268">• Déconsignation : retirer MALT, les cadenas, puis remettre en service et signaler</text>
  </g>
</svg>`
  },

  "g-gain": {
    caption: "Le gain règle le niveau d'entrée : assez fort pour le rapport signal/bruit, sans saturer",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="40" y="120" width="120" height="70" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="100" y="150" fill="#e8eaf0">Micro</text>
    <text x="100" y="170" font-size="11" fill="#9aa2b5">signal faible</text>
    <rect x="220" y="120" width="120" height="70" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="280" y="150" font-weight="bold" fill="#f59e0b">GAIN</text>
    <text x="280" y="170" font-size="11" fill="#9aa2b5">préampli</text>
    <rect x="400" y="120" width="200" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="500" y="150" fill="#e8eaf0">Console / DAW</text>
    <text x="500" y="170" font-size="11" fill="#9aa2b5">traitement + enregistrement</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="160" y1="155" x2="220" y2="155"/><line x1="340" y1="155" x2="400" y2="155"/>
  </g>
  <g font-size="12">
    <text x="60" y="60" font-weight="bold" fill="#22c55e">✔ Gain trop FAIBLE</text>
    <text x="60" y="80" fill="#9aa2b5">signal propre mais bruit de fond</text>
    <text x="60" y="100" fill="#9aa2b5">visible au playback (on monte le gain plus tard)</text>
    <text x="360" y="60" font-weight="bold" fill="#ef4444">✘ Gain trop FORT</text>
    <text x="360" y="80" fill="#9aa2b5">saturation / écrêtage dès la source :</text>
    <text x="360" y="100" fill="#9aa2b5">irrécupérable ensuite</text>
  </g>
  <text x="320" y="240" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Cible : crêtes autour de −12 à −6 dBFS, jamais au rouge</text>
  <text x="320" y="280" text-anchor="middle" font-size="11" fill="#9aa2b5">On règle le gain PENDANT la balance, pas pendant le concert</text>
</svg>`
  },

  "g-compresseur": {
    caption: "Le compresseur réduit automatiquement le niveau au-dessus d'un seuil : il lisse la dynamique",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="80" y1="260" x2="300" y2="260" stroke="#2a3040" stroke-width="2"/>
  <line x1="80" y1="260" x2="80" y2="50" stroke="#2a3040" stroke-width="2"/>
  <text x="190" y="290" text-anchor="middle" font-size="11" fill="#9aa2b5">niveau d'entrée →</text>
  <text x="55" y="160" text-anchor="middle" font-size="11" fill="#9aa2b5" transform="rotate(-90 55 160)">niveau de sortie →</text>
  <line x1="80" y1="260" x2="220" y2="120" stroke="#22c55e" stroke-width="2.5"/>
  <text x="185" y="105" font-size="11" fill="#22c55e">linéaire (1:1)</text>
  <line x1="220" y1="120" x2="300" y2="90" stroke="#f59e0b" stroke-width="2.5"/>
  <text x="292" y="70" text-anchor="end" font-size="11" font-weight="bold" fill="#f59e0b">SEUIL</text>
  <line x1="220" y1="120" x2="220" y2="260" stroke="#2a3040" stroke-width="1" stroke-dasharray="4 4"/>
  <g font-size="12" fill="#9aa2b5">
    <rect x="360" y="50" width="240" height="200" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="375" y="75" font-weight="bold" fill="#e8eaf0">Paramètres clés</text>
    <text x="375" y="100">• Seuil : niveau de déclenchement</text>
    <text x="375" y="122">• Ratio : ex. 4:1 → 8 dB au-dessus</text>
    <text x="375" y="140">  du seuil sortent à 2 dB au-dessus</text>
    <text x="375" y="166">• Attack / Release : rapidité</text>
    <text x="375" y="192">• Make-up gain : rattraper le niveau</text>
    <text x="375" y="222" fill="#fca5a5">Trop de compression = son écrasé,</text>
    <text x="375" y="240" fill="#fca5a5">respiration audible (pumping)</text>
  </g>
  <text x="190" y="310" text-anchor="middle" font-size="11" fill="#9aa2b5">Sous le seuil : rien ne change</text>
</svg>`
  },

  "g-preheat": {
    caption: "Le préheat : une tension réduite appliquée aux lampes tungstène en veille pour prolonger leur vie",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="60" y="60" width="140" height="60" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="130" y="85" fill="#e8eaf0">Filament</text>
    <text x="130" y="103" font-size="11" fill="#9aa2b5">tungstène froid</text>
    <rect x="440" y="60" width="140" height="60" rx="8" fill="#1f2432" stroke="#f59e0b"/>
    <text x="510" y="85" fill="#e8eaf0">Filament tiède</text>
    <text x="510" y="103" font-size="11" fill="#f59e0b">résistance réduite</text>
  </g>
  <line x1="200" y1="90" x2="436" y2="90" stroke="#f59e0b" stroke-width="2"/>
  <path d="M 436 84 L 448 90 L 436 96 Z" fill="#f59e0b"/>
  <text x="320" y="78" text-anchor="middle" font-size="11" fill="#f59e0b">préheat ≈ 5-10 % de la tension</text>
  <path d="M 80 200 L 180 200 Q 200 200 220 100 L 320 100" fill="none" stroke="#2a3040" stroke-width="2"/>
  <path d="M 360 200 L 460 200 Q 480 200 500 130 L 600 130" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="240" y="230">sans préheat : appel de courant</text>
    <text x="240" y="246">brutal au premier allumage</text>
    <text x="520" y="230">avec préheat : montée en</text>
    <text x="520" y="246">température douce, choc réduit</text>
  </g>
  <text x="320" y="295" text-anchor="middle" font-size="12" fill="#e8eaf0" font-weight="bold">Filament froid = très faible résistance = pic de courant à l'allumage = lampes qui grillent</text>
  <text x="320" y="313" text-anchor="middle" font-size="11" fill="#9aa2b5">Le préheat maintient le filament légèrement chaud en veille — attention à la lumière parasite en scène</text>
</svg>`
  },

  "g-gel": {
    caption: "Un gel est un filtre coloré devant la source : il transmet sa couleur et absorbe le reste",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="120" width="110" height="70" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="115" y="150" text-anchor="middle" font-size="12" fill="#e8eaf0">Projecteur</text>
  <text x="115" y="170" text-anchor="middle" font-size="11" fill="#9aa2b5">lumière blanche</text>
  <rect x="270" y="90" width="26" height="130" rx="4" fill="#22c55e" opacity="0.85" stroke="#22c55e"/>
  <text x="283" y="70" text-anchor="middle" font-size="11" fill="#9aa2b5">GEL (rouge, bleu, ambre…)</text>
  <text x="283" y="245" text-anchor="middle" font-size="11" fill="#9aa2b5">n° de référence (Lee, Rosco…)</text>
  <g font-size="12" text-anchor="middle" fill="#9aa2b5">
    <text x="420" y="120" fill="#22c55e">→ couleur transmise</text>
    <text x="420" y="170" fill="#fca5a5">→ autres couleurs absorbées</text>
    <text x="420" y="195" fill="#9aa2b5">(transformées en chaleur)</text>
  </g>
  <rect x="480" y="110" width="100" height="90" rx="8" fill="#181c26" stroke="#22c55e" stroke-width="2"/>
  <text x="530" y="150" text-anchor="middle" font-size="13" fill="#22c55e" font-weight="bold">FAISCEAU</text>
  <text x="530" y="172" text-anchor="middle" font-size="12" fill="#e8eaf0">coloré</text>
  <g font-size="11" fill="#9aa2b5">
    <text x="60" y="280">À retenir : les gels se notent au plan de feu (ex. « R80 »), les gels dichroïques (verre) tiennent mieux la chaleur</text>
    <text x="60" y="300">que les gels plastique — et un gel dense fait perdre beaucoup de puissance lumineuse</text>
  </g>
</svg>`
  },

  "g-ouverture": {
    caption: "L'ouverture (f/) règle la quantité de lumière entrante et la profondeur de champ",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g text-anchor="middle" font-size="12">
    <circle cx="140" cy="110" r="55" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
    <circle cx="140" cy="110" r="38" fill="#f59e0b" opacity="0.9"/>
    <text x="140" y="190" fill="#e8eaf0" font-weight="bold">f/1.4 — grand ouvert</text>
    <text x="140" y="208" fill="#9aa2b5">beaucoup de lumière</text>
    <text x="140" y="226" fill="#f59e0b">fond flou (bokeh)</text>
    <circle cx="320" cy="110" r="55" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
    <circle cx="320" cy="110" r="22" fill="#f59e0b" opacity="0.9"/>
    <text x="320" y="190" fill="#e8eaf0" font-weight="bold">f/4 — intermédiaire</text>
    <text x="320" y="208" fill="#9aa2b5">compromis courant</text>
    <text x="320" y="226" fill="#f59e0b">netteté progressive</text>
    <circle cx="500" cy="110" r="55" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
    <circle cx="500" cy="110" r="9" fill="#f59e0b" opacity="0.9"/>
    <text x="500" y="190" fill="#e8eaf0" font-weight="bold">f/16 — presque fermé</text>
    <text x="500" y="208" fill="#9aa2b5">peu de lumière</text>
    <text x="500" y="226" fill="#f59e0b">tout est net devant/derrière</text>
  </g>
  <text x="320" y="270" text-anchor="middle" font-size="12" fill="#e8eaf0" font-weight="bold">Petit chiffre f/ = grande ouverture = plus de lumière + profondeur de champ courte</text>
  <text x="320" y="295" text-anchor="middle" font-size="11" fill="#9aa2b5">Chaque cran (f/2 → f/2.8 → f/4) divise la lumière par 2 — à compenser par obturation ou ISO</text>
</svg>`
  },

  "g-obturation": {
    caption: "L'obturation (vitesse) : durée pendant laquelle le capteur reçoit la lumière",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="40" y="60" width="170" height="130" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="125" y="90" font-weight="bold" fill="#e8eaf0">1/50 s — lente</text>
    <text x="125" y="115" fill="#9aa2b5">beaucoup de lumière</text>
    <text x="125" y="140" fill="#f59e0b">mouvement flou</text>
    <text x="125" y="165" font-size="11" fill="#9aa2b5">standard vidéo (cinéma)</text>
    <rect x="235" y="60" width="170" height="130" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="320" y="90" font-weight="bold" fill="#e8eaf0">1/250 s</text>
    <text x="320" y="115" fill="#9aa2b5">moins de lumière</text>
    <text x="320" y="140" fill="#f59e0b">mouvement net</text>
    <rect x="430" y="60" width="170" height="130" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="515" y="90" font-weight="bold" fill="#e8eaf0">1/2000 s — rapide</text>
    <text x="515" y="115" fill="#9aa2b5">très peu de lumière</text>
    <text x="515" y="140" fill="#f59e0b">mouvement figé</text>
  </g>
  <rect x="40" y="220" width="560" height="80" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="55" y="246" font-weight="bold" fill="#e8eaf0">Règle vidéo : 180°</text>
    <text x="55" y="268">Vitesse ≈ 2 × fréquence d'images : 25 i/s → 1/50 s, 50 i/s → 1/100 s — c'est le rendu « cinéma »</text>
    <text x="55" y="290">Vitesse trop rapide en vidéo = mouvements saccadés (effet « compression du mouvement »)</text>
  </g>
</svg>`
  }

});

const GLOSSAIRE = [
  {
    id: "g-tension", label: "tension", scope: ["electricite"], title: "Tension (U)", figure: "g-tension",
    definition: [
      "La <b>tension</b>, notée <b>U</b>, est la <b>différence de potentiel électrique</b> entre deux points. Elle se mesure en <b>volts (V)</b> avec un voltmètre branché entre ces deux points (en parallèle).",
      "Sur le réseau français : 230 V entre phase et neutre, 400 V entre deux phases. En continu (batteries, LED), on trouve du 12 V, 24 V, 48 V…",
      "Analogie hydraulique : la tension joue le rôle de la pression d'eau dans un tuyau — c'est elle qui « pousse » les électrons.",
      "À retenir : on ne dit jamais « la tension en ce point », on la mesure toujours <b>entre deux points</b> (ex. entre phase et neutre)."
    ]
  },
  {
    id: "g-courant", label: "courant", scope: ["electricite"], title: "Courant (I)", figure: "g-courant",
    definition: [
      "Le <b>courant</b>, noté <b>I</b>, est le <b>débit d'électrons</b> circulant dans un conducteur. Il se mesure en <b>ampères (A)</b> avec un ampèremètre branché <b>en série</b> (ou une pince ampèremétrique).",
      "Le courant fait le travail : c'est lui qui chauffe les filaments, allume les LED, alimente les amplis. Il dépend de la puissance demandée : I = P / U.",
      "Exemple : un projecteur de 1000 W sur 230 V tire ≈ 4,35 A ; une console de 200 W tire moins de 1 A.",
      "Point sécurité : le danger pour la personne dépend du courant qui la traverse — <b>30 mA suffit à être mortel</b>. D'où les différentiels 30 mA."
    ]
  },
  {
    id: "g-puissance", label: "puissance", scope: ["electricite"], title: "Puissance (P)", figure: "g-puissance",
    definition: [
      "La <b>puissance</b>, notée <b>P</b>, mesure l'énergie consommée ou fournie par seconde. Elle se mesure en <b>watts (W)</b>.",
      "En courant continu : <b>P = U × I</b>. En alternatif : <b>P = U × I × cos φ</b>, où cos φ est le facteur de puissance (proche de 1 pour les charges résistives comme les lampes tungstène).",
      "Le réflexe quotidien : additionner les puissances des appareils d'un départ, diviser par la tension pour obtenir l'ampérage, et vérifier que le calibre de protection et la section du câble suffisent (avec ~20 % de marge).",
      "Attention : la puissance <b>active</b> (W) diffère de la puissance <b>apparente</b> (VA) pour les charges électroniques (alimentations à découpage, LED) — sur les grosses distributions, on raisonne en VA."
    ]
  },
  {
    id: "g-resistance", label: "résistance", scope: ["electricite"], title: "Résistance (R)", figure: "elec-ohm",
    definition: [
      "La <b>résistance</b>, notée <b>R</b>, caractérise l'opposition d'un matériau au passage du courant. Elle se mesure en <b>ohms (Ω)</b>.",
      "Elle relie tension et courant par la <b>loi d'Ohm</b> : <b>U = R × I</b>. Une résistance élevée sous une tension donnée laisse passer peu de courant.",
      "En scène, elle explique les <b>pertes en ligne</b> : un câble trop fin ou trop long a une résistance propre qui fait chuter la tension à l'arrivée (échauffement + perte de puissance).",
      "Cas limite utile : le filament d'une lampe tungstène froide a une résistance très faible (d'où le pic de courant à l'allumage — voir la sous-fiche Préheat)."
    ]
  },
  {
    id: "g-triphase", label: "triphasé", scope: ["electricite"], title: "Réseau triphasé", figure: "elec-triphase",
    definition: [
      "Le réseau <b>triphasé</b> comporte <b>trois phases décalées de 120°</b>, plus le neutre et la terre. On a 230 V entre chaque phase et le neutre, <b>400 V entre deux phases</b>.",
      "Intérêts sur scène : <b>répartir les charges</b> sur les trois phases (équilibre) et alimenter les fortes puissances (tableaux lumière, automates, machines).",
      "Le <b>déséquilibre</b> entre phases fait mal travailler le transformateur et peut créer des chutes de tension : on équilibre les départs.",
      "Prudence : l'ordre des phases compte pour les moteurs (sens de rotation) et certains variateurs. Toujours vérifier l'installation au VAT avant intervention."
    ]
  },
  {
    id: "g-differentiel", label: "disjoncteur différentiel", scope: ["electricite"], title: "Différentiel 30 mA", figure: "elec-differentiel",
    definition: [
      "Le <b>disjoncteur différentiel 30 mA</b> compare le courant qui part sur la phase et celui qui revient par le neutre. S'il détecte une <b>fuite</b> (différence) supérieure à 30 mA — par exemple à travers un corps humain — il coupe <b>instantanément</b>.",
      "C'est LA protection des <b>personnes</b>. Les disjoncteurs ordinaires protègent les câbles (surcharges, courts-circuits), pas les personnes.",
      "Sur scène : chaque départ de distribution doit être protégé par un différentiel 30 mA (type A ou AC selon les charges).",
      "Test régulier : le bouton <b>T</b> (test) du différentiel doit le faire déclencher. Un différentiel qui ne teste plus doit être remplacé."
    ]
  },
  {
    id: "g-disjoncteur", label: "disjoncteur", scope: ["electricite"], title: "Disjoncteur", figure: "elec-disjoncteur",
    definition: [
      "Un <b>disjoncteur</b> protège un circuit contre deux défauts : la <b>surcharge</b> (trop d'appareils branchés, déclenchement thermique après un certain temps) et le <b>court-circuit</b> (déclenchement magnétique instantané).",
      "Son <b>calibre</b> (10 A, 16 A, 20 A, 32 A…) doit correspondre à la section des câbles protégés : jamais un 16 A sur un câble prévu pour 10 A.",
      "La <b>courbe C</b> est le standard des distributions spectacle (tolère les appels de courant des lampes et alimentations).",
      "À la différence du fusible, il se réarme d'un simple réenclenchement — mais si ça re-déclenche, il y a une cause : chercher la surcharge ou le défaut avant de remettre."
    ]
  },
  {
    id: "g-consignation", label: "consignation", scope: ["electricite"], title: "Consignation", figure: "g-consignation",
    definition: [
      "La <b>consignation</b> est la procédure qui rend une installation <b>inoffensive</b> pendant un travail : personne ne peut la remettre sous tension par accident.",
      "Les 5 étapes : <b>séparation</b> (ouvrir tous les organes de coupure) → <b>condamnation</b> (cadenas + pancarte) → <b>identification</b> du circuit → <b>VAT</b> (vérification d'absence de tension, avec un VAT testé avant et après) → <b>mise à la terre</b> si nécessaire.",
      "Règle d'or : <b>une personne = un cadenas</b>. Celui qui a consigné est le seul habilité à déconsigner.",
      "Sans habilitation ni procédure : on ne travaille JAMAIS sur une installation sous tension. La consignation est une obligation réglementaire (NF C 18-510)."
    ]
  },
  {
    id: "g-calibre", label: "calibre", scope: ["electricite"], title: "Calibre et section", figure: "elec-cables",
    definition: [
      "Le <b>calibre</b> d'une protection (disjoncteur, fusible) est l'intensité maximale qu'elle laisse passer. La <b>section</b> d'un câble (en mm²) détermine l'intensité qu'il supporte sans s'échauffer.",
      "Correspondances courantes : 1,5 mm² → 10-16 A ; 2,5 mm² → 16-20 A ; 4 mm² → 25-32 A ; 6 mm² → 32-40 A. Le calibre doit TOUJOURS être ≤ à ce que le câble supporte.",
      "Un câble trop chargé chauffe, vieillit, peut fondre et déclencher un incendie — la protection existe pour le câble, pas pour l'appareil.",
      "Rallonges : attention aux enrouleurs restés enroulés (l'échauffement est bien pire) et aux câbles multi-prises surchargés."
    ]
  },
  {
    id: "g-terre", label: "prise de terre", scope: ["electricite"], title: "Prise de terre", figure: "elec-differentiel",
    definition: [
      "La <b>prise de terre</b> relie les masses métalliques des appareils (châssis, ponts, trusses) au sol via un conducteur vert/jaune.",
      "Rôle : en cas de défaut (fil de phase touchant le châssis), le courant de défaut s'écoule vers la terre — ce qui <b>déclenche le différentiel</b> au lieu d'électrifier l'utilisateur qui toucherait la masse.",
      "Sans terre correcte : un défaut invisible rend toutes les masses métalliques dangereuses. Le différentiel peut ne jamais se déclencher tant que personne ne touche.",
      "Vérifications : continuité des masses (testeur), jamais de neutre utilisé comme terre, aucune terre « improvisée »."
    ]
  },
  {
    id: "g-dbu", label: "dBu", scope: ["son"], title: "dBu, dBFS et niveaux", figure: "son-niveaux",
    definition: [
      "<b>dBu</b> : niveau <b>analogique</b>. Référence 0 dBu = 0,775 V. Le niveau professionnel « ligne » est autour de <b>+4 dBu</b> ; le niveau grand public autour de −10 dBV.",
      "<b>dBFS</b> : niveau <b>numérique</b> (Full Scale). 0 dBFS = le maximum absolu que peut coder le système — au-dessus, <b>écrêtage</b> irrécupérable.",
      "Correspondance pratique : +4 dBu ≈ −18 dBFS (marge « headroom » européenne).",
      "Objectif de mixage / d'enregistrement : garder les crêtes vers <b>−12 à −6 dBFS</b>, ne jamais toucher le rouge. Le headroom protège les transitoires (caisse claire, cuivres)."
    ]
  },
  {
    id: "g-gain", label: "gain", scope: ["son"], title: "Gain", figure: "g-gain",
    definition: [
      "Le <b>gain</b> est le réglage d'amplification de l'<b>entrée</b> (préampli console, interface) : il porte le faible signal du micro au niveau ligne utilisable.",
      "Le régler correctement <b>pendant la balance</b> : on demande au musicien de jouer comme en concert, et on vise des crêtes autour de −12 à −6 dBFS, sans rouge.",
      "Gain trop faible : signal noyé dans le bruit de fond du préampli. Gain trop fort : écrêtage dès la source, irrécupérable.",
      "Règle du gain staging : chaque étage (préampli, EQ, compresseur, bus) doit recevoir un niveau sain sans saturer — on règle dans l'ordre, de la source vers la sortie."
    ]
  },
  {
    id: "g-directivite", label: "directivité", scope: ["son"], title: "Directivité des micros", figure: "son-micros",
    definition: [
      "La <b>directivité</b> décrit la sensibilité d'un micro selon la direction d'arrivée du son. Elle se représente par une courbe polaire.",
      "<b>Omni</b> : capte partout (naturel, ambiance, lavalière). <b>Cardioïde</b> : capte devant, rejette l'arrière (standard de la voix). <b>Supercardioïde / hypercardioïde</b> : plus directif, mais avec un petit lobe arrière. <b>Bidirectionnel (figure en 8)</b> : devant et derrière.",
      "Utilité live : choisir la directivité qui <b>isole la source</b> des autres et des retours pour limiter le larsen.",
      "Règle du larsen : le micro capte toujours un peu les enceintes — garder les micros derrière les façades, dos des cardioïdes vers les retours."
    ]
  },
  {
    id: "g-eq", label: "EQ", scope: ["son"], title: "Égalisation (EQ)", figure: "son-eq",
    definition: [
      "L'<b>égalisation (EQ)</b> ajuste le niveau des bandes de fréquences d'un signal : atténuer ou renforcer les graves, médiums, aigus.",
      "Types courants : EQ <b>shelving</b> (plateau sur toute une extrémité du spectre), EQ <b>paramétrique</b> (fréquence + gain + largeur Q, pour cibler une résonance), filtres <b>passe-haut / passe-bas</b> (couper ce qui est inutile).",
      "Réflexe live : <b>couper avant de monter</b> — retirer ce qui gêne (rumeur sous 80 Hz sur une voix, nasillard vers 1-3 kHz) sonne mieux et évite le larsen.",
      "Autre rôle clé : l'EQ sert aussi à <b>corriger l'acoustique</b> de la salle (sonorisation) — on identifie les fréquences qui larsènent et on les atténue de quelques dB."
    ]
  },
  {
    id: "g-compresseur", label: "compression", scope: ["son"], title: "Compresseur / dynamique", figure: "g-compresseur",
    definition: [
      "Le <b>compresseur</b> réduit automatiquement le niveau d'un signal <b>au-dessus d'un seuil</b> : il diminue l'écart entre les passages faibles et forts (la <b>dynamique</b>).",
      "Paramètres : <b>seuil</b> (déclenchement), <b>ratio</b> (réduction appliquée, ex. 4:1), <b>attack/release</b> (rapidité de réaction), <b>make-up gain</b> (rattraper le niveau perdu).",
      "Utilisations live : maintenir une voix régulière dans le mix, contrôler les pointes d'une caisse claire, protéger un système (limiteur en sortie).",
      "Excès typique : compression trop forte = son « écrasé », perte de punch, respiration audible (pumping). On y va doucement et à l'oreille."
    ]
  },
  {
    id: "g-hf", label: "HF", scope: ["son"], title: "Systèmes HF (sans fil)", figure: "son-hf",
    definition: [
      "Un système <b>HF</b> (haute fréquence) transmet l'audio par ondes radio : émetteur (micro main, ceinture) → <b>récepteur</b> → console.",
      "Fréquences utilisées en France (bandes 470-608 MHz notamment) : il faut des fréquences <b>autorisées</b> et <b>coordonnées</b> entre elles — le scan du récepteur et les plans de fréquences évitent les interférences.",
      "Réflexes de terrain : ligne de vue émetteur/récepteur, antennes en hauteur et proches, distance minimale entre récepteurs, batteries chargées, mute des micros inutilisés.",
      "Évolutions : les systèmes numériques et la réglementation changent (libération de bandes au profit du 5G/TV) — vérifier la conformité des fréquences avant chaque tournée."
    ]
  },
  {
    id: "g-symetrique", label: "symétrique", scope: ["son"], title: "Liaison symétrique", figure: "son-cables",
    definition: [
      "Une liaison <b>symétrique</b> transporte le signal sur deux conducteurs (chaud + froid) qui portent le même signal en opposition de phase, plus la masse.",
      "Au bout du câble, le récepteur fait la différence entre les deux : le <b>bruit</b> capté en route (identique sur les deux fils) s'annule — c'est la <b>réjection de mode commun</b>.",
      "Conséquence : les liaisons symétriques (XLR, jack TRS) peuvent être longues sans capter de parasites. Les liaisons <b>asymétriques</b> (RCA, jack TS, guitare) sont limitées à quelques mètres.",
      "En cas de ronflette (50 Hz) : vérifier les masses (boucle de masse), utiliser un DI-box ou un isolateur de masse — ne jamais « régler » le problème en coupant la broche 1 du XLR."
    ]
  },
  {
    id: "g-dmx", label: "DMX", scope: ["lumiere"], title: "DMX512", figure: "lumi-dmx",
    definition: [
      "<b>DMX512</b> est le protocole universel de commande des projecteurs : une trame de 512 canaux, chaque canal de 0 à 255, transmise en continu.",
      "Chaque projecteur est configuré sur une <b>adresse de départ</b> et consomme un nombre de canaux (1 canal pour un dimmer simple, 10-30+ pour une découpe LED).",
      "Topologie en <b>bus</b> (guirlande) : du port DMX vers le premier projecteur, puis de projecteur en projecteur. Terminaison 120 Ω en bout de ligne (souvent un switch XLR).",
      "Câblage : câble data spécifique (110 Ω), jamais du micro ni du hp. Un <b>splitter/amplificateur DMX</b> est nécessaire pour les longues distances et les dérivations. La conduite envoie les valeurs ; l'opérateur patche circuits et adresses."
    ]
  },
  {
    id: "g-gradateur", label: "gradateur", scope: ["lumiere"], title: "Gradateur (dimmer)", figure: "lumi-gradateur",
    definition: [
      "Un <b>gradateur</b> module la puissance électrique envoyée à un projecteur pour régler son intensité. En spectacle, les gradateurs sont regroupés dans des <b>racks</b> (cycles de 12 × 2,3 kW ou 5 kW) pilotés en DMX.",
      "Principe (front de phase) : le gradateur coupe une partie de chaque alternance du 230 V — plus la coupure est précoce, moins la lampe reçoit de puissance.",
      "Conséquences : harmoniques et <b>bruits</b> (les « sifflements » des rampes), charges compatibles tungstène obligatoirement. Les LED gradent en interne (PWM), sans gradateur de puissance.",
      "Règles : jamais de moteur (machines) sur un gradateur, attention aux charges inductives, et répartir les circuits sur les phases de la distribution (équilibre)."
    ]
  },
  {
    id: "g-preheat", label: "préheat", scope: ["lumiere"], title: "Préheat", figure: "g-preheat",
    definition: [
      "Le <b>préheat</b> est une tension réduite (quelques %) maintenue sur les lampes tungstène <b>éteintes</b>, pour garder le filament tiède.",
      "Pourquoi : un filament <b>froid</b> a une résistance très faible ; à l'allumage, le pic de courant est énorme et casse les filaments (les lampes grillent presque toujours à l'allumage). Le préheat réduit ce choc.",
      "Réglage : au niveau du dimmer, par circuit — typiquement 5 à 10 %. Compromis : trop de préheat = lumière parasite visible en scène (filaments rouges).",
      "À retenir : préheat = durée de vie des tungstène + moins d'appels de courant au premier allumage ; inutile sur les LED."
    ]
  },
  {
    id: "g-kelvin", label: "kelvin", scope: ["lumiere"], title: "Température de couleur (kelvin)", figure: "lumi-kelvin",
    definition: [
      "La <b>température de couleur</b>, en <b>kelvins (K)</b>, décrit la teinte de la lumière blanche : plus la valeur est basse, plus la lumière paraît <b>chaude</b> (orange) ; plus elle est haute, plus elle est <b>froide</b> (bleue).",
      "Repères : bougie ≈ 1800 K ; tungstène ≈ 3200 K ; lumière du jour ≈ 5600 K ; ciel ombragé > 7000 K.",
      "En vidéo : la caméra doit être <b>balancée</b> sur la température dominante, sinon l'image vire (orange / bleu). Mélanger des sources de températures différentes = corrections au gel (CTO/CTB) ou à l'étalonnage.",
      "Les projecteurs LED offrent une température réglable (bi-color 3200-5600 K, ou RGBW complet) — un gros avantage d'adaptation au décor et à la captation."
    ]
  },
  {
    id: "g-gel", label: "gel", scope: ["lumiere"], title: "Gels et filtres couleur", figure: "g-gel",
    definition: [
      "Un <b>gel</b> est une feuille colorée placée devant un projecteur : il <b>transmet</b> sa couleur et <b>absorbe</b> les autres (d'où un échauffement et une perte de puissance).",
      "Chaque fabricant (Lee, Rosco…) a un <b>catalogue numéroté</b> — les numéros se notent au plan de feu (ex. « L201 »).",
      "Gels de <b>conversion</b> : CTO (vers le chaud) et CTB (vers le froid) pour harmoniser des températures de couleur différentes.",
      "En pratique : les gels plastique fondent sur les sources très chaudes (on les monte à distance du verre), et les LED remplacent souvent les gels par du mélange RGB/CMY directement dans l'appareil."
    ]
  },
  {
    id: "g-accroche", label: "accroche", scope: ["lumiere"], title: "Accroche et sécurité mécanique", figure: "lumi-truss",
    definition: [
      "L'<b>accroche</b> désigne la fixation d'un projecteur sur une structure (truss, tube, poutre) : pince, collier, éclair à clé, sangles.",
      "Sécurité non négociable : chaque projecteur est accroché avec une <b>élingue de sécurité</b> (sangle acier) indépendante, attachée à la structure — si la pince lâche, l'élingue retient l'appareil.",
      "Pré-rig : on prépare les projecteurs (accroche + câblage + adresse) au sol sur une potence, puis on hisse l'ensemble — plus sûr et plus rapide qu'accrocher en hauteur.",
      "Autres règles : charge admissible de la truss à respecter, sécurité sur tout ce qui survole le public, contrôle visuel avant chaque levée et après chaque déplacement."
    ]
  },
  {
    id: "g-led", label: "LED", scope: ["lumiere"], title: "Projecteurs LED", figure: "lumi-led",
    definition: [
      "Les projecteurs <b>LED</b> produisent la lumière par des diodes électroluminescentes — plus de filament ni d'arc : consommation réduite, chaleur faible, durée de vie longue.",
      "Couleur : LED mono-couleur (blanc chaud ou froid), <b>bi-color</b> (chaud + froid mélangeables), ou <b>RGB / RGBW / RGBA</b> pour le mélange direct des teintes. Certaines découpes professionnelles font du CMY.",
      "Gradation : interne et électronique (PWM). Attention aux courbes de gradation et à la fréquence de PWM — visibles en caméra (bandes de scintillement) si mal réglée.",
      "Points de vigilance live : le rendu des couleurs (IRC/CRI variable selon les modèles), la qualité du mélange (ombre multicolore à courte distance), et la puissance réelle souvent surévaluée par les fiches commerciales."
    ]
  },
  {
    id: "g-ouverture", label: "ouverture", scope: ["video"], title: "Ouverture (diaphragme)", figure: "g-ouverture",
    definition: [
      "L'<b>ouverture</b> est le diamètre d'ouverture du diaphragme de l'objectif, exprimé en <b>f/</b> : f/1.4 (grand ouvert), f/2.8, f/4, f/8, f/16…",
      "Deux effets : <b>la lumière</b> (chaque cran f/2 → f/2.8 divise la lumière entrante par 2) et la <b>profondeur de champ</b> (grande ouverture = sujet net + fond flou ; petite ouverture = tout net).",
      "En captation spectacle : on ouvre souvent à fond (salles sombres), ce qui rend la mise au point critique — d'où l'intérêt du focus assist / peaking.",
      "L'ouverture travaille toujours avec l'obturation et l'ISO : le <b>triangle d'exposition</b>. Modifier un paramètre se compense par un autre."
    ]
  },
  {
    id: "g-obturation", label: "obturation", scope: ["video"], title: "Obturation (vitesse)", figure: "g-obturation",
    definition: [
      "L'<b>obturation</b> est le temps pendant lequel le capteur est exposé à la lumière : 1/50 s, 1/250 s, 1/2000 s…",
      "Effets : vitesse <b>lente</b> = plus de lumière mais flou de mouvement ; vitesse <b>rapide</b> = moins de lumière mais mouvement figé.",
      "En vidéo, la règle du <b>180°</b> donne le rendu cinéma naturel : vitesse ≈ 2 × la fréquence d'images (25 i/s → 1/50 s). On n'y touche que pour un effet voulu.",
      "Cas d'école captation concert : éviter de synchroniser la vitesse avec la fréquence des LED/scènes lumineuses (scintillement) — ajuster légèrement la vitesse ou la fréquence PWM des projecteurs."
    ]
  },
  {
    id: "g-iso", label: "ISO", scope: ["video"], title: "Sensibilité ISO", figure: "video-exposition",
    definition: [
      "L'<b>ISO</b> mesure la sensibilité du capteur : plus l'ISO monte, moins il faut de lumière — mais plus le <b>bruit</b> (grain) apparaît.",
      "Ordres de grandeur : 100-400 en extérieur ; 800-3200 en salle de spectacle ; les caméras broadcast acceptent plus avec un bruit maîtrisé.",
      "Méthode : régler d'abord ouverture et obturation, monter l'ISO <b>en dernier</b>, et connaître l'ISO natif / double natif de sa caméra (zones optimales de bruit).",
      "Astuce plateau : une image sous-exposée se rattrape mieux qu'une image saturée — viser juste, mais préférer légèrement trop sombre à légèrement cramé."
    ]
  },
  {
    id: "g-switch", label: "switch", scope: ["video"], title: "Switch vidéo (mélangeur)", figure: "video-switch",
    definition: [
      "Le <b>switch vidéo</b> (mélangeur) sélectionne en direct quelle source est diffusée : caméras, ordinateurs, lecteurs, génériques.",
      "Transitions : <b>Cut</b> (franc), <b>Mix/dissolve</b> (fondu), <b>Wipe</b> (balayage), clés (incrustation titre / fond chroma). Une « table de mixage image » : bus preview (PVW) et bus programme (PGM).",
      "Un switch reçoit des sources <b>synchronisées</b> (genlock) pour des transitions propres ; les entrées hors sync passent par des synchroniseurs internes.",
      "En flux : le switch alimente l'encodeur de streaming ; l'opérateur switch avec l'audio en écoutant le mix — coordination son/image indispensable."
    ]
  },
  {
    id: "g-etallonage", label: "étalonnage", scope: ["video"], title: "Étalonnage", figure: "video-scopes",
    definition: [
      "L'<b>étalonnage</b> harmonise les images : corriger l'exposition, la balance des blancs, puis créer une ambiance colorimétrique cohérente entre caméras et plans.",
      "Outils de mesure : les <b>scopes</b> (waveform pour l'exposition, vectroscope pour les couleurs, histogramme). On étalonne avec les scopes, pas avec l'écran (non fiable selon l'environnement).",
      "Étapes : 1) <b>correction</b> primaire (noirs, blancs, balance, saturation naturelle) par caméra, 2) <b>match</b> entre caméras, 3) <b>look</b> créatif global.",
      "Live : l'étalonnage se prépare au shading des caméras (filtres ND, balance des blancs) — pendant le direct, l'ingé vidéo ajuste finement pour garder l'homogénéité."
    ]
  },
  {
    id: "g-talkback", label: "talkback", scope: ["video"], title: "Talkback et intercom", figure: "video-talkback",
    definition: [
      "Le <b>talkback</b> est la communication entre régies et plateau : le réalisateur ou l'ingé son guide caméramans, régisseurs, machinistes en continu.",
      "Supports : <b>filaires</b> (beltpacks sur matrice — standard broadcast), <b>HF</b> (casques sans fil pour la mobilité), ou logiciels (comms sur réseau).",
      "Canaux : on séquence les groupes (caméras, plateau, régie) pour que chacun n'entende que ce qui le concerne — un bon plan de comms évite le babillard permanent.",
      "Boni de terrain : tester les comms AVANT les répétitions, toujours annoncer ses actions (« caméra 2, je passe au plan large »), et prévoir un canal d'urgence pour la sécurité plateau."
    ]
  }
];
