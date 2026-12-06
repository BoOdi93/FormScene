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
    <text x="500" y="170" font-size="11" fill="#9aa2b5">traitement +</text>
  <text x="500" y="185" font-size="11" fill="#9aa2b5">enregistrement</text>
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
  <text x="95" y="150" font-size="11" fill="#22c55e">linéaire (1:1)</text>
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

  "a-ratio": {
    caption: "Le ratio fixe la pente de réduction au-dessus du seuil : 4:1 = 4 dB d'excès en entrée sortent à 1 dB",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="80" y1="260" x2="300" y2="260" stroke="#2a3040" stroke-width="2"/>
  <line x1="80" y1="260" x2="80" y2="50" stroke="#2a3040" stroke-width="2"/>
  <text x="190" y="290" text-anchor="middle" font-size="11" fill="#9aa2b5">niveau d'entrée →</text>
  <text x="55" y="160" text-anchor="middle" font-size="11" fill="#9aa2b5" transform="rotate(-90 55 160)">niveau de sortie →</text>
  <line x1="170" y1="170" x2="170" y2="260" stroke="#2a3040" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="80" y1="170" x2="170" y2="170" stroke="#2a3040" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="178" y="202" text-anchor="start" font-size="11" font-weight="bold" fill="#f59e0b">seuil</text>
  <line x1="80" y1="260" x2="170" y2="170" stroke="#22c55e" stroke-width="2.5"/>
  <line x1="170" y1="170" x2="250" y2="90" stroke="#22c55e" stroke-width="2.5"/>
  <text x="256" y="88" font-size="11" font-weight="bold" fill="#22c55e">1:1</text>
  <line x1="170" y1="170" x2="300" y2="105" stroke="#38bdf8" stroke-width="2.5"/>
  <text x="306" y="109" font-size="11" font-weight="bold" fill="#38bdf8">2:1</text>
  <line x1="170" y1="170" x2="300" y2="138" stroke="#f59e0b" stroke-width="2.5"/>
  <text x="306" y="142" font-size="11" font-weight="bold" fill="#f59e0b">4:1</text>
  <line x1="170" y1="170" x2="300" y2="157" stroke="#ef4444" stroke-width="2.5"/>
  <text x="306" y="161" font-size="11" font-weight="bold" fill="#ef4444">10:1</text>
  <rect x="360" y="50" width="240" height="200" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="375" y="75" font-weight="bold" fill="#e8eaf0">Lire les courbes</text>
    <text x="375" y="100">• Sous le seuil : tout reste 1:1</text>
    <text x="375" y="122">• 4:1 : +4 dB d'excès sortent</text>
    <text x="375" y="140">  à +1 dB seulement</text>
    <text x="375" y="166">• 2:1 doux : voix, bus</text>
    <text x="375" y="188">• 10:1 et + : limiteur</text>
    <text x="375" y="222" fill="#fca5a5">Ratio ≠ EQ : le ratio agit sur</text>
    <text x="375" y="240" fill="#fca5a5">la dynamique, l'EQ sur le spectre</text>
  </g>
</svg>`
  },

  "g-gate": {
    caption: "Le gate coupe tout ce qui passe sous le seuil : le bruit de fond disparaît dès que la source s'arrête",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <text x="195" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Entrée : signal + bruit de fond</text>
  <path d="M95 150 Q115 66 135 150" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <path d="M175 150 Q195 66 215 150" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <path d="M255 150 Q275 66 295 150" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <line x1="60" y1="100" x2="330" y2="100" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="63" y="92" font-size="11" font-weight="bold" fill="#f59e0b">seuil</text>
  <line x1="60" y1="150" x2="330" y2="150" stroke="#9aa2b5" stroke-width="1.5"/>
  <text x="195" y="168" text-anchor="middle" font-size="10" fill="#9aa2b5">bruit de fond</text>
  <text x="195" y="186" text-anchor="middle" font-size="11" fill="#e8eaf0">après le gate ↓</text>
  <text x="195" y="212" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Sortie : le bruit est coupé</text>
  <path d="M95 270 Q115 186 135 270" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <path d="M175 270 Q195 186 215 270" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <path d="M255 270 Q275 186 295 270" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <line x1="60" y1="270" x2="330" y2="270" stroke="#2a3040" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="195" y="290" text-anchor="middle" font-size="10" fill="#9aa2b5">silence : le bruit ne passe plus</text>
  <rect x="360" y="50" width="240" height="200" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="375" y="75" font-weight="bold" fill="#e8eaf0">Le gate en pratique</text>
    <text x="375" y="100">• Seuil : en dessous, on coupe</text>
    <text x="375" y="122">• Attack / Release : vitesse</text>
    <text x="375" y="144">• Range : atténuation (pas zéro)</text>
    <text x="375" y="170">• Usages : toms, souffle HF,</text>
    <text x="375" y="188">  plateau entre deux répliques</text>
    <text x="375" y="222" fill="#fca5a5">Le gate coupe le bruit ; la</text>
    <text x="375" y="240" fill="#fca5a5">compression réduit la dynamique</text>
  </g>
</svg>`
  },

  "a-num-video": {
    caption: "La vidéo numérique sépare chaque image en luminance (Y) et chrominance (Cb/Cr), puis sous-échantillonne la couleur",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="70" y="60" width="260" height="44" rx="6" fill="#3f4655" stroke="#2a3040"/>
  <text x="200" y="87" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Y — Luminance : le détail, N&amp;B</text>
  <rect x="70" y="120" width="260" height="44" rx="6" fill="#1e4fa3" stroke="#2a3040"/>
  <text x="200" y="147" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Cb — Chrominance bleue</text>
  <rect x="70" y="180" width="260" height="44" rx="6" fill="#a32020" stroke="#2a3040"/>
  <text x="200" y="207" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Cr — Chrominance rouge</text>
  <text x="200" y="255" text-anchor="middle" font-size="11" fill="#9aa2b5">échantillonnage puis quantification</text>
  <text x="200" y="272" text-anchor="middle" font-size="11" fill="#9aa2b5">• 4:2:2 broadcast</text>
  <text x="200" y="290" text-anchor="middle" font-size="11" fill="#9aa2b5">• 4:2:0 web</text>
  <text x="200" y="308" text-anchor="middle" font-size="11" fill="#9aa2b5">• 4:4:4 étalonnage</text>
  <rect x="360" y="50" width="240" height="200" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="375" y="75" font-weight="bold" fill="#e8eaf0">Pourquoi Y / Cb / Cr ?</text>
    <text x="375" y="100">• Y : la lumière (le détail)</text>
    <text x="375" y="122">• Cb / Cr : la couleur</text>
    <text x="375" y="144">• 8 ou 10 bits par composante</text>
    <text x="375" y="166">• L'œil voit mieux la lumière</text>
    <text x="375" y="184">  que la couleur : chroma réduite</text>
    <text x="375" y="222" fill="#fca5a5">1080p 10 bits 4:2:2 brut :</text>
    <text x="375" y="240" fill="#fca5a5">plus de 1 Gbps → codec requis</text>
  </g>
</svg>`
  },

  "a-codec": {
    caption: "Un codec ne code que ce qui change : images I (clés), P (différences) et B (interpolées), organisées en GOP",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="14" font-weight="bold" text-anchor="middle">
    <rect x="70" y="70" width="40" height="40" rx="6" fill="#14532d" stroke="#2a3040"/>
    <text x="90" y="96" fill="#e8eaf0">I</text>
    <rect x="120" y="70" width="40" height="40" rx="6" fill="#3a3560" stroke="#2a3040"/>
    <text x="140" y="96" fill="#e8eaf0">B</text>
    <rect x="170" y="70" width="40" height="40" rx="6" fill="#3a3560" stroke="#2a3040"/>
    <text x="190" y="96" fill="#e8eaf0">B</text>
    <rect x="220" y="70" width="40" height="40" rx="6" fill="#0c2d3d" stroke="#2a3040"/>
    <text x="240" y="96" fill="#e8eaf0">P</text>
    <rect x="270" y="70" width="40" height="40" rx="6" fill="#14532d" stroke="#2a3040"/>
    <text x="290" y="96" fill="#e8eaf0">I</text>
  </g>
  <text x="190" y="140" text-anchor="middle" font-size="11" fill="#9aa2b5">un GOP = le cycle entre deux images I</text>
  <text x="190" y="170" text-anchor="middle" font-size="11" fill="#e8eaf0">I : codée en entier (image clé)</text>
  <text x="190" y="190" text-anchor="middle" font-size="11" fill="#e8eaf0">P : différences avec la précédente</text>
  <text x="190" y="210" text-anchor="middle" font-size="11" fill="#e8eaf0">B : interpolée entre deux images</text>
  <text x="190" y="245" text-anchor="middle" font-size="11" fill="#9aa2b5">Intra (ProRes) = tout en I • long-GOP (H.264) = très léger</text>
  <rect x="360" y="50" width="240" height="200" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="375" y="75" font-weight="bold" fill="#e8eaf0">Le choix du codec</text>
    <text x="375" y="100">• ProRes / DNxHD : montage</text>
    <text x="375" y="122">• H.264 / H.265 : diffusion</text>
    <text x="375" y="144">• Long-GOP : débit faible,</text>
    <text x="375" y="162">  décodage plus exigeant</text>
    <text x="375" y="222" fill="#fca5a5">Trop compressé = blocages</text>
    <text x="375" y="240" fill="#fca5a5">et artefacts dans les mouvements</text>
  </g>
</svg>`
  },

  "a-debit-video": {
    caption: "Méthode rapide : la qualité fixe le débit, Go/h = débit × 0,45, total = Go/h × durée × caméras × 1,5",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="70" y="55" width="260" height="58" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="200" y="79" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">1. Qualité choisie → débit</text>
  <text x="200" y="99" text-anchor="middle" font-size="11" fill="#9aa2b5">ex. H.264 1080p25 = 8 Mbits/s</text>
  <line x1="200" y1="113" x2="200" y2="133" stroke="#38bdf8" stroke-width="2"/>
  <path d="M195 127 L200 135 L205 127 Z" fill="#38bdf8"/>
  <rect x="70" y="137" width="260" height="58" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="200" y="161" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">2. Espace disque</text>
  <text x="200" y="181" text-anchor="middle" font-size="11" fill="#38bdf8">Go/h = débit (Mbits/s) × 0,45</text>
  <line x1="200" y1="195" x2="200" y2="215" stroke="#38bdf8" stroke-width="2"/>
  <path d="M195 209 L200 217 L205 209 Z" fill="#38bdf8"/>
  <rect x="70" y="219" width="260" height="58" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="200" y="243" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">3. Total à prévoir</text>
  <text x="200" y="263" text-anchor="middle" font-size="11" fill="#9aa2b5">Go/h × heures × caméras ISO × 1,5</text>
  <rect x="360" y="50" width="240" height="200" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="375" y="75" font-weight="bold" fill="#e8eaf0">Repères de débit</text>
    <text x="375" y="100">• H.264 1080p25 : 6-10 Mbits/s</text>
    <text x="375" y="122">• 4K H.264 : 25-45 Mbits/s</text>
    <text x="375" y="144">• H.265 : débit ÷ 2</text>
    <text x="375" y="166">• ProRes 422 : ≈ 147 Mbits/s</text>
    <text x="375" y="188">• ISO : débit × nb de caméras</text>
    <text x="375" y="222" fill="#fca5a5">Ex. : 8 Mbits/s = 3,6 Go/h ;</text>
    <text x="375" y="240" fill="#fca5a5">2 h × 3 caméras ≈ 33 Go</text>
  </g>
</svg>`
  },

  "a-debit-audio": {
    caption: "Débit audio : fréquence × bits × canaux ÷ 1000 — 48 kHz / 24 bits stéréo ≈ 1 Go par heure en WAV",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="70" y="55" width="260" height="58" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="200" y="79" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Formule du débit (kbits/s)</text>
  <text x="200" y="99" text-anchor="middle" font-size="11" fill="#38bdf8">fréquence × bits × canaux ÷ 1000</text>
  <line x1="200" y1="113" x2="200" y2="133" stroke="#38bdf8" stroke-width="2"/>
  <path d="M195 127 L200 135 L205 127 Z" fill="#38bdf8"/>
  <rect x="70" y="137" width="260" height="58" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="200" y="161" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Ex. stéréo 48 kHz / 24 bits</text>
  <text x="200" y="181" text-anchor="middle" font-size="11" fill="#9aa2b5">= 2,3 Mbits/s ≈ 17 Mo/min</text>
  <line x1="200" y1="195" x2="200" y2="215" stroke="#38bdf8" stroke-width="2"/>
  <path d="M195 209 L200 217 L205 209 Z" fill="#38bdf8"/>
  <rect x="70" y="219" width="260" height="58" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="200" y="243" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">WAV stéréo 1 h ≈ 1 Go</text>
  <text x="200" y="263" text-anchor="middle" font-size="11" fill="#9aa2b5">diviser le débit par 8 = octets</text>
  <rect x="360" y="50" width="240" height="200" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="375" y="75" font-weight="bold" fill="#e8eaf0">Repères (1 h, stéréo)</text>
    <text x="375" y="100">• WAV 48k/24b : ≈ 1 Go</text>
    <text x="375" y="122">• WAV 96k/24b : ≈ 2 Go</text>
    <text x="375" y="144">• MP3 320 kbits/s : ≈ 140 Mo</text>
    <text x="375" y="166">• AAC 128 kbits/s : ≈ 55 Mo</text>
    <text x="375" y="188">• WAV/BWF brut pour le mix</text>
    <text x="375" y="222" fill="#fca5a5">MP3 = perte définitive : les</text>
    <text x="375" y="240" fill="#fca5a5">bits perdus ne reviennent pas</text>
  </g>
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
    <text x="520" y="230" font-size="8.8">avec préheat : montée en</text>
    <text x="520" y="246" font-size="11">température</text>
  <text x="520" y="261" font-size="11">douce, choc réduit</text>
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
    <text x="60" y="280" font-size="9.1">À retenir : les gels se notent au plan de feu (ex. « R80 »), les gels dichroïques (verre) tiennent mieux la chaleur</text>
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
    <text x="500" y="226" fill="#f59e0b">tout est net</text>
  <text x="500" y="242" fill="#f59e0b">devant/derrière</text>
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
    <text x="515" y="115" fill="#9aa2b5" font-size="11.6">très peu de lumière</text>
    <text x="515" y="140" fill="#f59e0b">mouvement figé</text>
  </g>
  <rect x="40" y="220" width="560" height="80" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="55" y="246" font-weight="bold" fill="#e8eaf0">Règle vidéo : 180°</text>
    <text x="55" y="268" font-size="11">Vitesse ≈ 2 × fréquence d'images : 25 i/s → 1/50 s, 50 i/s → 1/100 s — c'est le rendu « cinéma »</text>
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
    id: "g-omni", label: "omnidirectionnel", aliases: ["omnidirectionnelle", "omnidirectionnels"], scope: ["son"], title: "Directivité : l'omnidirectionnel",
    definition: [
      "<img class=\"fig-img\" src=\"images/micro-omnidirectionnel.png\" alt=\"Diagramme polaire omnidirectionnel\"><span class=\"fig-cap\">Diagramme polaire omnidirectionnel : la sensibilité est identique dans toutes les directions.</span>",
      "L'<b>omnidirectionnel</b> capte de façon égale tout autour de lui : sa sphère de sensibilité est un cercle parfait sur le diagramme polaire, quelle que soit la fréquence.",
      "Forces : sonorité naturelle et ouverte (aucune coloration liée à la direction), <b>pas d'effet de proximité</b> (pas de renforcement de graves en s'approchant), pas de manipulation du vent, larsen faible car aucune direction privilégiée.",
      "Limites : <b>aucune isolation</b> — il capte la salle, les autres sources et les retours autant que la source visée.",
      "Usages : micros cravate (la source est collée à la capsule), prises d'ambiance et de salle, chœurs, mesure et calibrage, captation d'atmosphère."
    ]
  },
  {
    id: "g-cardio", label: "cardioïde", aliases: ["cardioïdes"], scope: ["son"], title: "Directivité : le cardioïde",
    definition: [
      "<img class=\"fig-img\" src=\"images/micro-cardio.jpeg\" alt=\"Diagramme polaire cardioïde\"><span class=\"fig-cap\">Diagramme polaire cardioïde : sensibilité maximale devant, rejet maximal à l'arrière (180°).</span>",
      "Le <b>cardioïde</b> (forme de cœur) capte <b>devant</b> et rejette <b>derrière</b> : l'atténuation arrière atteint 20 à 25 dB. L'ouverture utile est d'environ 130° vers l'avant.",
      "C'est le standard du <b>live</b> : il isole la voix des autres sources, se dirige dos aux retours et limite le larsen.",
      "À connaître : l'<b>effet de proximité</b> — en s'approchant de la capsule, les graves se renforcent (voix plus chaude mais à compenser à l'EQ). Un bruit soufflé de côté ou de dos n'est pas capter : le test classique, on ne fait pas parler quelqu'un derrière le micro.",
      "Usages : voix sur scène (SM58), batterie, amplis guitare, prises instrumentales en général."
    ]
  },
  {
    id: "g-supercardio", label: "supercardioïde", aliases: ["super cardioïde", "hypercardioïde"], scope: ["son"], title: "Directivité : le supercardioïde",
    definition: [
      "<img class=\"fig-img\" src=\"images/micro-supercardio.jpeg\" alt=\"Diagramme polaire supercardioïde\"><span class=\"fig-cap\">Diagramme polaire supercardioïde : lobe avant plus étroit, mais petit lobe arrière sensible.</span>",
      "Le <b>supercardioïde</b> est plus directif que le cardioïde : le lobe avant est plus étroit, ce qui gagne en portée et en isolation face à la source.",
      "Contrepartie : il possède un <b>petit lobe arrière</b> (environ −12 dB) — on ne le place plus dos à un retour sans précaution. Les zones de rejet se situent à environ ± 126° sur les côtés.",
      "L'<b>hypercardioïde</b> pousse la logique encore plus loin : lobe avant encore plus resserré, lobe arrière plus présent.",
      "Usages : micros canon (extérieur, théâtre), toms, sources éloignées, prises nécessitant plus de séparation que ne l'offre un cardioïde."
    ]
  },
  {
    id: "g-bidirectionnel", label: "bidirectionnel", aliases: ["bidirectionnelle", "figure en 8"], scope: ["son"], title: "Directivité : le bidirectionnel (figure en 8)",
    definition: [
      "<img class=\"fig-img\" src=\"images/micro-bidirectionnel.png\" alt=\"Diagramme polaire bidirectionnel en 8\"><span class=\"fig-cap\">Diagramme polaire bidirectionnel : deux lobes identiques (devant/derrière), rejet total sur les côtés (90°).</span>",
      "Le <b>bidirectionnel</b> (figure en 8) capte <b>devant et derrière</b> avec la même sensibilité, et rejette fortement les <b>côtés</b> (90°) : jusqu'à 20 à 25 dB d'atténuation latérale.",
      "C'est la directivité des micros <b>à ruban</b> et des condensateurs à double membrane commutables.",
      "Usages : <b>interviews face-à-face</b> (deux intervenants de part et d'autre du micro), duos au piano, captation de pièce (devant/derrière utiles). Le composant <b>Side</b> des couples <b>MS</b> est toujours un bidirectionnel.",
      "Attention en live : les lobes avant et arrière se font face — gestion du larsen délicate, il se réserve surtout au studio et à la captation."
    ]
  },
  {
    id: "g-dynamique", label: "micro dynamique", aliases: ["micros dynamiques"], scope: ["son"], title: "Principe du micro dynamique",
    definition: [
      "<img class=\"fig-img\" src=\"images/micro-dynamique.png\" alt=\"Coupe d'un microphone dynamique\"><span class=\"fig-cap\">Coupe d'un micro dynamique : ondes sonores → diaphragme → bobine mobile dans le champ de l'aimant → signal.</span>",
      "Le <b>micro dynamique</b> fonctionne par <b>induction électromagnétique</b> : la membrane fait vibrer une <b>bobine mobile</b> dans le champ d'un <b>aimant permanent</b>. Le courant induit reproduit l'onde acoustique — le même principe qu'un haut-parleur à l'envers.",
      "Conséquences : <b>aucune alimentation nécessaire</b>, niveau de sortie déjà confortable, grande robustesse (on peut le faire tomber), il tolère de très forts niveaux (grosse caisse, ampli guitare) sans saturer.",
      "Limites : la masse mécanique de la bobine rend la membrane moins véloce — le haut du spectre est moins détaillé que sur un condensateur, et la sensibilité est plus faible (préamp un peu plus ouvert).",
      "Références live : Shure SM58 (voix), SM57 (caisse claire, amplis), Sennheiser e906, micros à ruban (variante à bobine unique)."
    ]
  },
  {
    id: "g-condensateur", label: "micro à condensateur", aliases: ["micro statique", "statique", "condensateur"], scope: ["son"], title: "Principe du micro à condensateur (statique)",
    definition: [
      "<img class=\"fig-img\" src=\"images/micro-condensateur.png\" alt=\"Coupe d'un microphone à condensateur\"><span class=\"fig-cap\">Coupe d'un micro à condensateur : la membrane (plaque avant) face à une plaque fixe — la capacité varie avec le son.</span>",
      "Dans un <b>micro à condensateur</b> (dit aussi <b>statique</b>), la membrane est l'<b>armature mobile d'un condensateur</b> face à une plaque fixe. Quand le son fait vibrer la membrane, la distance entre les plaques varie : la <b>capacité</b> change, ce qui traduit l'onde en variation de tension.",
      "Ce principe est si sensible qu'il capte les plus infimes variations : <b>résponse en fréquence étendue et très détaillée</b>, transitoires précis, sensibilité élevée — c'est le choix de la prise de son (chœurs, orchestre, overheads, studio).",
      "Contraintes : il faut une <b>polarisation</b> — l'alimentation <b>phantom 48 V</b> de la console (ou une pile pour certains modèles) — et une <b>électronique interne</b> (préampli à impédance) qui rend le micro plus fragile : il craint l'humidité, les chocs et les très forts niveaux (prévoir un pad −10/−20 dB).",
      "Réflexe live : activer le phantom 48 V uniquement sur les tranches qui en ont besoin, et ne jamais l'envoyer sur une entrée non protégée (rubans anciens, boîtiers sensibles)."
    ]
  },
  {
    id: "g-di", label: "DI", aliases: ["boîte de direct", "DI-box", "DI box"], scope: ["son"], title: "La boîte de direct (DI) en pratique",
    definition: [
      "<img class=\"fig-img\" src=\"images/boite-de-direct.jpeg\" alt=\"Boîte de direct BSS AR133 : entrée, pad, link, sortie XLR, ground lift\"><span class=\"fig-cap\">Une DI active (BSS AR133) : entrée jack/XLR, pad 0/−20/−40 dB, sortie link non symétrique, sortie XLR mâle, ground lift, alimentation phantom ou pile.</span>",
      "La <b>DI (Direct Injection)</b> — boîte de direct — fait le pont entre l'instrument et la console : entrée <b>haute impédance</b> et asymétrique côté instrument, sortie <b>basse impédance</b> et <b>symétrique</b> côté XLR.",
      "Sur la photo : l'<b>entrée</b> reçoit l'instrument ; le <b>pad</b> (0/−20/−40 dB) atténue les sources trop chaudes ; la sortie <b>link</b> renvoie le signal d'origine vers l'ampli du musicien ; la sortie <b>XLR mâle</b> part vers la console ; le <b>lift</b> (ground lift) coupe la masse pour éliminer les ronflettes de boucle de masse.",
      "<b>DI passive</b> : simple transformateur, increvable, parfaite pour guitares et sorties ligne. <b>DI active</b> (comme celle-ci) : électronique alimentée (phantom 48 V ou pile 9 V), idéale pour les sources faibles (piézos, instruments passifs).",
      "Réflexes de scène : régler le pad avant le concert, vérifier le lift en cas de ronflette, et étiqueter le link de chaque musicien pour ne pas inverser les deux sorties au rappel."
    ]
  },
  {
    id: "g-quantif", label: "quantification", aliases: ["quantifiée", "quantifié", "bruit de quantification"], scope: ["son"], title: "La quantification",
    definition: [
      "<img class=\"fig-img\" src=\"images/quantif-44100-4bits.png\" alt=\"Sinus 1 000 Hz, 44 100 Hz, 4 bits\"><span class=\"fig-cap\">Un sinus 1 000 Hz à 44 100 Hz sur 4 bits : 16 niveaux (0000 → 1111), l'escalier suit grossièrement la courbe.</span>",
      "<img class=\"fig-img\" src=\"images/quantif-44100-5bits.png\" alt=\"Sinus 1 000 Hz, 44 100 Hz, 5 bits\"><span class=\"fig-cap\">Le même signal sur 5 bits : 32 niveaux — l'escalier colle davantage à la courbe.</span>",
      "<img class=\"fig-img\" src=\"images/quantif-48000-4bits.png\" alt=\"Sinus 1 000 Hz, 48 000 Hz, 4 bits\"><span class=\"fig-cap\">Toujours 4 bits à 48 000 Hz : davantage d'échantillons par période, la forme est mieux suivie dans le temps.</span>",
      "La <b>quantification</b> est l'arrondi de chaque mesure d'échantillonnage au plus proche des niveaux disponibles. Sur <b>N bits</b>, on dispose de 2<sup>N</sup> niveaux : 4 bits = 16 niveaux, 8 bits = 256, 16 bits = 65 536.",
      "L'écart entre la valeur réelle et l'arrondi ne disparaît jamais : c'est le <b>bruit de quantification</b>. Chaque bit supplémentaire double le nombre de niveaux et gagne ≈ 6 dB de dynamique : 4 bits ≈ 24 dB, 16 bits ≈ 96 dB, 24 bits ≈ 144 dB.",
      "À retenir : à fréquence d'échantillonnage égale, plus de bits = escalier plus fin (moins de bruit d'arrondi). À bits égaux, plus de mesures par seconde = mieux suivie dans le temps (aigus fidèles). Les deux réglages sont complémentaires."
    ]
  },
  {
    id: "g-delay", label: "delay", aliases: ["délai", "delays", "retard électronique"], scope: ["son"], title: "Le delay (retard des enceintes décalées)",
    definition: [
      "<img class=\"fig-img\" src=\"images/synoptique-sono-delay.jpeg\" alt=\"Synoptique avec unité de delay entre la console et les amplis\"><span class=\"fig-cap\">Synoptique : la console envoie la façade aux amplis, et une unité de delay alimente les enceintes décalées pour les synchroniser avec la façade.</span>",
      "Dans les grandes salles, des enceintes complémentaires (balcon, fond de salle, side fills) sont plus proches du public que la façade : leur son arriverait <b>avant</b> celui de la scène et créerait un écho dérangeant.",
      "Le <b>delay</b> applique un <b>retard électronique</b> à ces enceintes : on règle le retard pour que leur son arrive <b>en même temps</b> que celui de la façade. Règle de calcul : le son parcourt environ <b>34 cm par milliseconde</b> — on mesure la distance entre façade et enceinte décalée, on divise par 0,34, on obtient le retard en ms (ex. 17 m ≈ 50 ms).",
      "Bien réglé, le public perçoit la source comme venant de la scène (le son le plus fort fait la loi psychoacoustiquement — effet de <b>précédence</b>), et l'intelligibilité gagne partout dans la salle.",
      "Sur les consoles numériques, le delay est intégré aux sorties auxiliaires/bus ; sur les grosses installations, des <b>processeurs de système</b> gèrent delays, EQ et répartition des zones."
    ]
  },
  {
    id: "g-linearray", label: "line array", aliases: ["line-arrays", "line arrays"], scope: ["son"], title: "Le line array et le front d'onde cylindrique",
    figure: "g-linearray",
    definition: [
      "Un <b>line array</b> est une colonne d'enceintes identiques suspendues et couplées (éléments de 6 à 12, en J ou en arc pour couvrir du premier rang au fond de la salle).",
      "La magie vient du <b>couplage</b> : les sources étant quasi confondues et cohérentes, leurs ondes interfèrent <b>constructivement</b> dans l'axe horizontal et forment un <b>front d'onde cylindrique</b> — un « rideau » d'énergie au lieu des sphères successives d'une enceinte classique.",
      "Conséquence directe : l'énergie se répartit sur la surface d'un cylindre (circumférence ∝ distance) au lieu d'une sphère (surface ∝ distance²). La perte avec la distance tombe à environ <b>3 dB par doublement de distance</b> au lieu de 6 dB : le fond de la salle reste puissant sans suralimenter les premiers rangs.",
      "La <b>directivité verticale</b> est contrôlée par la géométrie : chaque élément est incliné d'un angle calculé (logiciels de prévision) pour viser sa zone de couverture, et l'interférence entre éléments resserre le lobe vertical — aucune énergie perdue vers le plafond ou le sol.",
      "En contrepartie : coût, poids, calculs de rigging (charge suspendue) et réglage précis des angles par boîte. C'est le standard des grands concerts et festivals ; en petite salle, des boîtes classiques sur pied suffisent."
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
    id: "g-eqdyn", label: "EQ dynamique", aliases: ["EQ dynamiques"], scope: ["son"], title: "L'EQ dynamique", figure: "g-eqdyn",
    definition: [
      "Un <b>EQ dynamique</b> combine un EQ paramétrique et un compresseur : la bande choisie (fréquence + Q) n'est atténuée <b>que lorsque son énergie dépasse un seuil</b>.",
      "En dessous du seuil, la courbe reste neutre — le signal garde son timbre d'origine. Dès que la fréquence fautive devient trop présente, l'atténuation s'applique, proportionnelle au dépassement (comme un ratio).",
      "Intérêt live : corriger une résonance ou un larsen <b>uniquement quand il apparaît</b>, sans ternir le son le reste du temps — un EQ classique creuse en permanence, même quand ce n'est pas utile.",
      "Réglages typiques : fréquence, Q (largeur), seuil, ratio, attaque / relâchement — les paramètres d'un EQ paramétrique et d'un compresseur réunis sur chaque bande.",
      "Usages courants : dompter une résonance de caisse claire qui n'apparaît que sur les coups forts, contrôler la sibilance (de-esser = EQ dynamique dédié), apprivoiser un micro qui larsène par moments."
    ]
  },
  {
    id: "g-q", label: "Q", scope: ["son"], title: "Le Q (facteur de qualité)", figure: "g-q",
    definition: [
      "Le <b>Q</b> (facteur de qualité) décrit la <b>largeur</b> de la bande affectée par un filtre ou une bande d'EQ : Q élevé = bande <b>étroite</b> et chirurgicale, Q faible = bande <b>large</b> et musicale.",
      "Lien mathématique : Q = f₀ / Δf (fréquence centrale divisée par la largeur de bande). Exemple : filtre centré à 1 kHz avec Q = 4 → bande d'environ 250 Hz ; Q = 1 → bande d'environ 1 kHz.",
      "En pratique : Q étroit (4 à 8) pour retirer une résonance précise ou une fréquence qui larsène sans toucher le reste du spectre ; Q large (0,7 à 1,5) pour modeler le ton général d'une voix ou d'un bus.",
      "L'atténuation appliquée peut être identique : deux courbes avec le même creux mais des Q différents n'enlèvent pas la même quantité de signal au total — le Q change la largeur, pas la profondeur.",
      "Piège : un Q trop étroit avec une forte atténuation sonne artificiel (« phasé »). Méthode : commencer avec un Q large, remonter le niveau pour bien entendre la fréquence fautive, affiner le Q, puis redescendre."
    ]
  },
  {
    id: "g-madi", label: "MADI", scope: ["son"], title: "Le MADI (Multichannel Audio Digital Interface)", figure: "g-madi",
    definition: [
      "Le <b>MADI</b> (norme AES10) est une liaison numérique dédiée au transport de <b>64 canaux audio</b> (24 bits, 44,1 ou 48 kHz) dans un seul câble — entre un boîtier de scène et une console par exemple.",
      "Fonctionnement : les 64 canaux sont <b>multiplexés</b> — leurs échantillons sont entrelacés dans une trame série transmise à haut débit (~100 Mbit/s). Le récepteur démultiplexe la trame et retrouve les 64 signaux indépendants.",
      "Supports : <b>coaxial BNC 75 Ω</b> (jusqu'à ~100 m) ou <b>fibre optique</b> (plusieurs kilomètres, immunité totale aux parasites). En 96 kHz, le mode <b>S/MUX</b> double le débit utile mais réduit à 32 canaux par liaison.",
      "La liaison est <b>unidirectionnelle</b> : un câble MADI transporte un seul sens. Pour renvoyer les bus et retours vers la scène, il faut un second MADI en sens inverse.",
      "Comparaison : le MADI reste une liaison <b>point à point dédiée audio</b>, simple et ultra-fiable ; Dante/AES67 passent par un réseau IP — plus de flexibilité (routage, plusieurs récepteurs), mais un réseau à configurer."
    ]
  },
  {
    id: "g-ptp", label: "point à point", scope: ["son"], title: "La liaison point à point", figure: "g-ptp",
    definition: [
      "Une liaison <b>point à point</b> relie exactement <b>deux équipements</b> par un câble dédié : ce qui part d'un côté arrive intégralement de l'autre, sans passer par un réseau.",
      "Conséquences : le débit est <b>garanti</b> (la capacité du lien est réservée — ex. 64 canaux MADI), il n'y a <b>aucune configuration réseau</b> (pas d'IP, pas de switch), et une panne du câble coupe toute la liaison.",
      "C'est l'inverse d'un <b>réseau</b> (Dante, AES67) : tous les équipements partagent des switches, le débit se répartit selon le trafic, et le routage permet d'envoyer n'importe quelle source vers n'importe quelle destination.",
      "Sur scène : MADI ou carte son dédiée = point à point ; le réseau IP gagne quand il faut router beaucoup de signaux vers plusieurs destinations (régie son, régie vidéo, enregistrement)."
    ]
  },
  {
    id: "g-compresseur", label: "compression", aliases: ["compresseur"], scope: ["son"], title: "Compresseur / dynamique", figure: "g-compresseur",
    definition: [
      "<img class=\"fig-img\" src=\"images/compresseur.png\" alt=\"Signal sans compression puis avec compression\"><span class=\"fig-cap\">Sans compression : large plage dynamique. Avec compression : la plage est réduite, le signal devient plus régulier.</span>",
      "Le <b>compresseur</b> réduit automatiquement le niveau d'un signal <b>au-dessus d'un seuil</b> : il diminue l'écart entre les passages faibles et forts (la <b>dynamique</b>).",
      "Paramètres : <b>seuil</b> (déclenchement), <b>ratio</b> (réduction appliquée, ex. 4:1), <b>attack/release</b> (rapidité de réaction), <b>make-up gain</b> (rattraper le niveau perdu).",
      "Utilisations live : maintenir une voix régulière dans le mix, contrôler les pointes d'une caisse claire, protéger un système (limiteur en sortie).",
      "Excès typique : compression trop forte = son « écrasé », perte de punch, respiration audible (pumping). On y va doucement et à l'oreille."
    ]
  },
  {
    id: "g-gate", label: "gate", aliases: ["porte de bruit"], scope: ["son"], title: "Gate (porte de bruit)", figure: "g-gate",
    definition: [
      "Le <b>gate</b> (porte de bruit) coupe ou atténue fortement le signal <b>sous un seuil</b> : dès que la source s'arrête, le bruit de fond disparaît.",
      "Paramètres : <b>seuil</b> (niveau de coupure), <b>attack / release</b> (vitesse d'ouverture et de fermeture), <b>range</b> (niveau d'atténuation appliqué).",
      "Usages live : isoler la caisse claire, couper le souffle des micros HF entre deux répliques, rendre un plateau silencieux dès qu'on ne parle plus.",
      "Réglage : fermeture trop rapide = claquement sec ; trop lente = la fin des mots est mangée. Le gate coupe le bruit sous le seuil, la compression réduit ce qui dépasse : deux outils complémentaires."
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
    id: "g-dmx", label: "DMX", scope: ["lumiere"], title: "DMX512", figure: "g-dmx-trame",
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

/* --------- Sous-fiches « schéma » : figures dédiées --------- */

Object.assign(DIAGRAMS, {

  "a-triac": {
    caption: "Découpage de phase : le triac retarde l'allumage de chaque demi-alternance — moins d'énergie = moins d'intensité",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="160" x2="600" y2="160" stroke="#2a3040" stroke-width="1"/>
  <path d="M 40 160 Q 100 60 160 160 T 280 160 T 400 160 T 520 160" fill="none" stroke="#9aa2b5" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M 40 160 L 100 160 Q 120 85 160 160 L 160 160 Q 220 75 280 160 L 280 160 Q 340 85 400 160 L 400 160 Q 460 75 520 160" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <circle cx="100" cy="160" r="5" fill="#ef4444"/>
  <circle cx="280" cy="160" r="5" fill="#ef4444"/>
  <circle cx="400" cy="160" r="5" fill="#ef4444"/>
  <text x="320" y="40" text-anchor="middle" font-size="13" fill="#e8eaf0">Onde secteur (grisé) vs onde graduée (orange)</text>
  <text x="100" y="195" text-anchor="middle" font-size="11" fill="#ef4444">amorçage tardif</text>
  <text x="320" y="250" text-anchor="middle" font-size="12" fill="#9aa2b5">Le triac bloque le début de chaque alternance, puis conduit</text>
  <text x="320" y="270" text-anchor="middle" font-size="12" fill="#9aa2b5">Résultat : tension efficace réduite → filament moins chaud → lumière plus faible</text>
</svg>`
  },

  "a-court-circuit": {
    caption: "Court-circuit : le courant emprunte un chemin à résistance quasi nulle — l'intensité explose",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="120" width="80" height="80" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="100" y="165" text-anchor="middle" font-size="12" fill="#f59e0b">Source</text>
  <line x1="140" y1="140" x2="420" y2="140" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="140" y1="180" x2="240" y2="180" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="440" y="115" width="110" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="495" y="145" text-anchor="middle" font-size="12" fill="#e8eaf0">Charge</text>
  <line x1="420" y1="140" x2="440" y2="140" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="440" y1="165" x2="240" y2="165" stroke="none"/>
  <path d="M 240 180 L 240 165" stroke="#ef4444" stroke-width="3"/>
  <path d="M 240 165 Q 200 130 240 140" stroke="none"/>
  <path d="M 240 180 C 200 200 200 120 240 140" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 3"/>
  <text x="190" y="235" text-anchor="middle" font-size="12" fill="#ef4444">Contact accidentel Ph ↔ N</text>
  <text x="320" y="55" text-anchor="middle" font-size="13" fill="#e8eaf0">I = U / R — si R → 0 alors I → des milliers d'ampères</text>
  <text x="320" y="290" text-anchor="middle" font-size="12" fill="#9aa2b5">Le déclencheur magnétique du disjoncteur coupe en quelques millisecondes</text>
</svg>`
  },

  "a-phantom": {
    caption: "Alimentation fantôme 48 V : le même couple de conducteurs transporte le signal ET l'alimentation du micro",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="120" width="140" height="80" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="130" y="155" text-anchor="middle" font-size="12" fill="#38bdf8">Préampli console</text>
  <text x="130" y="175" text-anchor="middle" font-size="11" fill="#9aa2b5">+48 V via résistances</text>
  <rect x="440" y="120" width="140" height="80" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="510" y="155" text-anchor="middle" font-size="12" fill="#22c55e">🎤 Micro statique</text>
  <text x="510" y="175" text-anchor="middle" font-size="11" fill="#9aa2b5">capsule + électronique</text>
  <line x1="200" y1="140" x2="440" y2="140" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="200" y1="180" x2="440" y2="180" stroke="#e8eaf0" stroke-width="2"/>
  <text x="320" y="130" text-anchor="middle" font-size="11" fill="#e8eaf0">fil chaud</text>
  <text x="320" y="200" text-anchor="middle" font-size="11" fill="#e8eaf0">fil froid</text>
  <text x="320" y="80" text-anchor="middle" font-size="13" fill="#e8eaf0">48 V identiques sur chaud et froid → aucun courant dans le signal</text>
  <text x="320" y="260" text-anchor="middle" font-size="12" fill="#9aa2b5">Le micro puise son alimentation entre chaud/froid et la masse (blindage)</text>
  <text x="320" y="285" text-anchor="middle" font-size="11" fill="#fca5a5">⚠ inoffensif pour les micros dynamiques câblés symétriquement</text>
</svg>`
  },

  "a-larsen": {
    caption: "Larsen : boucle de réaction micro → ampli → enceinte → micro, le gain bouclé dépasse 1",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="50" y="120" width="120" height="70" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="110" y="160" text-anchor="middle" font-size="12" fill="#38bdf8">🎤 Micro</text>
  <rect x="260" y="120" width="120" height="70" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="320" y="160" text-anchor="middle" font-size="12" fill="#e8eaf0">Ampli + EQ</text>
  <rect x="470" y="120" width="120" height="70" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="530" y="160" text-anchor="middle" font-size="12" fill="#f59e0b">🔊 Enceinte</text>
  <line x1="170" y1="155" x2="260" y2="155" stroke="#22c55e" stroke-width="2"/>
  <line x1="380" y1="155" x2="470" y2="155" stroke="#22c55e" stroke-width="2"/>
  <path d="M 530 190 C 530 280 110 280 110 190" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="7 4"/>
  <path d="M 116 200 l -6 -10 l 12 0 z" fill="#ef4444"/>
  <text x="320" y="295" text-anchor="middle" font-size="12" fill="#ef4444">le son de l'enceinte revient dans le micro : boucle fermée</text>
  <text x="320" y="70" text-anchor="middle" font-size="13" fill="#e8eaf0">Si gain bouclé ≥ 1 à une fréquence : oscillation auto-entretenue</text>
  <text x="320" y="95" text-anchor="middle" font-size="11" fill="#9aa2b5">Remèdes : réduire le gain, couper la fréquence fautive (EQ), micro jamais face au wedge</text>
</svg>`
  }

});

/* --------- Sous-fiches « schéma » : entrées du glossaire --------- */

GLOSSAIRE.push(
  {
    id: "a-phase", label: "phase", scope: [], title: "Les phases (L1, L2, L3)", figure: "elec-triphase",
    definition: [
      "En triphasé, le réseau fournit <b>trois tensions alternatives</b> (L1, L2, L3) de même amplitude mais <b>décalées d'un tiers de période</b> (120°) les unes par rapport aux autres.",
      "Pourquoi trois phases ? La somme des trois courants équilibrés est nulle : le transport est plus efficace (moins de cuivre, moins de pertes) et les moteurs tournent naturellement. Sur scène, on répartit lumières, son et vidéo sur les trois phases pour équilibrer l'appel de courant."
    ]
  },
  {
    id: "a-neutre", label: "neutre", scope: [], title: "Le conducteur neutre (N)", figure: "elec-differentiel",
    definition: [
      "Le <b>neutre</b> est le conducteur qui referme le circuit : il est relié à la terre au niveau du transformateur du distributeur. Sa tension est proche de 0 V, alors qu'une phase présente 230 V par rapport à lui.",
      "Scientifiquement, le courant « part » de la phase, traverse la charge et revient par le neutre : le circuit bouclé est ce qui permet le transfert d'énergie. Un neutre coupé est dangereux : la tension peut apparaître sur celui-ci via les appareils en service."
    ]
  },
  {
    id: "a-courant-de-fuite", label: "courant de fuite", scope: [], title: "Courant de fuite et seuil 30 mA", figure: "elec-differentiel",
    definition: [
      "Un <b>courant de fuite</b> est un courant qui échappe au circuit normal (isolant dégradé, humidité, défaut d'un appareil) et s'échappe vers la terre — éventuellement à travers un corps humain.",
      "Le seuil de <b>30 mA</b> vient de la physiologie : au-delà, le courant traverse le cœur et peut provoquer la fibrillation ventriculaire. Le différentiel compare le courant entrant et sortant : toute différence supérieure à 30 mA provoque la coupure en moins de 30 ms, avant que le cycle cardiaque ne soit perturbé."
    ]
  },
  {
    id: "a-vat", label: "VAT", scope: [], title: "VAT — Vérification d'Absence de Tension", figure: "elec-differentiel",
    definition: [
      "La <b>VAT</b> est l'étape obligatoire de la consignation : après séparation et condamnation de la source, on vérifie avec un <b>VAT contrôlé avant/après</b> (testé sur source connue, puis sur le circuit, puis re-testé) qu'aucune tension n'est présente.",
      "Pourquoi c'est vital : une consignation mal faite ou un circuit mal identifié peuvent laisser un circuit sous tension. Scientifiquement, on ne « suppose » jamais l'absence de tension — on la mesure, car la tension n'est visible ni par la couleur du câble, ni par l'aspect de l'installation."
    ]
  },
  {
    id: "a-jeu-de-barres", label: "jeu de barres", scope: [], title: "Jeu de barres", figure: "elec-distribution",
    definition: [
      "Le <b>jeu de barres</b> est le bus cuivre (ou alu) qui répartit l'arrivée de puissance vers les différents départs protégés. C'est le « peigne » électrique du distributeur de scène.",
      "Chaque départ part du jeu de barres via un disjoncteur : le courant disponible est le même partout, mais chaque circuit est limité par son calibre. Dimensionner un jeu de barres, c'est s'assurer qu'il supporte la somme des courants des départs avec marge thermique."
    ]
  },
  {
    id: "a-thermique", label: "déclencheur thermique", scope: [], title: "Déclencheur thermique (surcharges)", figure: "elec-disjoncteur",
    definition: [
      "Le déclencheur <b>thermique</b> protège contre les <b>surcharges lentes</b> : un bilame de deux métaux à coefficients de dilatation différents se courbe sous l'échauffement produit par le courant (effet Joule, P = R·I²).",
      "C'est une protection <b>à temps inverse</b> : plus la surcharge est importante, plus le bilame chauffe vite et plus la coupure est rapide (quelques secondes à quelques minutes). Elle protège surtout… le câble, dont l'isolant ne doit pas dépasser sa température limite."
    ]
  },
  {
    id: "a-magnetique", label: "déclencheur magnétique", scope: [], title: "Déclencheur magnétique (court-circuit)", figure: "elec-disjoncteur",
    definition: [
      "Le déclencheur <b>magnétique</b> protège contre les <b>courts-circuits</b> : une bobine crée un champ proportionnel au courant ; dès que l'intensité explose (plusieurs fois le calibre), un armature attire et ouvre brutalement les contacts.",
      "La coupure est <b>instantanée</b> (quelques millisecondes), car l'énergie en jeu (I²·R) peut faire fondre les conducteurs et enflammer les matériaux. Sur la courbe du disjoncteur, on voit les deux zones : thermique (lente) et magnétique (verticale, immédiate)."
    ]
  },
  {
    id: "a-court-circuit", label: "court-circuit", scope: [], title: "Court-circuit", figure: "a-court-circuit",
    definition: [
      "Un <b>court-circuit</b> met en contact direct deux conducteurs de potentiels différents (phase et neutre, par exemple) sans passer par la charge : la résistance du circuit chute quasiment à zéro.",
      "La loi d'Ohm fait le reste : I = U/R avec R → 0 donne des courants de <b>milliers d'ampères</b>. L'énergie libérée (I²·R·t) vaporise le métal au point de contact (arc électrique) — d'où l'importance du déclencheur magnétique qui coupe en quelques millisecondes."
    ]
  },
  {
    id: "a-surcharge", label: "surcharge", scope: [], title: "Surcharge", figure: "elec-disjoncteur",
    definition: [
      "Une <b>surcharge</b> est un courant supérieur au calibre sans être un court-circuit : trop d'appareils sur un circuit, ou un appareil qui demande plus que prévu.",
      "Effet physique : échauffement en I²·R de tous les conducteurs du circuit. À court terme, l'isolant vieillit et fond ; à long terme, risque d'incendie. Le déclencheur thermique coupe « gentiment » — c'est un avertissement qu'il faut traiter (répartir les charges), pas un seuil à exploiter."
    ]
  },
  {
    id: "a-section", label: "section de câble", scope: [], title: "Section des conducteurs", figure: "elec-cables",
    definition: [
      "La <b>section</b> (en mm²) est la surface de cuivre du conducteur. Plus la section est grande, plus la résistance est faible (R = ρ·L/S : proportionnelle à la longueur, inversement proportionnelle à la section).",
      "Conséquences physiques : un câble sous-dimensionné chauffe (perte par effet Joule P = R·I²) et fait chuter la tension en bout de ligne. La norme donne pour chaque section une <b>intensité admissible</b> : 1,5 mm² → 10 A, 2,5 mm² → 16 A, 4 mm² → 25 A… et le disjoncteur doit toujours être ≤ à cette intensité."
    ]
  },
  {
    id: "a-schuko", label: "Schuko", scope: [], title: "Prise Schuko (CEE 7)", figure: "elec-connecteurs",
    definition: [
      "La <b>Schuko</b> est la prise domestique européenne standard : deux broches cylindriques + deux lamelles de terre latérales, calibrée <b>16 A / 230 V</b> (≈ 3 700 W).",
      "Sa force : la terre est établie <b>avant</b> les broches de puissance lors de l'enfichage et coupée après — sécurité bien pensée. Sa limite sur scène : aucune impossibilité mécanique de débrancher sous charge, d'où l'intérêt des connecteurs verrouillables en spectacle."
    ]
  },
  {
    id: "a-powercon", label: "powercon", scope: [], title: "Powercon (PowerCon TRUE1)", figure: "elec-connecteurs",
    definition: [
      "Le <b>Powercon</b> (Neutrik) est un connecteur de puissance <b>verrouillable</b> : 16 ou 20 A selon modèle, on ne peut pas le débrancher par accident en tirant sur le câble.",
      "Le code couleur est une sécurité vitale : <b>bleu = entrée</b> (source), <b>gris = sortie</b> (alimentation d'un autre appareil). Empêcher de relier deux sources entre elles, c'est empêcher de mettre deux phases en court-circuit. Le TRUE1 permet la coupure sous charge."
    ]
  },
  {
    id: "a-cee", label: "P17 / P19", scope: [], title: "Prises P17 / P19 (CEE triphasées)", figure: "elec-connecteurs",
    definition: [
      "Les prises <b>P17 (16 A)</b> et <b>P19 (32 A)</b> — et leurs grandes sœurs 63 A et 125 A — sont les connecteurs industriels CEE : 3 à 5 pôles selon le schéma (phases, neutre, terre).",
      "Le codage mécanique (position de la broche de terre) empêche d'enficher un appareil monophasé sur du triphasé et inversement. Règle de calibre absolue : jamais un connecteur d'un calibre sur une ligne protégée à un calibre supérieur."
    ]
  },
  {
    id: "a-micro", label: "micro", scope: [], title: "Le microphone", figure: "son-micros",
    definition: [
      "Un <b>microphone</b> est un transducteur : il convertit une variation de pression acoustique en variation de tension. C'est physiquement l'inverse du haut-parleur (tension → pression), au point qu'un haut-parleur peut servir de micro dans les maquettes.",
      "Deux grandes familles : <b>dynamique</b> (induction électromagnétique dans une bobine — robuste, pas d'alimentation) et <b>statique</b> (condensateur variable dont une armature vibre — sensible, exige l'alimentation 48 V). Le choix dépend du niveau sonore à traiter, de la directivité voulue et des conditions du plateau."
    ]
  },
  {
    id: "a-preampli", label: "préamplificateur", scope: [], title: "Le préamplificateur (préamp)", figure: "son-niveaux",
    definition: [
      "Le <b>préampli</b> est le premier étage actif après le micro : il porte le très faible signal de sortie du micro (quelques millivolts) au niveau ligne (≈ 1,2 V pour +4 dBu).",
      "C'est l'étage le plus critique de toute la chaîne : le bruit et la distorsion ajoutés ici seront amplifiés par toute la suite. D'où la règle du <b>gain staging</b> : régler le préamp pour que les crêtes réelles de la source approchent le niveau nominal sans le dépasser, puis ne plus toucher."
    ]
  },
  {
    id: "a-console-mixage", label: "console", scope: [], title: "La console de mixage", figure: "son-chaine",
    definition: [
      "La <b>console</b> somme, niveaute, égalise et aiguille toutes les sources : chaque tranche (voie) traite un signal (préamp, EQ, auxiliaires, fader), et le master additionne les voies vers les départs.",
      "Physiquement, mixer = sommer des tensions : les bus analogiques additionnent les signaux à travers des résistances ; en numérique, l'addition se fait en virgule flottante. Le savoir-faire du technicien : garder de la marge (headroom) à chaque étage pour éviter la saturation du bus de somme."
    ]
  },
  {
    id: "a-ampli-puissance", label: "ampli", scope: [], title: "L'amplificateur de puissance", figure: "son-chaine",
    definition: [
      "L'<b>ampli de puissance</b> prend le niveau ligne et le transforme en signal de forte puissance capable de mover des membranes : quelques watts à plusieurs kilowatts sous 4 ou 8 Ω.",
      "Physiquement, l'ampli est un modulateur d'énergie : il ne « crée » pas le son, il module l'énergie de son alimentation au rythme du signal. D'où les précautions de puissance : un ampli sous-dimensionné pousse en saturation (distorsion carrée) et détruit les tweeters plus sûrement qu'un ampli « trop grand » bien utilisé."
    ]
  },
  {
    id: "a-enceinte", label: "enceinte", scope: [], title: "L'enceinte (transducteur)", figure: "son-diffusion",
    definition: [
      "Une <b>enceinte</b> convertit l'énergie électrique en onde acoustique : le courant traverse une bobine mobile dans un champ magnétique (force de Laplace F = B·I·L) qui entraîne la membrane.",
      "Chaque transducteur est optimisé pour une bande (graves : grandes membranes lentes ; aigus : petites membranes rapides) et le filtre passif (crossover) répartit le signal. Le chargement (baffle, caisson) contrôle le rayonnement arrière de la membrane — sans lui, les basses s'annulent par interférence."
    ]
  },
  {
    id: "a-cardioide", label: "cardioïde", scope: [], title: "Directivité cardioïde", figure: "son-micros",
    definition: [
      "Le <b>cardioïde</b> capte au maximum de face et s'annule à 180° (l'arrière) : sa sensibilité varie en cos(θ/2), d'où la forme en cœur.",
      "Physiquement, cette directivité vient de la combinaison d'un transducteur à gradient de pression (qui capte la différence de pression entre deux faces) et d'un port arrière retardé. Usage : isoler une voix du reste du plateau — mais attention à l'effet de proximité (boost de graves en se rapprochant)."
    ]
  },
  {
    id: "a-omnidirectionnel", label: "omnidirectionnel", scope: [], title: "Directivité omnidirectionnelle", figure: "son-micros",
    definition: [
      "Un micro <b>omnidirectionnel</b> capte uniformément dans toutes les directions : sa capsule ne mesure que la pression absolue, qui n'a pas de direction.",
      "Avantages scientifiques : aucune annulation directionnelle, donc pas d'effet de proximité, grave naturel, moins sensible aux bruits de manipulation et au vent. Inconvénient : isole moins — réservé aux cravates, ambiances et mesures."
    ]
  },
  {
    id: "a-bidirectionnel", label: "bidirectionnel", scope: [], title: "Directivité bidirectionnelle (8)", figure: "son-micros",
    definition: [
      "Le <b>bidirectionnel</b> (figure en 8) capte de face et de dos, en s'annulant sur les côtés : il mesure le gradient de pression entre ses deux faces, donc la différence avant/arrière.",
      "C'est la directivité naturelle des micros à ruban. Usage signature : deux interprètes face à face autour du même micro (interviews), ou captation stéréo Blumlein. Attention : les côtés muets exigent un placement précis."
    ]
  },
  {
    id: "a-micro-dynamique", label: "micro dynamique", scope: [], title: "Micro dynamique vs statique", figure: "son-micros",
    definition: [
      "Micro <b>dynamique</b> : une membrane pousse une bobine dans un aimant (induction électromagnétique, loi de Faraday). Sans alimentation, robuste, tolère des niveaux énormes — idéal scène et grosses sources (grosse caisse, amplis guitare).",
      "Micro <b>statique</b> : une capsule condensateur (armatures mobiles) délivre une tension proportionnelle à la distance ; très sensible, bande passante étendue, mais exige l'alimentation 48 V et craint l'humidité. Règle pratique : dynamique pour le plateau bruyant, statique pour le détail en studio."
    ]
  },
  {
    id: "a-phantom", label: "48 V", scope: [], title: "Alimentation fantôme (+48 V)", figure: "a-phantom",
    definition: [
      "L'alimentation <b>fantôme</b> envoie 48 V en continu sur les deux conducteurs du câble symétrique, à travers des résistances d'égal valeur : la tension est donc <b>identique</b> sur chaud et froid.",
      "Le signal étant différentiel (chaud − froid), cette tension continue commune ne le perturbe pas — elle est « invisible » pour l'audio, d'où « fantôme ». Le micro statique puise son courant entre les conducteurs et la masse. Un câble déséquilibré ou un cabling défectueux transforme ce 48 V en bruit violent dans les enceintes : toujours brancher avec faders baissés."
    ]
  },
  {
    id: "a-regle-3-pour-1", label: "3 pour 1", scope: [], title: "Règle des 3 pour 1", figure: "son-micros",
    definition: [
      "La <b>règle des 3 pour 1</b> : la distance entre deux micros doit être au moins <b>trois fois</b> la distance entre chaque micro et sa source.",
      "Justification physique : le son d'une source arrive déphasé dans le micro voisin ; si ce signal parasite est plus faible de 10 dB ou plus (3× de distance ≈ −9,5 dB en champ libre), l'interférence au sommage devient inaudible. C'est le remède le plus simple au peignage (comb filtering)."
    ]
  },
  {
    id: "a-retour-scene", label: "retours", scope: [], title: "Les retours de scène (wedges, in-ear)", figure: "son-diffusion",
    definition: [
      "Les <b>retours</b> (wedges au sol, in-ear) permettent aux interprètes de s'entendre : la façade, elle, est mixée pour le public et arrive en retard et déformée sur scène.",
      "Le défi est physique : le micro capte à la fois la source et le retour → risque de larsen. On limite donc le nombre de départs ouverts, on cale les wedges dans les annulations des micros (cardioïdes) et on privilégie les in-ear, qui coupent la boucle acoustique."
    ]
  },
  {
    id: "a-foh", label: "FOH", scope: [], title: "FOH — front of house, diffusion façade", figure: "son-diffusion",
    definition: [
      "<b>FOH</b> (front of house) désigne la diffusion principale, face au public, et par extension la position de mixage. Le système est conçu pour couvrir uniformément la salle : niveau et tonalité similaires partout.",
      "Physiquement, l'énergie acoustique décroît de 6 dB par doublement de distance en champ libre ; les systèmes linéaires (line arrays) compensent en modulant le couplage des éléments pour contrôler la directivité verticale et limiter l'énergie perdue au plafond."
    ]
  },
  {
    id: "a-larsen", label: "larsen", scope: [], title: "L'effet Larsen", figure: "a-larsen",
    definition: [
      "Le <b>larsen</b> est une oscillation auto-entretenue : le son reparti par les enceintes revient dans le micro ; si, à une fréquence donnée, le gain de la boucle atteint 1 et la phase se referme, le système s'entretient tout seul.",
      "La fréquence qui accroche est celle où le gain bouclé est maximal (souvent une résonance). Les remèdes jouent tous sur le même équation : réduire le gain de boucle (gain micro, distance, EQ destructif sur la fréquence fautive, directivité placée dans les annulations)."
    ]
  },
  {
    id: "a-in-ear", label: "In-ear", scope: [], title: "Écoutes in-ear", figure: "son-diffusion",
    definition: [
      "Les écoutes <b>in-ear</b> remplacent les wedges par des intra-auriculaires fermés : le mix arrive par câble ou radio directement dans les oreilles des interprètes.",
      "Bénéfices physiques : la boucle micro/enceinte est coupée (fini le larsen), le niveau sur scène baisse énormément (protection auditive), et le mix est identique quel que soit le déplacement. Contrepartie : l'isolement du monde extérieur — un micro d'ambiance est souvent ajouté pour garder le contact avec le public."
    ]
  }
);

GLOSSAIRE.push(
  {
    id: "a-xlr", label: "XLR", scope: [], title: "Le connecteur XLR", figure: "son-cables",
    definition: [
      "Le <b>XLR</b> (3 broches) est le connecteur audio professionnel : broche 1 = masse (blindage), 2 = chaud (+), 3 = froid (−). Verrouillable, il supporte les câbles longs et les manipulations de tournée.",
      "Son intérêt technique : il transporte un signal <b>symétrique</b> — le bruit capté le long du câble se présente identiquement sur chaud et froid et s'annule à la réception (rejet de mode commun, typiquement 60-80 dB). D'où sa capacité à porter du signal sur des dizaines de mètres."
    ]
  },
  {
    id: "a-jack", label: "Jack 6,35", scope: [], title: "Jack 6,35 mm mono et TRS", figure: "son-cables",
    definition: [
      "Le <b>jack 6,35 mm</b> existe en deux versions : <b>mono</b> (TS, 2 contacts — asymétrique, instrument) et <b>TRS</b> (3 contacts — symétrique ou stéréo).",
      "Piège physique du jack mono : un câble instrument asymétrique n'annule pas le bruit et se limite à quelques mètres. La même prise physique peut donc cacher deux circuits très différents : toujours vérifier TRS (anneau) vs TS avant de câbler une ligne longue."
    ]
  },
  {
    id: "a-rca", label: "RCA", scope: [], title: "Le connecteur RCA (cinch)", figure: "son-cables",
    definition: [
      "Le <b>RCA</b> est le connecteur grand public : un seul conducteur central + masse, signal <b>asymétrique</b> à niveau −10 dBV.",
      "Limite physique : sans annulation du mode commun, le bruit croît avec la longueur — rester sous 2-3 m et éviter de croiser les secteurs. En pro, on l'adapte parfois vers du XLR avec transformateurs qui rééquilibrent le signal."
    ]
  },
  {
    id: "a-dbfs", label: "dBFS", scope: [], title: "dBFS — décibels pleine échelle", figure: "son-niveaux",
    definition: [
      "<b>dBFS</b> (decibel Full Scale) mesure le niveau numérique : 0 dBFS est le maximum encodable, tout ce qui dépasse est écrêté. Les références sont donc négatives : −18 dBFS ≈ 0 VU, −12 à −6 dBFS pour les crêtes.",
      "Physiquement, la conversion analogique-numérique a une limite dure : au-delà de 0 dBFS, plus aucun niveau ne peut être représenté → distorsion brutale (clipping), irrécupérable. Contrairement à l'analogique qui sature progressivement, le numérique clippe instantanément."
    ]
  },
  {
    id: "a-clipping", label: "clipping", scope: [], title: "Le clipping (écrêtage)", figure: "son-niveaux",
    definition: [
      "Le <b>clipping</b> survient quand un étage reçoit un signal supérieur à sa capacité : les crêtes sont « coupées », le signal s'approche d'un créneau.",
      "Mathématiquement, un créneau est riche en harmoniques impairs de haut niveau — c'est une distorsion très audible et agressive. En numérique (au-delà de 0 dBFS), l'écrêtage est dur et définitif : les échantillons perdus ne se reconstruisent pas. En analogique, la saturation des transistors/lampes est progressive, parfois recherchée (saturation « chaude »)."
    ]
  },
  {
    id: "a-diversite", label: "diversité", scope: [], title: "Réception en diversité", figure: "son-hf",
    definition: [
      "La réception en <b>diversité</b> utilise <b>deux antennes</b> et commute (ou combine) en permanence vers la meilleure : les ondes UHF se réfléchissent sur le décor et créent des zones d'interférence (multipath).",
      "Physiquement, deux antennes espacées ne subissent pas les mêmes annulations au même instant : la probabilité que les deux soient en creux simultanément est faible. C'est ce qui rend la liaison fiable quand l'interprète se déplace."
    ]
  },
  {
    id: "a-squelch", label: "squelch", scope: [], title: "Squelch (silencieux)", figure: "son-hf",
    definition: [
      "Le <b>squelch</b> est un seuil de qualité signal : sous ce niveau, le récepteur se coupe (mute) au lieu de sortir du bruit de fond radio.",
      "Réglage scientifique : trop bas, on entend le souffle et des parasites entre les transmissions ; trop haut, on coupe des portions de signal légitime (marches rapides, antennes masquées). Le squelch se règle après le scan des fréquences, sur le bruit de fond réel du site."
    ]
  },
  {
    id: "a-intermodulation", label: "intermodulation", scope: [], title: "Intermodulation HF", figure: "son-hf",
    definition: [
      "Quand plusieurs émetteurs fonctionnent en même temps, leurs porteuses se mélangent dans les étages non linéaires des récepteurs et créent des fréquences <b>parasites</b> (sommes et différences des fréquences initiales).",
      "Un plan de fréquences bien calculé place les porteuses loin des produits d'intermodulation : c'est le rôle des calculateurs intégrés aux récepteurs. Ajouter « juste un micro de plus » sans replanifier peut faire tomber toute la flotte — d'où le scan systématique avant chaque représentation."
    ]
  },
  {
    id: "a-ratio", label: "ratio", scope: ["son"], title: "Ratio du compresseur", figure: "a-ratio",
    definition: [
      "Le <b>ratio</b> exprime la pente de réduction : 4:1 signifie qu'au-delà du seuil, une augmentation d'entrée de 4 dB ne produit que 1 dB de sortie.",
      "Physiquement, la compression réduit la dynamique (écart entre forts et faibles). Ratio faible (2:1 à 4:1) : contrôle doux, naturel — voix, bus. Ratio élevé (8:1 et plus, limiteur) : protection dure des crêtes. La compression agit sur l'enveloppe, l'EQ agit sur le spectre : les deux ne se remplacent pas."
    ]
  },
  {
    id: "a-par", label: "PAR", scope: [], title: "Le projecteur PAR", figure: "lumi-projecteurs",
    definition: [
      "Le <b>PAR</b> (Parabolic Aluminized Reflector) est un projecteur à optique intégrée : la lampe, le réflecteur et la lentille forment un bloc scellé. Faisceau ovale (créé par les nervures de la lentille), bord franc.",
      "Physiquement, la lentille nervurée redistribue la lumière en ellipse : le PAR se pose donc toujours avec l'axe long orienté selon le besoin (horizontal pour balayer la scène, vertical pour des bandes). Version LED aujourd'hui : même usage, couleurs par mélange RGBW, moins de chaleur."
    ]
  },
  {
    id: "a-fresnel", label: "Fresnel", scope: [], title: "PC et Fresnel", figure: "lumi-projecteurs",
    definition: [
      "Le <b>Fresnel</b> utilise une lentille à gradins (inventée pour les phares) : épaisse optiquement, fine physiquement. Associé à un miroir sphérique et une lampe excentrée, il donne un faisceau <b>doux et homogène</b>, avec halo progressif.",
      "Le <b>PC</b> (Piano Convexe) est l'intermédiaire : lentille pleine, faisceau plus net que le Fresnel mais plus doux que la découpe. Leur point commun : les deux font des <b>ombres douces</b> — idéaux pour modeler un visage au théâtre."
    ]
  },
  {
    id: "a-decoupe", label: "découpe", scope: [], title: "La découpe (profile)", figure: "lumi-projecteurs",
    definition: [
      "La <b>découpe</b> (profile spot) projette une image <b>nette et dessinable</b> : système optique à condenseurs + porte-filtres pour découper les bords, et porte-gobos pour projeter des formes.",
      "Physiquement, la source est condensée sur un plan focal : tout ce qui s'y trouve (volets, gobo) est reprojeté agrandi, net ou flou selon le tirage de la lentille (fondu « soft edge »). C'est l'instrument le plus « dessinant » du plateau."
    ]
  },
  {
    id: "a-gobo", label: "gobo", scope: [], title: "Le gobo", figure: "lumi-projecteurs",
    definition: [
      "Un <b>gobo</b> est un cache métallique ou verre inséré dans le plan focal d'une découpe : seule la lumière qui passe par sa forme atteint la scène.",
      "Physiquement, c'est une ombre portée agrandie : la projection reproduit fidèlement le motif (fenêtres, feuillage, textures). Les gobos verre, gravés et dichroïques, colorent la lumière par filtration spectrale au lieu de l'absorber — plus lumineux et plus précis que les gels."
    ]
  },
  {
    id: "a-poursuite", label: "poursuite", aliases: ["followspot"], scope: [], title: "La poursuite (followspot)", figure: "lumi-projecteurs",
    definition: [
      "La <b>poursuite</b> (followspot) est une découpe pilotée manuellement : l'opérateur suit l'interprète avec les joysticks (pan/tilt), règle l'iris (taille du faisceau) et le fondu.",
      "C'est la seule lumière « vivante » du plateau : tout le reste est programmé. Physiquement, la poursuite a une optique longue focale pour rester nette depuis la passerelle, et son iris joue le rôle de volets concentriques."
    ]
  },
  {
    id: "a-horiziode", label: "horiziode", aliases: ["horiziodes"], scope: [], title: "L'horiziode", figure: "lumi-projecteurs",
    definition: [
      "L'<b>horiziode</b> est le projecteur à diffusion très large dédié au fond de scène : réflecteur symétrique ou asymétrique, monté en <b>rampe</b> au sol ou en lisse. Le mot « <b>cyclo</b> » (cyclorama) désigne lui le fond de toile lui-même.",
      "Le défi physique : illuminer une surface de plusieurs mètres carrés avec un éclairement <b>constant</b> — d'où des optiques très diffuses et des cellules rapprochées qui se recouvrent. Un fond bien éclairé doit être uniforme à l'œil comme au photomètre (±10 %)."
    ]
  }
);

GLOSSAIRE.push(
  {
    id: "a-adresse-dmx", label: "adresse DMX", scope: [], title: "Adresse DMX et mode canaux", figure: "lumi-dmx",
    definition: [
      "L'<b>adresse DMX</b> (A001 à A512) est le numéro de canal à partir duquel un appareil lit ses ordres dans l'univers : un appareil de 7 canaux à l'adresse A001 occupe les canaux 1 à 7.",
      "Le <b>mode</b> (7, 8, 12 canaux…) détermine la longueur et la signification de la trame de l'appareil. L'erreur classique : adresse ou mode modifiés sans repatcher la console — l'appareil répond « bizarrement » alors qu'il fonctionne parfaitement."
    ]
  },
  {
    id: "a-termination", label: "120 Ω", scope: [], title: "Terminaison DMX (120 Ω)", figure: "lumi-dmx",
    definition: [
      "La ligne DMX est une transmission rapide (250 kbauds) sur câble 120 Ω : sans <b>bouchon de terminaison</b> au bout, le signal se réfléchit sur l'impédance de fin de ligne et perturbe les données.",
      "Physiquement, c'est le même phénomène qu'une corde dont l'onde revient : les réflexions s'additionnent au signal utile. Le bouchon (résistance 120 Ω entre Data+ et Data−) absorbe l'énergie résiduelle — obligatoire sur les longues lignes et les installations chargées."
    ]
  },

  {
    id: "a-triac", label: "triac", scope: [], title: "Le triac (gradateur)", figure: "a-triac",
    definition: [
      "Un <b>triac</b> est un semi-conducteur bistable : il reste bloqué tant qu'on ne l'amorce pas, puis conduit jusqu'au prochain passage à zéro du courant. Le gradateur retarde son amorçage dans chaque demi-alternance.",
      "C'est le <b>découpage de phase</b> : en coupant le début de l'alternance, on réduit la tension efficace (valeur quadratique moyenne) vue par la charge — donc la puissance du filament. Physique subtile : sur charge inductive ou à basse intensité, le triac peut se désamorcer (derrière les « pas » de gradation et les précautions de charge minimale)."
    ]
  },
  {
    id: "a-tungstene", label: "tungstène", scope: [], title: "Lampe à filament tungstène", figure: "lumi-kelvin",
    definition: [
      "La lampe <b>tungstène</b> produit sa lumière par incandescence : le filament chauffé à ~2 800 K rayonne un spectre <b>continu</b>, perçu à 3 200 K (blanc chaud).",
      "Physiquement, tout corps chaud rayonne (loi de Planck) : plus il chauffe, plus le rayonnement se décale vers le bleu — c'est pourquoi gradation = teinte qui rougit. Spectre continu = rendu des couleurs parfait (IRC 100), mais rendement faible : 95 % de l'énergie part en chaleur. Les lampes halogènes récupèrent partiellement le tungstène évaporé (cycle halogène)."
    ]
  },
  {
    id: "a-ctb-cto", label: "CTB/CTO", scope: [], title: "Gels de conversion CTB / CTO", figure: "lumi-kelvin",
    definition: [
      "<b>CTO</b> (Color Temperature Orange) réchauffe : convertit 5 600 K → 3 200 K. <b>CTB</b> (Color Temperature Blue) refroidit : 3 200 K → 5 600 K.",
      "Physiquement, ces gels sont des filtres sélectifs : le CTO absorbe une partie des courtes longueurs d'onde (bleus) pour déplacer l'équilibre spectral vers l'orange ; le CTB absorbe les longues (rouges). D'où la perte de luminosité associée (CTO ≈ −25 %, CTB ≈ −35 %) : on convertit de la couleur contre de l'intensité."
    ]
  },
  {
    id: "a-8-16-bits", label: "8 bits", scope: [], title: "Gradation 8 bits vs 16 bits", figure: "lumi-led",
    definition: [
      "En <b>8 bits</b>, l'intensité est codée sur 256 paliers (0-255) : dans les bas niveaux, l'écart entre deux paliers devient visible (sauts perceptibles). En <b>16 bits</b>, 65 536 paliers rendent la courbe continue.",
      "Physiologie : l'œil perçoit la lumière de façon logarithmique — les différences relatives comptent. Un pas de 1 sur 255 est invisible à 80 % mais énorme à 1 %. D'où la règle : 16 bits pour les fondus lents et les ambiances, 8 bits suffisants pour les effets rapides."
    ]
  },
  {
    id: "a-dimming", label: "dimming", scope: [], title: "Courbe de dimming LED", figure: "lumi-led",
    definition: [
      "La gradation LED se fait <b>dans l'appareil</b> : modulation de largeur d'impulsion (PWM) ou courant continu réduit. Chaque fabricant propose des <b>courbes</b> (linéaire, exponentielle, « théâtrale ») qui ajustent la réponse entre consigne DMX et intensité perçue.",
      "Physique du PWM : la LED clignote très vite et modifie le rapport allumé/éteint — invisible à l'œil, mais pas forcément pour une caméra (bandes de scan en vidéo). Le mode « high frequency » ou courant continu résout le problème face aux caméras."
    ]
  },
  {
    id: "a-rgbw", label: "RGBW", scope: [], title: "Mélange RGBW", figure: "lumi-led",
    definition: [
      "<b>RGBW</b> = canaux rouge, vert, bleu + <b>blanc</b> dédié : le blanc ajouté donne de la luminosité et un rendu plus propre que le mélange R+G+B (qui soustrait de l'efficacité).",
      "Physique du mélange : chaque LED émet un pic étroit de longueur d'onde ; le blanc obtenu par synthèse additive soustractive-des pics est irrégulier au spectromètre. Les canaux dédiés (ambre, UV, blanc chaud/froid) comblent les trous du spectre — d'où les appareils 5, 6, 7 canaux et leurs adresses plus longues."
    ]
  },
  {
    id: "a-plan-de-feu", label: "plan de feu", scope: [], title: "Le plan de feu", figure: "lumi-patch",
    definition: [
      "Le <b>plan de feu</b> est le document de référence lumière : pour chaque appareil, son positionnement (perche, sandow), son circuit, son adresse DMX, son usage et sa couleur.",
      "C'est le langage commun entre concepteur, régisseur lumière et électricien : le patch physique (circuit → gradateur), le patch DMX (gradateur → canal console) et les souvenirs de la console s'y lisent ensemble. Un plan à jour permet de dépanner n'importe quelle panne en quelques minutes, même des semaines après le montage."
    ]
  },
  {
    id: "a-cue", label: "cue", scope: [], title: "Cue et conduite", figure: "lumi-patch",
    definition: [
      "Une <b>cue</b> est un état lumière mémorisé : intensités de chaque circuit/canal, couleur, position. La <b>conduite</b> est la séquence des cues, déclenchés par le « Go » du régisseur en suivant le texte ou la musique.",
      "Chaque transition a un temps (fade) séparé en montée/descente : physiquement, la console interpole les valeurs entre deux états, canal par canal. La conduite est un acte de précision rythmique : un Go en avance ou en retard se voit immédiatement."
    ]
  },
  {
    id: "a-truss", label: "truss", scope: [], title: "Le tube (truss)", figure: "lumi-truss",
    definition: [
      "Le <b>truss</b> est la structure aluminium (tubes de 30 cm à 52 cm de côté) qui porte projecteurs et câbles. Il se calcule en charge admissible, portée et flèche : les tableaux du fabricant font foi.",
      "Physique : l'aluminium travaille en flexion — la charge au centre d'une portée crée un moment qui augmente avec le carré de la portée. D'où les règles : jamais de charge sur les connecteurs, élingues sur chaque appareil, grilles de protection sous les lampes chaudes."
    ]
  },
  {
    id: "a-playback", label: "playback", scope: [], title: "Playback vidéo", figure: "video-captation",
    definition: [
      "Le <b>playback</b> est la diffusion de contenus préenregistrés (bandes-annonces, habillages, videos d'ambiance) pendant le spectacle, au même titre qu'une caméra.",
      "Point technique crucial : le lecteur doit rester <b>synchronisé</b> avec le reste du système (genlock ou sortie propres) — une bande qui « saute » ou dérive en cadence se voit immédiatement au switch. D'où les lecteurs professionnels avec sortie référencée et lancement par timecode."
    ]
  },
  {
    id: "a-streaming", label: "streaming", scope: [], title: "Streaming en direct", figure: "video-workflow",
    definition: [
      "Le <b>streaming</b> encode le programme en temps réel et l'envoie à une plateforme : l'encodeur (OBS, boîtier matériel) compresse en H.264/H.265 et pousse un débit montant stable (6-10 Mbps pour du 1080p).",
      "Contrainte physique : le réseau montant (upload) est le goulot — une connexion filaire dédiée, mesurée avant le direct, vaut mieux que le meilleur encodeur. La latence d'encodage + transport (10 à 60 s) fait que le public en ligne voit toujours « en retard » sur la salle."
    ]
  },
  {
    id: "a-enregistrement-iso", label: "enregistrement iso", scope: [], title: "Enregistrement PGM + iso", figure: "video-workflow",
    definition: [
      "En multi-caméras, on enregistre le <b>PGM</b> (le programme monté) et chaque source <b>iso</b> (isolée) en parallèle : la caméra 1 seule, la 2 seule, etc.",
      "Intérêt : le montage ultérieur peut refaire des choix que le réalisateur n'a pas faits en direct. Coût : n fois l'espace disque et les cartes. La règle 3-2-1 (3 copies, 2 supports, 1 hors site) s'applique dès la captation — un enregistrement unique n'est pas un enregistrement sûr."
    ]
  },
  {
    id: "a-cadences", label: "25p / 50i", scope: [], title: "Cadences 25p / 50i / 50p", figure: "video-captation",
    definition: [
      "En Europe (50 Hz), les cadences sont des sous-multiples du réseau : <b>25p</b> (progressif, 25 images/s), <b>50i</b> (entrelacé, 25 images en 2 trames), <b>50p</b> (50 images/s).",
      "Physique du mouvement : plus de images par seconde = flou de bougé réduit et rendu plus « brut » (sport, concert) ; 25p laisse du flou naturel, perçu « cinéma » (24p). L'entrelacement (50i) double la cadence temporelle en coupant chaque image en deux trames — à éviter pour la diffusion web (artefacts sur les mouvements)."
    ]
  },
  {
    id: "a-profondeur-champ", label: "profondeur de champ", scope: [], title: "Profondeur de champ", figure: "video-exposition",
    definition: [
      "La <b>profondeur de champ</b> est la plage de netteté devant et derrière le point de mise au point. Elle dépend de l'ouverture (diaphragme), de la focale et de la distance au sujet.",
      "Physique optique : une grande ouverture (f/2.8) fait converger des faisceaux larges — le cercle de confusion croît vite hors du plan focal → fond flou (bokeh). À f/11, les faisceaux sont fins : presque tout est net. En spectacle, on privilégie souvent la profondeur (diaphragme fermé) car la lumière change et les interprètes bougent."
    ]
  },
  {
    id: "a-zebra", label: "zébra", scope: [], title: "Zébra (indicateur de surexposition)", figure: "video-exposition",
    definition: [
      "Le <b>zébra</b> affiche des rayures sur les zones de l'image au-delà d'un seuil de luminance réglable (souvent 95-100 %) : c'est l'alerte de surexposition avant l'enregistrement.",
      "En numérique, une zone « brûlée » est perdue : les canaux RGB sont saturés à 255 et aucune information ne peut être récupérée en post (contrairement aux basses lumières, qui gardent du détail). Le zébra est donc le garde-fou n°1 en spectacle, où les projecteurs crètent les visages."
    ]
  },
  {
    id: "a-scopes", label: "scopes", scope: [], title: "Les scopes (waveform, vectroscope)", figure: "video-scopes",
    definition: [
      "Les <b>scopes</b> sont les instruments de mesure de l'image : le <b>waveform</b> trace la luminance (0-100 IRE) de chaque ligne, le vectroscope place les chrominances sur un cercle (axes R, G, B, Mag…).",
      "Pourquoi mesurer plutôt que « regarder » : l'écran et l'œil s'adaptent (constance perceptuelle) — une image bleutée paraît normale après quelques minutes. Le scope ne s'adapte jamais : c'est la vérité objective du signal, indispensable pour étalonner et matcher les caméras."
    ]
  },
  {
    id: "a-carte-grise", label: "carte grise", scope: [], title: "Étalonnage sur carte grise", figure: "video-scopes",
    definition: [
      "Une <b>carte grise</b> (charte de calibration) est éclairée par la lumière du plateau et filmée : sa teinte neutre sert de référence pour régler le blanc de chaque caméra.",
      "Physique de la couleur : la caméra doit « savoir » ce qu'est le blanc sous un éclairage donné (balance des blancs). Tant que le gris neutre est rendu neutre, toutes les couleurs juste. En spectacle mixte (tungstène + LED), chaque caméra se cale sous la lumière réelle de sa zone — puis on matche au scopes."
    ]
  }
);

GLOSSAIRE.push(
  {
    id: "a-pgm-pvw", label: "PGM", scope: [], title: "PGM et PVW", figure: "video-switch",
    definition: [
      "<b>PGM</b> (Program) est la sortie diffusée — ce que voient écrans et enregistrement. <b>PVW</b> (Preview) est la prévisualisation de la prochaine source, visible seulement sur le moniteur de régie.",
      "Le principe du switch : préparer la source suivante en PVW, puis la basculer en PGM d'un geste. En mélangeur physique, les bus A/B et le fader réalisent cette bascule ; en numérique, chaque bus est un calque. Confondre PVW et PGM = diffuser un carton technique au public."
    ]
  },
  {
    id: "a-transitions", label: "transitions", scope: [], title: "Transitions : cut, mix, wipe", figure: "video-switch",
    definition: [
      "<b>Cut</b> : bascule instantanée. <b>Mix</b> : fondu enchaîné, les deux images se superposent pendant le temps de transition. <b>Wipe</b> : balayage, une image chasse l'autre selon une forme.",
      "Physiquement, le mix fait la moyenne pondérée des deux signaux (crossfade) — sur les deux sources ne doivent pas contenir de mouvements contradictoires au même endroit, sinon l'image « tremble » pendant la transition. Le cut reste la transition la plus lisible et la plus utilisée en direct."
    ]
  },
  {
    id: "a-incrustation", label: "incrustation", scope: [], title: "L'incrustation (key)", figure: "video-switch",
    definition: [
      "Une <b>incrustation</b> (key) superpose une source sur une autre : cartons, sous-titres, logo, ou incrustation chroma (fond vert/bleu).",
      "Principe : la troisième source (key) sert de masque — là où elle est claire (luminance key) ou de la teinte choisie (chroma key), la vidéo de fond laisse passer la vidéo incrustée. Un liseré lumineux (edge) dénonce un contraste mal réglé : la qualité vient du contraste entre sujet et fond."
    ]
  },
  {
    id: "a-genlock", label: "genlock", scope: [], title: "Genlock — synchronisation des sources", figure: "video-switch",
    definition: [
      "Le <b>genlock</b> (generator locking) verrouille toutes les sources sur la même horloge vidéo : chaque image commence au même instant, ce qui autorise les cuts propres.",
      "Sans genlock, deux caméras décalées produisent des sauts d'image au moment du cut (l'image « roule » ou tremble une frame). Physiquement, chaque caméra lit son capteur au rythme de son propre oscillateur : le signal de référence (black burst ou tri-level) les synchronise tous — le playback inclus."
    ]
  },
  {
    id: "a-waveform", label: "waveform", scope: [], title: "Le waveform (et l'échelle IRE)", figure: "video-scopes",
    definition: [
      "Le <b>waveform</b> trace la luminance de l'image en fonction de la position : chaque ligne de l'image devient une ligne du graphe, du noir (0 IRE) au blanc (100 IRE).",
      "L'<b>IRE</b> est l'unité de niveau vidéo : 0 = noir légal, 100 = blanc légal ; tout ce qui dépasse est hors norme et sera clippé à la diffusion. Lecture rapide : un visage correctement exposé place les tons chair entre 50 et 70 IRE ; un plafond qui touche 100 IRE est brûlé."
    ]
  },
  {
    id: "a-videoprojecteur", label: "vidéoprojecteur", scope: [], title: "Le vidéoprojecteur", figure: "video-ecran",
    definition: [
      "Le <b>vidéoprojecteur</b> forme l'image par sa lentille : la <b>distance de projection</b> = largeur d'image × facteur de lentille (throw ratio). Choisir la lentille, c'est placer le projecteur avant de monter la structure.",
      "Physique : la luminosité perçue se répartit sur la surface — doubler la diagonale divise la luminance par 4 (même flux lumineux sur 4× de surface). D'où les unités : lumens du projecteur ÷ surface = lux à l'écran, à comparer à la lumière ambiante (en spectacle, on vise 5-10× plus)."
    ]
  },
  {
    id: "a-muare", label: "muaré", scope: [], title: "Muaré (fréquences LED)", figure: "video-ecran",
    definition: [
      "Le <b>muaré</b> est un motif ondulant qui apparaît quand deux trames périodiques se superposent : la trame de pixels de l'écran et la trame du capteur de la caméra, ou les impulsions PWM des LED.",
      "Physiquement, c'est un phénomène de battement : deux fréquences proches créent une fréquence différence (fréquence de battement) visible comme des moirures. Remèdes : changer légèrement l'angle caméra/écran, ajuster la cadence, désactiver le PWM des LED visibles à l'image."
    ]
  },
  {
    id: "a-sdi", label: "SDI", scope: [], title: "Le SDI", figure: "video-ecran",
    definition: [
      "<b>SDI</b> (Serial Digital Interface) est la liaison vidéo professionnelle : coaxial 75 Ω, BNC verrouillable, jusqu'à 100 m et plus sans compression. Le <b>12G-SDI</b> transporte la 4K sur un seul câble.",
      "Avantage clé : le SDI transporte aussi l'audio embarqué, le timecode et les données de contrôle dans la même trame — un seul câble par caméra. Sa robustesse électrique (impédance adaptée, pas de réflexions) en fait le standard des régies, là où le HDMI plafonne à ~10-15 m."
    ]
  },
  {
    id: "a-hdmi", label: "HDMI", scope: [], title: "Le HDMI et ses limites", figure: "video-ecran",
    definition: [
      "Le <b>HDMI</b> transporte vidéo + audio sur câble courte distance (10-15 m en pratique, moins en 4K). Prévu pour le salon, il est fragile en usage professionnel : connecteur non verrouillé, câbles de qualité inégale.",
      "Au-delà de ces distances, on utilise des <b>extenders HDBaseT</b> (jusqu'à 100 m sur RJ45) ou de la fibre optique. Physique : les très hauts débits (18 Gbps en 4K60) rendent le signal sensible à l'atténuation et aux réflexions — un câble « qui marche en 1080p » peut échouer en 4K."
    ]
  },
  {
    id: "a-regle-321", label: "3-2-1", scope: [], title: "Règle 3-2-1 des sauvegardes", figure: "video-workflow",
    definition: [
      "La règle <b>3-2-1</b> : <b>3 copies</b> des données, sur <b>2 supports différents</b>, dont <b>1 hors site</b> (autre bâtiment, cloud).",
      "C'est la réponse statistique aux pannes : une carte SD peut mourir, un disque peut tomber, un bâtiment peut brûler — la probabilité que les trois supports lâchent simultanément est quasi nulle. En captation d'événement, la règle s'applique dès la nuit du tournage : copier, vérifier (checksum), avant même de libérer les cartes."
    ]
  },
  {
    id: "a-num-video", label: "numérisation", aliases: ["luminance", "chrominance"], scope: ["video"], title: "Numérisation vidéo : Y, Cb, Cr", figure: "a-num-video",
    definition: [
      "Numériser une image : chaque pixel est mesuré puis codé en nombres. La vidéo sépare le signal en <b>luminance</b> (Y : la lumière, le détail en noir et blanc) et en <b>chrominance</b> (Cb et Cr : l'information couleur).",
      "Physique de la vision : l'œil distingue beaucoup mieux les variations de luminosité que de teinte. On peut donc réduire la résolution de la couleur sans que cela se voie — c'est le sous-échantillonnage <b>4:2:2</b> (une valeur de couleur pour deux pixels, standard broadcast) ou <b>4:2:0</b> (une pour quatre pixels, web). Le <b>4:4:4</b> garde tout (infographie, étalonnage pointu).",
      "Profondeur : chaque composante est codée sur <b>8 bits</b> (256 niveaux) ou <b>10 bits</b> (1024 niveaux) — plus de bits = dégradés plus doux, précieux en étalonnage.",
      "Une fois échantillonnée et quantifiée, l'image devient un flux énorme (une 1080p 10 bits 4:2:2 non compressée dépasse 1 Gbps) : c'est là qu'intervient le <b>codec</b>."
    ]
  },
  {
    id: "a-debit-video", label: "dimensionner le débit", scope: ["video"], title: "Dimensionner le débit vidéo", figure: "a-debit-video",
    definition: [
      "Méthode rapide en 3 étapes : <b>1)</b> la qualité choisie fixe le débit (H.264 1080p25 ≈ 8 Mbits/s, 4K ≈ 35 Mbits/s, ProRes 422 ≈ 147 Mbits/s) ; <b>2)</b> espace disque : <b>Go/h = débit (Mbits/s) × 0,45</b> ; <b>3)</b> total = Go/h × durée × nombre de caméras ISO, avec une marge × 1,5.",
      "Exemple : tournage de 2 h avec 3 caméras en iso à 8 Mbits/s → 8 × 0,45 = 3,6 Go/h par caméra → 3,6 × 2 × 3 ≈ 22 Go, × 1,5 de marge ≈ <b>33 Go</b> de cartes à prévoir.",
      "Repères : H.265 divise environ par 2 le débit à qualité égale. Le streaming n'occupe pas d'espace disque mais exige un débit montant stable (6-10 Mbits/s pour du 1080p)."
    ]
  },
  {
    id: "a-debit-audio", label: "dimensionner", scope: ["son"], title: "Dimensionner l'enregistrement audio", figure: "a-debit-audio",
    definition: [
      "Formule du débit audio brut : <b>débit (kbits/s) = fréquence d'échantillonnage × profondeur en bits × nombre de canaux ÷ 1000</b>. Exemple : 48 kHz × 24 bits × 2 (stéréo) = 2,3 Mbits/s.",
      "Espace disque : on divise par 8 pour passer en octets — 2,3 Mbits/s ≈ 288 Ko/s ≈ <b>17 Mo par minute ≈ 1 Go par heure</b> en WAV stéréo 48 kHz / 24 bits.",
      "En compressé : MP3 320 kbits/s ≈ 140 Mo/h, AAC 128 kbits/s (streaming) ≈ 55 Mo/h — mais la compression est définitive : on ne retrouve jamais les bits perdus.",
      "Réflexe captation : enregistrer en WAV brut (ou BWF horodaté) pour le mix et la post-production ; réserver le MP3/AAC aux maquettes et aux retours."
    ]
  },
  {
    id: "a-codec", label: "codec", scope: ["video"], title: "Comment fonctionne un codec", figure: "a-codec",
    definition: [
      "Un <b>codec</b> (coder-decoder) compresse la vidéo : <b>ProRes / DNxHD</b> sont des codecs « légers » (compression modérée, montage fluide), <b>H.264 / H.265</b> des codecs de diffusion (très compressés, débits faibles).",
      "Comment ça marche : la vidéo ne code presque que ce qui change. Images <b>I</b> (clés, codées en entier), images <b>P</b> (différences avec la précédente), images <b>B</b> (interpolées entre deux) : l'ensemble forme un <b>GOP</b> (cycle entre deux images I). Le codec supprime aussi les redondances spatiales (zones uniformes d'une même image).",
      "En captation : codecs <b>intra</b> (ProRes, DNxHD — chaque image complète, robuste au montage) ou <b>long-GOP</b> (H.264/H.265, XAVC — flux très léger). Plus la compression est forte, plus les artefacts (blocages) apparaissent dans les mouvements — d'où la règle : encoder en ProRes pour monter, exporter en H.264 pour diffuser."
    ]
  },
  {
    id: "a-feuille-conduite", label: "feuille de conduite", scope: [], title: "La feuille de conduite", figure: "video-talkback",
    definition: [
      "La <b>feuille de conduite</b> est le document du réalisateur : séquence par séquence, quelles sources sont utilisées, quels cuts, quels cartons, quelles entrées son.",
      "En direct, c'est le score du musicien : le régisseur/realisateur annonce (« Caméra 1, cadre large… cut 1 ») et tout l'équipage suit le même document. Une feuille à jour — annotée en répétition — est ce qui permet à une régie de 5 personnes de fonctionner comme un seul opérateur."
    ]
  },
  {
    id: "a-canaux-intercom", label: "canaux", scope: [], title: "Canaux d'intercom", figure: "video-talkback",
    definition: [
      "L'intercom professionnel fonctionne par <b>canaux</b> indépendants : A = régie vidéo, B = son, C = plateau. Chaque poste s'abonne aux canaux dont il a besoin.",
      "Physique de la communication : un canal ouvert à tous devient rapidement inaudible (cacophonie) — la discipline des canaux est ce qui permet à chacun d'entendre ce qui le concerne. Le talkback est le système nerveux du plateau : sans lui, une multi-caméra s'effondre en quelques minutes."
    ]
  }
);

/* --------- Carte des points cliquables des schémas --------- */

const HOTSPOTS = {
  "elec-ohm": [
    { label: "U", term: "g-tension" },
    { label: "I", term: "g-courant" },
    { label: "R", term: "g-resistance" },
    { label: "Résistance", term: "g-resistance" },
    { label: "P = U × I", term: "g-puissance" }
  ],
  "elec-triphase": [
    { label: "L1", term: "a-phase" },
    { label: "L2", term: "a-phase" },
    { label: "L3", term: "a-phase" },
    { label: "décalage 120°", term: "g-triphase" },
    { label: "Neutre", term: "a-neutre" },
    { label: "400 V", term: "g-triphase" }
  ],
  "elec-differentiel": [
    { label: "Différentiel", term: "g-differentiel" },
    { label: "30 mA", term: "a-courant-de-fuite" },
    { label: "Terre", term: "g-terre" },
    { label: "Consigner", term: "g-consignation" },
    { label: "2. VAT", term: "a-vat" }
  ],
  "elec-distribution": [
    { label: "Jeu de barres", term: "a-jeu-de-barres" },
    { label: "Disjonct.", term: "g-disjoncteur" },
    { label: "Triphasé 63 A", term: "g-triphase" },
    { label: "calibre", term: "g-calibre" }
  ],
  "elec-disjoncteur": [
    { label: "16 A", term: "g-calibre" },
    { label: "Zone thermique", term: "a-thermique" },
    { label: "Zone magnétique", term: "a-magnetique" },
    { label: "surcharges", term: "a-surcharge" },
    { label: "court-circuit", term: "a-court-circuit" },
    { label: "Calibre", term: "g-calibre" }
  ],
  "elec-cables": [
    { label: "Section", term: "a-section" },
    { label: "Intensité admissible", term: "g-courant" }
  ],
  "elec-connecteurs": [
    { label: "Schuko", term: "a-schuko" },
    { label: "Powercon", term: "a-powercon" },
    { label: "P17 / P19", term: "a-cee" }
  ],
  "son-chaine": [
    { label: "Micro", term: "a-micro" },
    { label: "Préampli", term: "a-preampli" },
    { label: "gain", term: "g-gain" },
    { label: "Console", term: "a-console-mixage" },
    { label: "EQ + Comp", term: "g-eq" },
    { label: "Ampli", term: "a-ampli-puissance" },
    { label: "Enceintes", term: "a-enceinte" },
    { label: "FOH + retours", term: "a-foh" },
    { label: "Niveaux de signal", term: "g-dbu" },
    { label: "+4 dBu", term: "g-dbu" },
    { label: "Gain staging", term: "g-gain" }
  ],
  "son-micros": [
    { label: "Cardioïde", term: "a-cardioide" },
    { label: "Omnidirectionnel", term: "a-omnidirectionnel" },
    { label: "Bidirectionnel", term: "a-bidirectionnel" },
    { label: "Dynamique", term: "a-micro-dynamique" },
    { label: "+48 V phantom", term: "a-phantom" },
    { label: "3 pour 1", term: "a-regle-3-pour-1" }
  ],
  "son-diffusion": [
    { label: "retours", term: "a-retour-scene" },
    { label: "diffusion principale", term: "a-foh" },
    { label: "anti-larsen", term: "a-larsen" },
    { label: "Micro jamais face", term: "a-micro" },
    { label: "In-ear", term: "a-in-ear" }
  ],
  "son-cables": [
    { label: "XLR", term: "a-xlr" },
    { label: "Jack 6,35", term: "a-jack" },
    { label: "RCA : grand public", term: "a-rca" },
    { label: "Symétrique : le bruit", term: "g-symetrique" }
  ],
  "son-niveaux": [
    { label: "clipping", term: "a-clipping" },
    { label: "dBFS", term: "a-dbfs" },
    { label: "+4 dBu", term: "g-dbu" },
    { label: "Gain staging", term: "g-gain" }
  ],
  "son-hf": [
    { label: "liaison radio", term: "g-hf" },
    { label: "diversité", term: "a-diversite" },
    { label: "Squelch", term: "a-squelch" },
    { label: "intermodulation", term: "a-intermodulation" }
  ],
  "a-ratio": [
    { label: "seuil", term: "g-compresseur" }
  ],
  "g-gate": [
    { label: "seuil", term: "g-compresseur" },
    { label: "compression", term: "g-compresseur" }
  ],
  "a-num-video": [
    { label: "bits", term: "a-8-16-bits" },
    { label: "échantillonnage", term: "num-echantillonnage" }
  ],
  "a-debit-video": [
    { label: "ProRes", term: "a-codec" },
    { label: "H.264", term: "a-codec" }
  ],
  "a-debit-audio": [
    { label: "fréquence", term: "num-frequence" }
  ],
  "son-eq": [
    { label: "EQ : creuser", term: "g-eq" },
    { label: "Compresseur", term: "g-compresseur" },
    { label: "seuil", term: "g-compresseur" },
    { label: "Ratio", term: "a-ratio" }
  ],
  "lumi-projecteurs": [
    { label: "PAR", term: "a-par" },
    { label: "PC / Fresnel", term: "a-fresnel" },
    { label: "Découpe", term: "a-decoupe" },
    { label: "gobos", term: "a-gobo" },
    { label: "Poursuite", term: "a-poursuite" },
    { label: "Température de couleur", term: "g-kelvin" },
    { label: "Horiziode", term: "a-horiziode" }
  ],
  "lumi-dmx": [
    { label: "univers 512", term: "g-dmx" },
    { label: "A001", term: "a-adresse-dmx" },
    { label: "A009", term: "a-adresse-dmx" },
    { label: "A017", term: "a-adresse-dmx" },
    { label: "120 Ω", term: "a-termination" },
    { label: "Art-Net", term: "g-artnet" }
  ],
  "lumi-gradateur": [
    { label: "Découpage de phase", term: "g-gradateur" },
    { label: "triac", term: "a-triac" },
    { label: "Préheat", term: "g-preheat" }
  ],
  "lumi-kelvin": [
    { label: "Tungstène", term: "a-tungstene" },
    { label: "3200 K", term: "g-kelvin" },
    { label: "5600 K", term: "g-kelvin" },
    { label: "CTB/CTO", term: "a-ctb-cto" }
  ],
  "lumi-led": [
    { label: "LED", term: "g-led" },
    { label: "8 bits", term: "a-8-16-bits" },
    { label: "16 bits", term: "a-8-16-bits" },
    { label: "dimming", term: "a-dimming" },
    { label: "RGBW", term: "a-rgbw" }
  ],
  "lumi-patch": [
    { label: "Canal DMX", term: "g-dmx" },
    { label: "A001", term: "a-adresse-dmx" },
    { label: "A009", term: "a-adresse-dmx" },
    { label: "A033", term: "a-adresse-dmx" },
    { label: "plan de feu", term: "a-plan-de-feu" },
    { label: "cues", term: "a-cue" },
    { label: "Poursuite", term: "a-poursuite" }
  ],
  "lumi-truss": [
    { label: "truss", term: "a-truss" },
    { label: "élingue", term: "g-accroche" }
  ],
  "video-captation": [
    { label: "Switch", term: "g-switch" },
    { label: "Playback", term: "a-playback" },
    { label: "Enregistrement", term: "a-enregistrement-iso" },
    { label: "Streaming", term: "a-streaming" },
    { label: "25p / 50i", term: "a-cadences" }
  ],
  "video-exposition": [
    { label: "Ouverture", term: "g-ouverture" },
    { label: "profondeur de champ", term: "a-profondeur-champ" },
    { label: "Obturation", term: "g-obturation" },
    { label: "Gain / ISO", term: "g-iso" },
    { label: "zébra", term: "a-zebra" }
  ],
  "video-switch": [
    { label: "PGM — programme", term: "a-pgm-pvw" },
    { label: "PVW — prévisualisation", term: "a-pgm-pvw" },
    { label: "Cut (net)", term: "a-transitions" },
    { label: "Key (incrustation", term: "a-incrustation" },
    { label: "Genlock", term: "a-genlock" }
  ],
  "video-scopes": [
    { label: "100 IRE", term: "a-waveform" },
    { label: "Waveform", term: "a-waveform" },
    { label: "carte grise", term: "a-carte-grise" },
    { label: "3200 K", term: "g-kelvin" },
    { label: "Talkback", term: "g-talkback" }
  ],
  "video-ecran": [
    { label: "Vidéoprojecteur", term: "a-videoprojecteur" },
    { label: "facteur de lentille", term: "a-videoprojecteur" },
    { label: "muaré", term: "a-muare" },
    { label: "SDI : professionnel", term: "a-sdi" },
    { label: "HDMI : courte", term: "a-hdmi" }
  ],
  "video-workflow": [
    { label: "Règle 3-2-1", term: "a-regle-321" },
    { label: "Codecs", term: "a-codec" },
    { label: "ProRes", term: "a-codec" },
    { label: "H.264", term: "a-codec" },
    { label: "Streaming", term: "a-streaming" }
  ],
  "video-talkback": [
    { label: "Feuille de conduite", term: "a-feuille-conduite" },
    { label: "Canal A", term: "a-canaux-intercom" },
    { label: "Canal B", term: "a-canaux-intercom" },
    { label: "Canal C", term: "a-canaux-intercom" }
  ]
};

/* --------- Numérisation : figures dédiées --------- */

Object.assign(DIAGRAMS, {

  "num-son": {
    caption: "Numérisation : la pression acoustique est mesurée (échantillonnage) puis arrondie en nombres (quantification)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M 40 100 Q 80 40 120 100 T 200 100 T 280 100 T 360 100 T 440 100 T 520 100 T 600 100" fill="none" stroke="#9aa2b5" stroke-width="2"/>
  <g fill="#f59e0b">
    <circle cx="40" cy="100" r="4"/><circle cx="80" cy="70" r="4"/><circle cx="120" cy="100" r="4"/><circle cx="160" cy="70" r="4"/>
    <circle cx="200" cy="100" r="4"/><circle cx="240" cy="70" r="4"/><circle cx="280" cy="100" r="4"/><circle cx="320" cy="70" r="4"/>
  </g>
  <text x="320" y="30" text-anchor="middle" font-size="13" fill="#e8eaf0">1. Échantillonnage : une mesure toutes les 1/48 000 s</text>
  <text x="320" y="55" text-anchor="middle" font-size="12" fill="#9aa2b5">Bande passante conservée = fréquence / 2 (24 kHz à 48 kHz)</text>
  <path d="M 40 240 L 60 240 L 60 210 L 100 210 L 100 240 L 140 240 L 140 210 L 180 210 L 180 240 L 220 240 L 220 210 L 260 210 L 260 240 L 300 240 L 300 210 L 340 210 L 340 240" fill="none" stroke="#22c55e" stroke-width="3"/>
  <path d="M 40 245 Q 80 200 120 245 T 200 245 T 280 245 T 360 245" fill="none" stroke="#2a3040" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="320" y="160" text-anchor="middle" font-size="13" fill="#e8eaf0">2. Quantification : chaque mesure arrondie sur 65 536 niveaux (16 bits)</text>
  <text x="320" y="185" text-anchor="middle" font-size="12" fill="#9aa2b5">24 bits = 16,7 millions de niveaux — chaque bit ≈ +6 dB de dynamique</text>
  <text x="320" y="290" text-anchor="middle" font-size="12" fill="#9aa2b5">Résultat : une suite de nombres binaires — 48 000 × 24 bits ≈ 1,15 Mbit/s par canal</text>
</svg>`
  },

  "num-aliasing": {
    caption: "Repliement de spectre : échantillonné trop lentement, un signal rapide apparaît comme une fréquence fantôme plus basse",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M 40 130 Q 55 70 70 130 T 100 130 T 130 130 T 160 130 T 190 130 T 220 130 T 250 130 T 280 130 T 310 130 T 340 130 T 370 130 T 400 130" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <path d="M 40 130 Q 130 40 220 130 T 400 130" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="7 5"/>
  <g stroke="#9aa2b5" stroke-width="1">
    <line x1="40" y1="60" x2="40" y2="200"/><line x1="80" y1="60" x2="80" y2="200"/><line x1="120" y1="60" x2="120" y2="200"/>
    <line x1="160" y1="60" x2="160" y2="200"/><line x1="200" y1="60" x2="200" y2="200"/><line x1="240" y1="60" x2="240" y2="200"/>
    <line x1="280" y1="60" x2="280" y2="200"/><line x1="320" y1="60" x2="320" y2="200"/><line x1="360" y1="60" x2="360" y2="200"/><line x1="400" y1="60" x2="400" y2="200"/>
  </g>
  <text x="220" y="40" text-anchor="middle" font-size="12" fill="#38bdf8">— Signal réel (trop rapide pour l'échantillonnage)</text>
  <text x="220" y="230" text-anchor="middle" font-size="12" fill="#ef4444">— Fréquence « fantôme » reconstruite (alias)</text>
  <rect x="440" y="60" width="170" height="140" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="2"/>
  <text x="525" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">Shannon</text>
  <text x="525" y="115" text-anchor="middle" font-size="12" fill="#e8eaf0">fs &gt; 2 × f max</text>
  <text x="525" y="140" text-anchor="middle" font-size="11" fill="#9aa2b5">48 kHz → 24 kHz max</text>
  <text x="525" y="165" text-anchor="middle" font-size="11" fill="#9aa2b5">Filtre anti-repliement</text>
  <text x="525" y="182" text-anchor="middle" font-size="11" fill="#9aa2b5">obligatoire en entrée</text>
  <text x="320" y="290" text-anchor="middle" font-size="12" fill="#9aa2b5">Une fréquence au-dessus de fs/2 se « replie » en</text>
  <text x="320" y="306" text-anchor="middle" font-size="12" fill="#9aa2b5">dessous : artefacts impossibles à retirer après coup</text>
</svg>`
  },

  "num-bits": {
    caption: "Quantification : plus la profondeur de bits est grande, plus l'erreur d'arrondi (bruit) est faible",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M 60 200 Q 110 120 160 200 T 260 200 T 360 200 T 460 200" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
  <path d="M 60 200 L 110 200 L 110 170 L 160 170 L 160 200 L 210 200 L 210 170 L 260 170 L 260 200 L 310 200 L 310 170 L 360 170 L 360 200 L 410 200 L 410 170 L 460 170" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
  <g stroke="#ef4444" stroke-width="1.5">
    <line x1="110" y1="172" x2="110" y2="190"/><line x1="160" y1="198" x2="160" y2="185"/><line x1="260" y1="198" x2="260" y2="185"/><line x1="360" y1="198" x2="360" y2="185"/>
  </g>
  <text x="60" y="42" text-anchor="start" font-size="13" fill="#e8eaf0">8 bits = 256 niveaux</text>
  <text x="60" y="62" text-anchor="start" font-size="13" fill="#e8eaf0">16 bits = 65 536 niveaux</text>
  <text x="60" y="82" text-anchor="start" font-size="13" fill="#e8eaf0">24 bits = 16,7 millions de niveaux</text>
  <text x="60" y="104" text-anchor="start" font-size="12" fill="#9aa2b5">Chaque bit supplémentaire ≈ +6 dB de dynamique</text>
  <text x="260" y="235" text-anchor="middle" font-size="11" fill="#ef4444">erreur d'arrondi = bruit de quantification</text>
  <text x="320" y="285" text-anchor="middle" font-size="12" fill="#9aa2b5">Le dither (bruit très léger ajouté) masque ce bruit et rend l'arrondi inaudible</text>
</svg>`
  },

  "num-pwm": {
    caption: "PWM : la LED s'allume et s'éteint très vite — le rapport allumé/éteint donne l'intensité perçue",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g stroke="#f59e0b" stroke-width="2.5" fill="none">
    <path d="M 40 80 H 80 V 110 H 120 V 80 H 160 V 110 H 200 V 80 H 240"/>
    <path d="M 40 160 H 120 V 190 H 200 V 160 H 280 V 190 H 360 V 160 H 440"/>
    <path d="M 40 240 H 160 V 270 H 280 V 240 H 400 V 270 H 520 V 240 H 620"/>
  </g>
  <g font-size="12" fill="#e8eaf0">
    <text x="300" y="72">25 % allumé → faible</text>
    <text x="460" y="152">50 % → moyen</text>
    <text x="540" y="232">75 % → fort</text>
  </g>
  <text x="320" y="40" text-anchor="middle" font-size="13" fill="#e8eaf0">Rapport cyclique = intensité perçue (l'œil moyenne)</text>
  <text x="320" y="300" text-anchor="middle" font-size="12" fill="#9aa2b5">Fréquence PWM basse = bandes visibles à la caméra — mode haute fréquence face aux caméras</text>
</svg>`
  }

});

/* --------- Numérisation : entrées du glossaire --------- */

GLOSSAIRE.push(
  {
    id: "num-echantillonnage", label: "échantillonnage", scope: ["son"], title: "L'échantillonnage", figure: "num-son",
    definition: [
      "<b>Échantillonner</b>, c'est mesurer la valeur du signal à intervalles réguliers et ne garder que ces mesures : le signal continu devient une suite de nombres.",
      "Scientifiquement, c'est la discrétisation du temps : entre deux mesures, on ne sait rien — mais si les mesures sont assez rapprochées (théorème de Shannon), le signal d'origine se reconstruit parfaitement. C'est ainsi qu'un convertisseur A/N transforme la tension du micro en données numériques."
    ]
  },
  {
    id: "num-frequence", label: "fréquence d'échantillonnage", scope: ["son"], title: "Fréquence d'échantillonnage (44,1 / 48 / 96 kHz)", figure: "num-son",
    definition: [
      "La <b>fréquence d'échantillonnage</b> est le nombre de mesures par seconde : 44 100 (CD), 48 000 (vidéo, Dante), 96 000 (haute résolution).",
      "Elle fixe la <b>bande passante</b> conservée : la moitié de sa valeur (24 kHz à 48 kHz). Plus elle est haute, plus le fichier est lourd et le réseau chargé : doubler la fréquence double le débit — c'est pour cela que Dante impose une fréquence unique et privilégie 48 kHz."
    ]
  },
  {
    id: "num-shannon", label: "Shannon", scope: ["son"], title: "Théorème de Shannon (Nyquist)", figure: "num-aliasing",
    definition: [
      "Le <b>théorème de Shannon</b> : pour reconstruire parfaitement un signal, il faut l'échantillonner à une fréquence strictement supérieure au <b>double</b> de la plus haute fréquence qu'il contient (fs > 2 × fmax).",
      "L'audition s'arrêtant vers 20 kHz, 44,1 ou 48 kHz suffisent donc à la couvrir entièrement. Ce n'est pas un choix marketing : c'est une limite mathématique — en dessous, l'information est perdue et irrécupérable."
    ]
  },
  {
    id: "num-aliasing", label: "repliement de spectre", scope: ["son"], title: "Repliement de spectre (aliasing)", figure: "num-aliasing",
    definition: [
      "Si une fréquence dépasse la moitié de la fréquence d'échantillonnage, elle se « replie » : elle réapparaît comme une <b>fréquence fantôme plus basse</b>, dans l'audible.",
      "Physiquement, les échantillons d'un signal trop rapide sont indiscernables de ceux d'un signal lent — le système ne peut pas savoir lequel était réel. Parade : un <b>filtre anti-repliement</b> (passe-bas très raide) coupe tout ce qui dépasse fs/2 <b>avant</b> la conversion. Après coup, il est trop tard : l'artefact est mélangé au signal."
    ]
  },
  {
    id: "num-quantification", label: "quantification", scope: ["son"], title: "La quantification", figure: "num-bits",
    definition: [
      "La <b>quantification</b> est la discrétisation de l'amplitude : chaque mesure est arrondie au niveau le plus proche parmi ceux que le codage peut représenter.",
      "16 bits offrent 65 536 niveaux, 24 bits en offrent 16,7 millions. L'écart entre la valeur réelle et la valeur arrondie est une petite erreur systématique : le <b>bruit de quantification</b>, qui plafonne la dynamique du système à environ 6 dB par bit."
    ]
  },
  {
    id: "num-bruit", label: "bruit de quantification", scope: ["son"], title: "Bruit de quantification et dither", figure: "num-bits",
    definition: [
      "Le <b>bruit de quantification</b> est l'erreur d'arrondi entre le signal réel et sa valeur codée : inévitable, il forme un plancher de bruit sous le signal.",
      "Le <b>dither</b> est un bruit très faible ajouté volontairement avant l'arrondi : il transforme l'erreur corrélée (distorsion audible sur les signaux faibles) en bruit blanc aléatoire, bien moins gênant — on échange un artefact contre un souffle imperceptible. En 24 bits, ce plancher est sous le bruit électronique du matériel : inaudible."
    ]
  },
  {
    id: "num-bits", label: "bits", scope: ["son", "lumiere"], title: "Le bit et la profondeur de codage", figure: "num-bits",
    definition: [
      "Un <b>bit</b> est une information à deux états (0 ou 1). Avec <b>n</b> bits, on code 2<sup>n</sup> valeurs : 8 bits = 256 niveaux, 16 bits = 65 536, 24 bits = 16,7 millions.",
      "Conséquences pratiques : chaque bit ajoute ≈ 6 dB de dynamique (en audio) ou divise par deux l'écart visible entre paliers (en lumière). Codage 8 bits d'un canal DMX : 256 intensités, dont les paliers deviennent perceptibles dans les bas niveaux — d'où les modes 16 bits des appareils modernes."
    ]
  },
  {
    id: "num-debit", label: "débit binaire", scope: ["son"], title: "Débit binaire et taille des fichiers", figure: "num-son",
    definition: [
      "Le <b>débit binaire</b> se calcule simplement : fréquence d'échantillonnage × profondeur de bits × nombre de canaux. Exemple : 48 000 × 24 × 1 ≈ 1,15 Mbit/s par canal.",
      "Une piste stéréo de 1 minute en 48 kHz/24 bits : 48 000 × 24 × 2 × 60 / 8 ≈ <b>17 Mo</b>. C'est ce calcul qui dimensionne les réseaux Dante (1,5 Mbit/s par canal, flux de 4 à 8 canaux) et les disques d'enregistrement multi-pistes : 64 canaux ≈ 74 Mbit/s ≈ 33 Go par heure."
    ]
  },
  {
    id: "num-pwm", label: "PWM", scope: ["lumiere"], title: "La modulation PWM", figure: "num-pwm",
    definition: [
      "La <b>PWM</b> (modulation de largeur d'impulsion) pilote une LED en l'allumant et l'éteignant très rapidement : l'intensité perçue dépend du <b>rapport cyclique</b> (proportion du temps allumé).",
      "L'œil intègre ces fluctuations (persistance) et perçoit une lumière continue : 25 % de temps allumé = un quart de la luminosité. Piège en spectacle : une fréquence PWM basse est « photographiée » par les caméras en bandes sombres (battement avec la cadence). Face aux caméras : régler l'appareil en mode haute fréquence ou courant continu."
    ]
  }
);

Object.assign(HOTSPOTS, {
  "num-son": [
    { label: "Échantillonnage", term: "num-echantillonnage" },
    { label: "Quantification", term: "num-quantification" },
    { label: "Bande passante", term: "num-frequence" },
    { label: "65 536 niveaux", term: "num-bits" },
    { label: "1,15 Mbit/s", term: "num-debit" }
  ],
  "num-aliasing": [
    { label: "Signal réel", term: "num-shannon" },
    { label: "fréquence « fantôme »", term: "num-aliasing" },
    { label: "Filtre anti-repliement", term: "num-aliasing" },
    { label: "Shannon", term: "num-shannon" }
  ],
  "num-bits": [
    { label: "8 bits = 256", term: "num-bits" },
    { label: "erreur d'arrondi", term: "num-bruit" },
    { label: "dither", term: "num-bruit" },
    { label: "+6 dB", term: "num-quantification" }
  ],
  "num-pwm": [
    { label: "Rapport cyclique", term: "num-pwm" },
    { label: "l'œil moyenne", term: "num-pwm" },
    { label: "bandes visibles", term: "num-pwm" }
  ]
});

Object.assign(DIAGRAMS, {

  "sec-cadre": {
    caption: "Sécurité du spectacle : des responsabilités définies par le droit du travail et la réglementation des ERP",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="200" y="30" width="240" height="58" rx="8" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="320" y="54" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">Organisateur / Employeur</text>
  <text x="320" y="74" text-anchor="middle" font-size="11" fill="#9aa2b5">obligation de sécurité</text>
  <path d="M 320 88 L 320 108 M 125 108 L 515 108 M 125 108 L 125 128 M 320 108 L 320 128 M 515 108 L 515 128" stroke="#2a3040" stroke-width="1.5" fill="none"/>
  <rect x="40" y="128" width="170" height="58" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="125" y="152" text-anchor="middle" font-size="12" fill="#e8eaf0">Coordinateur SPS</text>
  <text x="125" y="172" text-anchor="middle" font-size="11" fill="#9aa2b5">coordination des travaux</text>
  <rect x="235" y="128" width="170" height="58" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="320" y="152" text-anchor="middle" font-size="12" fill="#e8eaf0">Salarié / Intermittent</text>
  <text x="320" y="172" text-anchor="middle" font-size="11" fill="#9aa2b5">droit de retrait</text>
  <rect x="430" y="128" width="170" height="58" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="515" y="152" text-anchor="middle" font-size="12" fill="#e8eaf0">Commission de sécurité</text>
  <text x="515" y="172" text-anchor="middle" font-size="11" fill="#9aa2b5">visite avant ouverture</text>
  <rect x="130" y="225" width="170" height="58" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="215" y="249" text-anchor="middle" font-size="12" fill="#e8eaf0">Mairie / Préfecture</text>
  <text x="215" y="269" text-anchor="middle" font-size="11" fill="#9aa2b5">arrêtés, déclarations</text>
  <rect x="340" y="225" width="170" height="58" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="425" y="249" text-anchor="middle" font-size="12" fill="#e8eaf0">Inspection du travail</text>
  <text x="425" y="269" text-anchor="middle" font-size="11" fill="#9aa2b5">contrôles, sanctions</text>
  <text x="320" y="310" text-anchor="middle" font-size="11" fill="#9aa2b5">ERP : Établissement Recevant du Public — effectifs, issues, évacuation réglementées</text>
</svg>`
  },

  "sec-duerp": {
    caption: "La démarche de prévention : identifier, évaluer (gravité × probabilité), supprimer à la source, former",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="180" height="50" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="130" y="62" text-anchor="middle" font-size="12" fill="#e8eaf0">1. Identifier les risques</text>
  <text x="130" y="80" text-anchor="middle" font-size="10" fill="#9aa2b5">par poste de travail</text>
  <rect x="420" y="40" width="180" height="50" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="510" y="62" text-anchor="middle" font-size="12" fill="#e8eaf0">2. Évaluer</text>
  <text x="510" y="80" text-anchor="middle" font-size="10" fill="#9aa2b5">gravité × probabilité</text>
  <rect x="420" y="220" width="180" height="50" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="510" y="242" text-anchor="middle" font-size="12" fill="#e8eaf0">3. Supprimer / réduire</text>
  <text x="510" y="260" text-anchor="middle" font-size="10" fill="#9aa2b5">à la source (collectif)</text>
  <rect x="40" y="220" width="180" height="50" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="130" y="242" text-anchor="middle" font-size="12" fill="#e8eaf0">4. Former et informer</text>
  <text x="130" y="260" text-anchor="middle" font-size="10" fill="#9aa2b5">consignes, EPI en dernier</text>
  <rect x="230" y="120" width="180" height="70" rx="10" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="320" y="150" text-anchor="middle" font-size="14" font-weight="bold" fill="#ef4444">DUERP</text>
  <text x="320" y="172" text-anchor="middle" font-size="11" fill="#9aa2b5">document unique</text>
  <path d="M 220 65 L 420 65 M 510 90 L 510 220 M 420 245 L 220 245 M 130 220 L 130 90" stroke="#2a3040" stroke-width="1.5" fill="none"/>
  <text x="320" y="305" text-anchor="middle" font-size="11" fill="#9aa2b5">Mis à jour au moins une fois par an et à chaque modification notable de poste</text>
</svg>`
  },

  "sec-hauteur": {
    caption: "Travail en hauteur : harnais + longe reliés à un vrai point d'ancrage — garde-corps et zones balisées",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="70" x2="600" y2="70" stroke="#2a3040" stroke-width="3"/>
  <line x1="40" y1="86" x2="600" y2="86" stroke="#2a3040" stroke-width="3"/>
  <path d="M 60 86 L 90 70 L 120 86 L 150 70 L 180 86 L 210 70 L 240 86 L 270 70 L 300 86 L 330 70 L 360 86 L 390 70 L 420 86 L 450 70 L 480 86 L 510 70 L 540 86 L 570 70" stroke="#2a3040" stroke-width="1.5" fill="none"/>
  <text x="320" y="50" text-anchor="middle" font-size="12" fill="#9aa2b5">Ligne de vie / poutre</text>
  <circle cx="380" cy="78" r="6" fill="#22c55e"/>
  <text x="320" y="106" text-anchor="middle" font-size="11" fill="#22c55e">Point d'ancrage</text>
  <line x1="380" y1="78" x2="365" y2="150" stroke="#f59e0b" stroke-width="2.5"/>
  <text x="402" y="122" text-anchor="start" font-size="11" fill="#f59e0b">Longe</text>
  <circle cx="365" cy="162" r="9" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="365" y1="171" x2="365" y2="215" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="352" y1="185" x2="378" y2="185" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="365" y1="215" x2="355" y2="245" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="365" y1="215" x2="375" y2="245" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="352" y="175" width="26" height="30" rx="4" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="335" y="195" text-anchor="end" font-size="11" fill="#ef4444">Harnais</text>
  <rect x="60" y="150" width="140" height="8" fill="#1f2432" stroke="#2a3040" stroke-width="1.5"/>
  <line x1="60" y1="150" x2="60" y2="120" stroke="#2a3040" stroke-width="2"/>
  <line x1="195" y1="150" x2="195" y2="120" stroke="#2a3040" stroke-width="2"/>
  <line x1="60" y1="120" x2="195" y2="120" stroke="#2a3040" stroke-width="2"/>
  <text x="130" y="112" text-anchor="middle" font-size="11" fill="#9aa2b5">Garde-corps</text>
  <text x="320" y="285" text-anchor="middle" font-size="12" fill="#e8eaf0">EPI vérifiés avant chaque montée — jamais d'ancrage improvisé</text>
  <text x="320" y="305" text-anchor="middle" font-size="11" fill="#9aa2b5">Personne sous une charge suspendue — zone balisée, manœuvre à deux (opérateur + guetteur)</text>
</svg>`
  },

  "sec-public": {
    caption: "Salle événement : scène, fosse de sécurité, public sous jauge maximale, issues de secours dégagées",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="180" y="28" width="280" height="50" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="320" y="58" text-anchor="middle" font-size="13" fill="#e8eaf0">Scène</text>
  <rect x="180" y="88" width="280" height="28" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="320" y="107" text-anchor="middle" font-size="11" fill="#f59e0b">Fosse (safety pit) + barrièrage</text>
  <rect x="60" y="132" width="520" height="85" fill="#141824" stroke="#2a3040" stroke-width="1" stroke-dasharray="4 4"/>
  <g fill="#38bdf8" opacity="0.75">
    <circle cx="90" cy="150" r="3"/><circle cx="140" cy="150" r="3"/><circle cx="190" cy="150" r="3"/><circle cx="240" cy="150" r="3"/><circle cx="290" cy="150" r="3"/><circle cx="340" cy="150" r="3"/><circle cx="390" cy="150" r="3"/><circle cx="440" cy="150" r="3"/><circle cx="490" cy="150" r="3"/><circle cx="540" cy="150" r="3"/>
    <circle cx="115" cy="175" r="3"/><circle cx="165" cy="175" r="3"/><circle cx="215" cy="175" r="3"/><circle cx="265" cy="175" r="3"/><circle cx="315" cy="175" r="3"/><circle cx="365" cy="175" r="3"/><circle cx="415" cy="175" r="3"/><circle cx="465" cy="175" r="3"/><circle cx="515" cy="175" r="3"/>
    <circle cx="90" cy="200" r="3"/><circle cx="140" cy="200" r="3"/><circle cx="190" cy="200" r="3"/><circle cx="240" cy="200" r="3"/><circle cx="290" cy="200" r="3"/><circle cx="340" cy="200" r="3"/><circle cx="390" cy="200" r="3"/><circle cx="440" cy="200" r="3"/><circle cx="490" cy="200" r="3"/><circle cx="540" cy="200" r="3"/>
  </g>
  <text x="320" y="168" text-anchor="middle" font-size="12" fill="#e8eaf0">Public — jauge maximale admise</text>
  <path d="M 240 232 L 110 258 M 400 232 L 530 258" stroke="#22c55e" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
  <text x="320" y="245" text-anchor="middle" font-size="11" fill="#22c55e">Sens d'évacuation fléché</text>
  <rect x="40" y="266" width="110" height="24" rx="4" fill="#14532d" stroke="#22c55e" stroke-width="1.5"/>
  <text x="95" y="282" text-anchor="middle" font-size="11" fill="#22c55e">Sortie de secours</text>
  <rect x="490" y="266" width="110" height="24" rx="4" fill="#14532d" stroke="#22c55e" stroke-width="1.5"/>
  <text x="545" y="282" text-anchor="middle" font-size="11" fill="#22c55e">Sortie de secours</text>
  <text x="320" y="310" text-anchor="middle" font-size="11" fill="#9aa2b5">Issues dégagées en permanence, éclairage de secours testé, stewards face au public</text>
</svg>`
  },

  "sec-urgence": {
    caption: "Plan d'urgence : le réflexe Protéger → Alerter → Secourir, avec voie engin et point de rassemblement",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <text x="320" y="40" text-anchor="middle" font-size="13" fill="#e8eaf0">Le réflexe en cas d'accident</text>
  <rect x="30" y="70" width="130" height="60" rx="8" fill="#181c26" stroke="#ef4444" stroke-width="2"/>
  <text x="95" y="95" text-anchor="middle" font-size="12" font-weight="bold" fill="#ef4444">1. Protéger</text>
  <text x="95" y="115" text-anchor="middle" font-size="10" fill="#9aa2b5">couper, baliser</text>
  <rect x="185" y="70" width="130" height="60" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="2"/>
  <text x="250" y="95" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">2. Alerter</text>
  <text x="250" y="115" text-anchor="middle" font-size="10" fill="#9aa2b5">SST — 15 / 18 / 112</text>
  <rect x="340" y="70" width="130" height="60" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="2"/>
  <text x="405" y="95" text-anchor="middle" font-size="12" font-weight="bold" fill="#38bdf8">3. Secourir</text>
  <text x="405" y="115" text-anchor="middle" font-size="10" fill="#9aa2b5">selon sa formation</text>
  <rect x="495" y="70" width="130" height="60" rx="8" fill="#181c26" stroke="#22c55e" stroke-width="2"/>
  <text x="560" y="95" text-anchor="middle" font-size="12" font-weight="bold" fill="#22c55e">4. Évacuer</text>
  <text x="560" y="115" text-anchor="middle" font-size="10" fill="#9aa2b5">sur ordre uniquement</text>
  <path d="M 160 100 L 185 100 M 315 100 L 340 100 M 470 100 L 495 100" stroke="#2a3040" stroke-width="1.5" fill="none"/>
  <rect x="40" y="190" width="250" height="55" rx="8" fill="#14532d" stroke="#22c55e" stroke-width="1.5"/>
  <text x="165" y="213" text-anchor="middle" font-size="12" fill="#e8eaf0">Point de rassemblement</text>
  <text x="165" y="232" text-anchor="middle" font-size="10" fill="#9aa2b5">compter personnel et artistes</text>
  <rect x="350" y="190" width="250" height="55" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="475" y="213" text-anchor="middle" font-size="12" fill="#e8eaf0">Voie engin</text>
  <text x="475" y="232" text-anchor="middle" font-size="10" fill="#9aa2b5">accès pompiers toujours dégagé</text>
  <text x="320" y="285" text-anchor="middle" font-size="11" fill="#9aa2b5">Plan d'urgence écrit : qui décide, qui annonce, qui appelle — répété avant l'ouverture</text>
  <text x="320" y="305" text-anchor="middle" font-size="11" fill="#9aa2b5">SST visibles et joignables par radio — trousse de premiers soins et DAE identifiés par tous</text>
</svg>`
  },

  "sec-pyro": {
    caption: "Effets spéciaux : décors traités flamme (M1/M2), tir par un artificier habilité, zone surveillée",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="220" y="30" width="200" height="50" fill="#181c26" stroke="#2a3040" stroke-width="1.5"/>
  <text x="320" y="60" text-anchor="middle" font-size="13" fill="#e8eaf0">Scène</text>
  <circle cx="260" cy="82" r="5" fill="#f59e0b"/>
  <circle cx="380" cy="82" r="5" fill="#f59e0b"/>
  <text x="320" y="98" text-anchor="middle" font-size="11" fill="#f59e0b">Pyros</text>
  <path d="M 195 130 A 125 60 0 0 0 445 130" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6 4" fill="none"/>
  <text x="320" y="152" text-anchor="middle" font-size="11" fill="#ef4444">Distance de sécurité calculée</text>
  <rect x="40" y="175" width="170" height="55" rx="8" fill="#181c26" stroke="#ef4444" stroke-width="2"/>
  <text x="125" y="198" text-anchor="middle" font-size="12" fill="#e8eaf0">Artificier habilité</text>
  <text x="125" y="217" text-anchor="middle" font-size="10" fill="#9aa2b5">seul autorisé à tirer</text>
  <rect x="235" y="175" width="170" height="55" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="320" y="198" text-anchor="middle" font-size="12" fill="#e8eaf0">Cerbère</text>
  <text x="320" y="217" text-anchor="middle" font-size="10" fill="#9aa2b5">surveille et bloque la zone</text>
  <rect x="430" y="175" width="170" height="55" rx="8" fill="#181c26" stroke="#22c55e" stroke-width="1.5"/>
  <text x="515" y="198" text-anchor="middle" font-size="12" fill="#e8eaf0">Extincteurs prêts</text>
  <text x="515" y="217" text-anchor="middle" font-size="10" fill="#9aa2b5">et décors coupe-feu</text>
  <text x="320" y="280" text-anchor="middle" font-size="11" fill="#e8eaf0">Décors et tentures classés M1 / M2 (traitement flamme certifié)</text>
  <text x="320" y="300" text-anchor="middle" font-size="11" fill="#9aa2b5">Essais répétés sans public — détection incendie gérée par procédure écrite avec l'exploitant</text>
</svg>`
  },

  "sec-orga": {
    caption: "Une journée d'événement : feuille de route, briefing sécurité le matin, handrail le soir",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <text x="320" y="40" text-anchor="middle" font-size="12" fill="#e8eaf0">Feuille de route : horaires, contacts, adresses, repères de la journée</text>
  <line x1="40" y1="100" x2="600" y2="100" stroke="#2a3040" stroke-width="2"/>
  <g fill="#1f2432" stroke="#38bdf8" stroke-width="2">
    <circle cx="70" cy="100" r="8"/><circle cx="190" cy="100" r="8"/><circle cx="310" cy="100" r="8"/><circle cx="430" cy="100" r="8"/><circle cx="550" cy="100" r="8"/>
  </g>
  <text x="70" y="80" text-anchor="middle" font-size="10" fill="#9aa2b5">08 h</text>
  <text x="190" y="80" text-anchor="middle" font-size="10" fill="#9aa2b5">12 h</text>
  <text x="310" y="80" text-anchor="middle" font-size="10" fill="#9aa2b5">19 h</text>
  <text x="430" y="80" text-anchor="middle" font-size="10" fill="#9aa2b5">20 h – 02 h</text>
  <text x="550" y="80" text-anchor="middle" font-size="10" fill="#9aa2b5">03 h</text>
  <text x="70" y="132" text-anchor="middle" font-size="11" fill="#e8eaf0">MONTAGE</text>
  <text x="190" y="132" text-anchor="middle" font-size="11" fill="#e8eaf0">Répétitions</text>
  <text x="310" y="132" text-anchor="middle" font-size="11" fill="#e8eaf0">OUVERTURE</text>
  <text x="430" y="132" text-anchor="middle" font-size="11" fill="#e8eaf0">Spectacle</text>
  <text x="550" y="132" text-anchor="middle" font-size="11" fill="#e8eaf0">DÉMONTAGE</text>
  <rect x="40" y="185" width="270" height="55" rx="8" fill="#181c26" stroke="#ef4444" stroke-width="2"/>
  <text x="175" y="208" text-anchor="middle" font-size="12" fill="#e8eaf0">Briefing sécurité</text>
  <text x="175" y="227" text-anchor="middle" font-size="10" fill="#9aa2b5">chaque matin, avant le premier risque</text>
  <rect x="330" y="185" width="270" height="55" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="2"/>
  <text x="465" y="208" text-anchor="middle" font-size="12" fill="#e8eaf0">Handrail</text>
  <text x="465" y="227" text-anchor="middle" font-size="10" fill="#9aa2b5">point de fin de journée : fait, reste, incidents</text>
  <text x="320" y="285" text-anchor="middle" font-size="11" fill="#9aa2b5">Un référent sécurité nommé et joignable en permanence, avec un canal radio dédié</text>
  <text x="320" y="305" text-anchor="middle" font-size="11" fill="#9aa2b5">Planning réaliste : pauses réelles, rotations, repos entre deux journées</text>
</svg>`
  },

  "sec-sante": {
    caption: "Santé du technicien : fatigue, TMS, audition et conditions de vie se gèrent comme la technique",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="62" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="175" y="65" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">Fatigue</text>
  <text x="175" y="85" text-anchor="middle" font-size="10" fill="#9aa2b5">repos minimum 11 h entre deux journées</text>
  <rect x="330" y="40" width="270" height="62" rx="8" fill="#181c26" stroke="#ef4444" stroke-width="1.5"/>
  <text x="465" y="65" text-anchor="middle" font-size="12" font-weight="bold" fill="#ef4444">TMS</text>
  <text x="465" y="85" text-anchor="middle" font-size="10" fill="#9aa2b5">gestes et postures, aides mécaniques</text>
  <rect x="40" y="125" width="270" height="62" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="175" y="150" text-anchor="middle" font-size="12" font-weight="bold" fill="#38bdf8">Audition</text>
  <text x="175" y="170" text-anchor="middle" font-size="10" fill="#9aa2b5">protection devant la façade et les retours</text>
  <rect x="330" y="125" width="270" height="62" rx="8" fill="#181c26" stroke="#22c55e" stroke-width="1.5"/>
  <text x="465" y="150" text-anchor="middle" font-size="12" font-weight="bold" fill="#22c55e">Alcool / stupéfiants</text>
  <text x="465" y="170" text-anchor="middle" font-size="10" fill="#9aa2b5">interdits pendant le travail</text>
  <text x="320" y="235" text-anchor="middle" font-size="11" fill="#e8eaf0">Hydratation, repas chauds à horaires décalés, sanitaires et douches dès le montage</text>
  <text x="320" y="257" text-anchor="middle" font-size="11" fill="#9aa2b5">Harcèlement : un référent désigné, une procédure connue de tous</text>
  <text x="320" y="285" text-anchor="middle" font-size="11" fill="#9aa2b5">Le rythme festival (nuits enchaînées) se planifie : rotations sur les postes durs, jours off protégés</text>
</svg>`
  }

});

GLOSSAIRE.push(

  {
    id: "sec-erp", label: "ERP", scope: ["securite"], title: "ERP : Établissement Recevant du Public", figure: "sec-cadre",
    definition: [
      "Un <b>ERP</b> est tout bâtiment recevant du public : salle de concert, théâtre, chapiteau, festival en plein air (classé autrement). Chaque ERP a une <b>capacité maximale</b> calculée sur la surface et le nombre d'issues, affichée et opposable.",
      "La réglementation impose : issues en nombre suffisant et <b>dégagées</b>, <b>éclairage de secours</b>, consignes d'évacuation affichées, moyens de secours (extincteurs, désenfumage), accessibilité. La <b>commission de sécurité</b> visite l'établissement avant ouverture et peut refuser l'accès du public.",
      "Côté technique, ça change la vie de tous les jours : on ne bouche jamais une issue, même « 2 minutes », on ne surcharge pas une prise parce que c'est pratique, et chaque modification de structure ou de décors repasse par la sécurité."
    ]
  },
  {
    id: "sec-sps", label: "coordinateur SPS", scope: ["securite"], title: "Le coordinateur SPS", figure: "sec-cadre",
    definition: [
      "<b>SPS</b> = coordination Sécurité et Protection de la Santé. Quand plusieurs entreprises interviennent sur un même chantier (montage d'un festival : structure, électricité, son, lumière), un <b>coordinateur SPS</b> harmonise les plannings et les zones pour éviter que les risques se multiplient entre équipes.",
      "Exemple typique : l'équipe structure démonte une toiture pendant que l'équipe lumière câble en dessous. Pris séparément, chaque travail est sécurisé ; ensemble, ils créent un risque de chute d'objets. Le coordinateur fait décaler, baliser ou séquencer.",
      "Sur un événement, ce rôle est souvent tenu par le régisseur général ou le régisseur sécurité : c'est lui qui arbitre les conflits de planning « sécurogènes »."
    ]
  },
  {
    id: "sec-retrait", label: "droit de retrait", scope: ["securite"], title: "Le droit de retrait", figure: "sec-cadre",
    definition: [
      "Le <b>droit de retrait</b> (Code du travail) permet à tout salarié, y compris intermittent, de <b>cesser le travail</b> et de quitter son poste s'il a un <b>motif raisonnable</b> de penser qu'il existe un <b>danger grave et imminent</b> pour sa vie ou sa santé.",
      "Conditions : le danger doit être réel (pas une simple gêne), et le retrait doit être <b>signalé</b> à l'employeur ou au chef d'équipe. Aucune sanction ni retenue de salaire ne peut en découler si le motif est légitime.",
      "Exemples scène : structure dont on constate qu'un collier n'est pas serré au-dessus d'un public en cours d'installation, armoire électrique dont le différentiel déclenche en boucle, tempête annoncée sur un chapiteau. Le retrait n'est pas un caprice : c'est un droit qui a déjà sauvé des vies."
    ]
  },
  {
    id: "sec-duerp", label: "DUERP", scope: ["securite"], title: "Le DUERP (document unique)", figure: "sec-duerp",
    definition: [
      "Le <b>DUERP</b> (Document Unique d'Évaluation des Risques Professionnels) est <b>obligatoire pour tout employeur</b>, même un seul salarié. Il recense, poste par poste, les risques professionnels et les mesures de prévention engagées.",
      "Sa valeur n'est pas administrative mais vivante : il sert de feuille de route de prévention. Il se met à jour <b>au moins une fois par an</b>, et à chaque modification notable (nouvelle scène, nouveau matériel, nouvel accident).",
      "Pour un événement ponctuel, l'évaluation des risques se décline en <b>plan de prévention</b> avec les entreprises extérieures : qui fait quoi, quels risques croisés, quelles interdictions. Sans lui, en cas d'accident, la responsabilité de l'organisateur est directement engagée."
    ]
  },
  {
    id: "sec-epi", label: "EPI", scope: ["securite"], title: "Les EPI (équipements de protection individuelle)", figure: "sec-hauteur",
    definition: [
      "Un <b>EPI</b> protège une personne (harnais, casque, gants isolants, lunettes, protection auditive) par opposition aux protections <b>collectives</b> (garde-corps, filets, capots, écrans) qui protègent tout le monde sans action individuelle.",
      "La <b>hiérarchie de prévention</b> impose l'ordre : supprimer le risque, réduire à la source (collectif), organiser le travail, et <b>seulement en dernier recours</b> l'EPI. Pourquoi ? Un collectif protège même celui qui est fatigué ou distrait ; un EPI dépend de la personne, à chaque instant.",
      "Les EPI de hauteur (harnais, longes, connecteurs) sont des équipements contrôlés : <b>vérification périodique obligatoire</b>, date marquée, entretien, retrait du service après une chute. Un harnais qui a arrêté une chute ne se réutilise jamais."
    ]
  },
  {
    id: "sec-jauge", label: "jauge", scope: ["securite"], title: "La jauge et le placement du public", figure: "sec-public",
    definition: [
      "La <b>jauge</b> est le nombre maximal de personnes admises simultanément : elle découle de l'arrêté ERP (surface, nombre et largeur d'issues) et se respecte à l'entrée, par comptage en temps réel.",
      "Tout le dispositif de sécurité se dimensionne sur la jauge : nombre de stewards, largeur des évacuations, moyens de secours. Surdimensionner la jauge « parce que ça vend bien » met en danger tout le monde et engage pénalement l'organisateur.",
      "Devant la scène, la <b>fosse</b> (safety pit) surélevée et le <b>barrièrage</b> à T-bar créent un espace de travail pour les stewards : extraire un spectateur en difficulté, raffermir la première ligne, évacuer sans traverser la foule compacte."
    ]
  },
  {
    id: "sec-plan-urgence", label: "plan d'urgence", scope: ["securite"], title: "Le plan d'urgence du spectacle", figure: "sec-urgence",
    definition: [
      "Le <b>plan d'urgence</b> est un document court qui répond à une seule question : quand ça tourne mal, <b>qui fait quoi</b> ? Qui décide d'interrompre, qui annonce au public, qui appelle les secours, qui les accueille à la voie engin, qui s'occupe des artistes, qui gère le comptage au point de rassemblement.",
      "Il s'écrit <b>avant</b> l'événement, se communique en <b>briefing</b> et se répète (même verbalement). En situation réelle, personne ne lit un plan : il faut des réflexes déjà travaillés.",
      "Il contient les éléments d'alerte : adresse exacte du site, point d'entrée des secours (voie engin), téléphone du responsable sur place, procédure de <b>show stop</b> (qui a le pouvoir d'arrêter le show : c'est une décision préparée, jamais improvisée)."
    ]
  },
  {
    id: "sec-sst", label: "SST", scope: ["securite"], title: "Le SST (sauveteur secouriste du travail)", figure: "sec-urgence",
    definition: [
      "Le <b>SST</b> est un salarié formé (2 jours initiaux, recyclage 6 h) aux premiers secours en entreprise : protéger, examiner, alerter, secourir. Dans le spectacle, il y a des SST sur chaque événement — c'est souvent l'un des techniciens.",
      "Le réflexe SST suit l'ordre <b>Protéger → Alerter → Secourir</b> : on ne touche pas à une victime avant d'avoir supprimé le danger (tension, circulation, chute d'objets), et on n'improvise pas l'alerte : adresse précise, nature, nombre de victimes.",
      "Savoir où sont la <b>trousse de premiers soins</b> et le <b>DAE</b> (défibrillateur automatisé externe) fait partie du briefing : dans une crise, on ne cherche pas, on sait."
    ]
  },
  {
    id: "sec-flamme", label: "flamme", scope: ["securite"], title: "Flamme, pyrotechnie et artificiers", figure: "sec-pyro",
    definition: [
      "Tout ce qui peut brûler dans un spectacle est classé selon sa <b>réaction au feu</b> : décors, tentures, toiles doivent être <b>M1/M2</b> (respectivement incombustible / difficilement inflammable), avec certificat ou attestation de <b>traitement flamme</b>. C'est la première chose que regarde la commission de sécurité.",
      "La <b>pyrotechnie</b> (gerbes, mines, poudres) est réservée à un <b>artificier habilité</b> : certification, déclaration préfectorale, plan de tir, distances de sécurité calculées, stockage réglementé. Aucune improvisation : chaque effet est tiré selon un protocole répété sans public.",
      "Pendant les tirs : un <b>cerbère</b> par zone (personne n'y entre), extincteurs adaptés, et une procédure de coupure générale répétée avec la régie. Même logique pour les machines à flamme et les fluides de fumée : fiches techniques, ventilation, information du personnel."
    ]
  },
  {
    id: "sec-fdr", label: "feuille de route", scope: ["securite"], title: "La feuille de route (road map)", figure: "sec-orga",
    definition: [
      "La <b>feuille de route</b> est le document de référence d'une journée ou d'un événement : horaires (montage, répétitions, ouverture, spectacle, démontage), adresses, contacts (technique, sécurité, artistes, secours), repères d'accès, plans.",
      "Son intérêt sécurité : chacun sait <b>qui appeler</b> pour chaque problème, où est le point de premiers soins, quel canal radio utiliser. Les informations qui circulent uniquement à l'oral se perdent au changement d'équipe.",
      "Elle s'accompagne de deux rituels : le <b>briefing sécurité</b> du matin (risques du jour, zone de soins, point de rassemblement) et le <b>handrail</b> du soir (ce qui a été fait, ce qui reste, les incidents). C'est la mémoire opérationnelle du événement."
    ]
  },
  {
    id: "sec-fatigue", label: "fatigue", scope: ["securite"], title: "Fatigue et rythmes de travail", figure: "sec-sante",
    definition: [
      "La <b>fatigue</b> est le premier facteur d'accident du technicien de scène : vigilance réduite, jugement altéré, gestes moins précis — exactement les effets de l'alcool, mais socialement acceptés.",
      "Le cadre : <b>11 h de repos minimum</b> entre deux prises de poste, durées maximales de travail, pauses. En festival, les nuits enchaînées se planifient : rotations sur les postes durs, jours off protégés, aménagement des retours de soirée.",
      "L'accumulation (une semaine de montage 14 h/nuit) se gère comme un risque à part entière : c'est au planning d'intégrer le repos, pas au individu de « tenir ». Un montage qui finit à 4 h prépare un accident à 9 h."
    ]
  },
  {
    id: "sec-tms", label: "TMS", scope: ["securite"], title: "Les TMS chez les techniciens de scène", figure: "sec-sante",
    definition: [
      "Les <b>TMS</b> (troubles musculo-squelettiques) atteignent dos, épaules, poignets : ce sont les lésions des gestes répétés, des postures forcées et des port de charges — le quotidien du port de fly-cases, de la perche et du roulage de câbles.",
      "Les réponses efficaces : <b>gestes et postures</b> (dos droit, charge près du corps, ne pas pivoter le buste en portant), <b>aides mécaniques</b> (rampes, chariots, vérins) au-delà d'environ 25 kg, <b>rotation des tâches</b> et réglage des postes de régie (hauteur d'écran, chaise, distance).",
      "Un TMS s'installe en mois sans alerte initiale : la prévention se joue dans les détails quotidiens, pas dans les grands principes."
    ]
  },
  {
    id: "sec-audition", label: "audition", scope: ["securite"], title: "L'audition du technicien : une ressource non renouvelable", figure: "sec-sante",
    definition: [
      "La perte auditive due au bruit est <b>irréversible</b> : les cellules cochléaires détruites ne repoussent pas. Un concert dépasse régulièrement 100 dB SPL au fauteuil — à ce niveau, les seuils de danger sont atteints en minutes.",
      "Réflexes : <b>protections auditives</b> (bouchons filtrants, qui atténuent sans étouffer) devant la façade, en retours, et pendant les balances longues ; s'éloigner des sources pendant les essais ; respecter les pauses auditives.",
      "La réglementation impose à l'exploitant des limites de niveau sonore et des obligations de prévention (limiteurs, information du public). Le technicien, lui, cumule les heures d'exposition : sa protection est un geste professionnel, pas une faiblesse."
    ]
  }

);

Object.assign(HOTSPOTS, {

  "sec-cadre": [
    { label: "Organisateur / Employeur", term: "sec-erp" },
    { label: "obligation de sécurité", term: "sec-erp" },
    { label: "Coordinateur SPS", term: "sec-sps" },
    { label: "droit de retrait", term: "sec-retrait" },
    { label: "Commission de sécurité", term: "sec-erp" },
    { label: "visite avant ouverture", term: "sec-erp" },
    { label: "Mairie / Préfecture", term: "sec-erp" },
    { label: "Inspection du travail", term: "sec-erp" }
  ],
  "sec-duerp": [
    { label: "DUERP", term: "sec-duerp" },
    { label: "document unique", term: "sec-duerp" },
    { label: "Identifier les risques", term: "sec-duerp" },
    { label: "gravité × probabilité", term: "sec-duerp" },
    { label: "à la source (collectif)", term: "sec-duerp" },
    { label: "EPI en dernier", term: "sec-epi" }
  ],
  "sec-hauteur": [
    { label: "Ligne de vie", term: "sec-epi" },
    { label: "Point d'ancrage", term: "sec-epi" },
    { label: "Longe", term: "sec-epi" },
    { label: "Harnais", term: "sec-epi" },
    { label: "Garde-corps", term: "sec-epi" },
    { label: "EPI vérifiés", term: "sec-epi" }
  ],
  "sec-public": [
    { label: "Fosse (safety pit) + barrièrage", term: "sec-jauge" },
    { label: "jauge maximale admise", term: "sec-jauge" },
    { label: "Sens d'évacuation fléché", term: "sec-plan-urgence" },
    { label: "Sortie de secours", term: "sec-erp" }
  ],
  "sec-urgence": [
    { label: "1. Protéger", term: "sec-sst" },
    { label: "2. Alerter", term: "sec-sst" },
    { label: "3. Secourir", term: "sec-sst" },
    { label: "SST — 15 / 18 / 112", term: "sec-sst" },
    { label: "Point de rassemblement", term: "sec-plan-urgence" },
    { label: "Voie engin", term: "sec-plan-urgence" },
    { label: "Plan d'urgence écrit", term: "sec-plan-urgence" }
  ],
  "sec-pyro": [
    { label: "Distance de sécurité calculée", term: "sec-flamme" },
    { label: "Artificier habilité", term: "sec-flamme" },
    { label: "Cerbère", term: "sec-flamme" },
    { label: "Extincteurs prêts", term: "sec-flamme" },
    { label: "M1 / M2", term: "sec-flamme" }
  ],
  "sec-orga": [
    { label: "Feuille de route", term: "sec-fdr" },
    { label: "Briefing sécurité", term: "sec-fdr" },
    { label: "Handrail", term: "sec-fdr" },
    { label: "référent sécurité", term: "sec-fdr" }
  ],
  "sec-sante": [
    { label: "Fatigue", term: "sec-fatigue" },
    { label: "repos minimum 11 h", term: "sec-fatigue" },
    { label: "TMS", term: "sec-tms" },
    { label: "gestes et postures", term: "sec-tms" },
    { label: "Audition", term: "sec-audition" }
  ]

});

/* ---------------- Sous-fiche : le mode d'un projecteur ---------------- */

Object.assign(DIAGRAMS, {

  "g-mode": {
    caption: "Le mode d'un projecteur définit ses fonctions et le nombre de canaux DMX qu'il consomme",
    svg: `<svg viewBox="0 0 640 430" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="20" y="35" width="140" height="52" rx="8" fill="#1f2432" stroke="#2a3040" stroke-width="2"/>
  <text x="90" y="57" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">CONSOLE DMX</text>
  <text x="90" y="75" text-anchor="middle" font-size="10" fill="#9aa2b5">envoie les canaux</text>
  <line x1="160" y1="61" x2="222" y2="61" stroke="#f59e0b" stroke-width="2"/>
  <polygon points="222,56 232,61 222,66" fill="#f59e0b"/>
  <text x="196" y="50" text-anchor="middle" font-size="10" fill="#9aa2b5">câble DMX</text>
  <rect x="232" y="35" width="180" height="52" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="2"/>
  <text x="322" y="57" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">PAR LED RGBW</text>
  <text x="322" y="75" text-anchor="middle" font-size="10" fill="#9aa2b5">adresse de départ : 001</text>
  <text x="480" y="60" font-size="11" fill="#9aa2b5">Le même appareil</text>
  <text x="480" y="77" font-size="11" fill="#9aa2b5">accepte plusieurs modes</text>

  <rect x="40" y="110" width="260" height="255" rx="10" fill="#181c26" stroke="#f59e0b" stroke-width="2"/>
  <text x="170" y="137" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">MODE 4 CANAUX</text>
  <line x1="60" y1="148" x2="280" y2="148" stroke="#2a3040"/>
  <g font-size="11">
    <rect x="70" y="156" width="26" height="18" rx="4" fill="#1f2432" stroke="#f59e0b"/>
    <text x="83" y="169" text-anchor="middle" fill="#f59e0b" font-weight="bold">1</text>
    <text x="108" y="169" fill="#e8eaf0">Rouge (R)</text>
    <rect x="70" y="178" width="26" height="18" rx="4" fill="#1f2432" stroke="#f59e0b"/>
    <text x="83" y="191" text-anchor="middle" fill="#f59e0b" font-weight="bold">2</text>
    <text x="108" y="191" fill="#e8eaf0">Vert (G)</text>
    <rect x="70" y="200" width="26" height="18" rx="4" fill="#1f2432" stroke="#f59e0b"/>
    <text x="83" y="213" text-anchor="middle" fill="#f59e0b" font-weight="bold">3</text>
    <text x="108" y="213" fill="#e8eaf0">Bleu (B)</text>
    <rect x="70" y="222" width="26" height="18" rx="4" fill="#1f2432" stroke="#f59e0b"/>
    <text x="83" y="235" text-anchor="middle" fill="#f59e0b" font-weight="bold">4</text>
    <text x="108" y="235" fill="#e8eaf0">Blanc (W)</text>
  </g>
  <text x="170" y="282" text-anchor="middle" font-size="11" fill="#9aa2b5">4 fonctions simples</text>
  <text x="170" y="300" text-anchor="middle" font-size="11" fill="#9aa2b5">idéal quand les canaux</text>
  <text x="170" y="318" text-anchor="middle" font-size="11" fill="#9aa2b5">sont rares sur la ligne DMX</text>
  <text x="170" y="350" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">Emprise : canaux 1 à 4</text>

  <rect x="340" y="110" width="260" height="255" rx="10" fill="#181c26" stroke="#38bdf8" stroke-width="2"/>
  <text x="470" y="137" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">MODE 8 CANAUX</text>
  <line x1="360" y1="148" x2="580" y2="148" stroke="#2a3040"/>
  <g font-size="11">
    <rect x="370" y="156" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="169" text-anchor="middle" fill="#38bdf8" font-weight="bold">1</text>
    <text x="408" y="169" fill="#e8eaf0">Intensité (dim)</text>
    <rect x="370" y="178" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="191" text-anchor="middle" fill="#38bdf8" font-weight="bold">2</text>
    <text x="408" y="191" fill="#e8eaf0">Rouge (R)</text>
    <rect x="370" y="200" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="213" text-anchor="middle" fill="#38bdf8" font-weight="bold">3</text>
    <text x="408" y="213" fill="#e8eaf0">Vert (G)</text>
    <rect x="370" y="222" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="235" text-anchor="middle" fill="#38bdf8" font-weight="bold">4</text>
    <text x="408" y="235" fill="#e8eaf0">Bleu (B)</text>
    <rect x="370" y="244" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="257" text-anchor="middle" fill="#38bdf8" font-weight="bold">5</text>
    <text x="408" y="257" fill="#e8eaf0">Blanc (W)</text>
    <rect x="370" y="266" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="279" text-anchor="middle" fill="#38bdf8" font-weight="bold">6</text>
    <text x="408" y="279" fill="#e8eaf0">Strobe</text>
    <rect x="370" y="288" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="301" text-anchor="middle" fill="#38bdf8" font-weight="bold">7</text>
    <text x="408" y="301" fill="#e8eaf0">Macro</text>
    <rect x="370" y="310" width="26" height="18" rx="4" fill="#1f2432" stroke="#38bdf8"/>
    <text x="383" y="323" text-anchor="middle" fill="#38bdf8" font-weight="bold">8</text>
    <text x="408" y="323" fill="#e8eaf0">Courbe de dim</text>
  </g>
  <text x="470" y="350" text-anchor="middle" font-size="12" font-weight="bold" fill="#38bdf8">Emprise : canaux 1 à 8</text>

  <text x="320" y="400" text-anchor="middle" font-size="12" font-weight="bold" fill="#fca5a5">⚠ Changer de mode change le nombre de canaux consommés</text>
  <text x="320" y="419" text-anchor="middle" font-size="11" fill="#9aa2b5">Après un changement de mode : mettre à jour l'adresse ET le patch de la console</text>
</svg>`
  }

});

GLOSSAIRE.push(

  {
    id: "g-mode", label: "mode", aliases: ["modes"], scope: ["lumiere"], title: "Le mode d'un projecteur (mode DMX)", figure: "g-mode",
    definition: [
      "Le <b>mode</b> d'un projecteur (parfois appelé « personnalité » ou « mode DMX ») définit <b>quelles fonctions l'appareil expose et combien de canaux DMX il consomme</b>. Un même PAR LED RGBW propose par exemple un mode 4 canaux (R, G, B, W) et un mode 8 canaux (intensité, R, G, B, W, strobe, macro, courbe de dim).",
      "Plus le mode est riche, plus l'appareil offre de fonctions… mais plus il occupe de canaux et d'adresses : sur une ligne DMX de 512 canaux, bien choisir ses modes permet de faire tenir tous les projecteurs. Les modes <b>16 bits</b> doublent les canaux des fonctions principales (65 536 niveaux au lieu de 256) pour des fondus parfaitement lisses.",
      "Certains modes réglent aussi des paramètres techniques : <b>fréquence PWM</b> (mode haute fréquence pour éviter le muaré en captation vidéo), ventilation, réponses de courbe… Chaque fabricant documente ses modes dans la notice du projecteur.",
      "<b>Règle d'or</b> : le mode sélectionné sur l'appareil doit être <b>identique à celui du patch de la console</b>. Un appareil en mode 8 canaux piloté par un patch 4 canaux répond de travers (le strobe bouge quand on pilote la couleur…). Adresse mal réglée ou mauvais mode = 90 % des « projecteurs HS » en conduite : vérifier les deux au menu de l'appareil avant la conduite."
    ]
  }

);

/* ---------------- Sous-fiche : fonctionnement du DMX ---------------- */

Object.assign(DIAGRAMS, {

  "g-dmx-trame": {
    caption: "La console renvoie en continu une trame de 512 canaux : chaque appareil ne lit que ses canaux, à partir de son adresse de départ",
    svg: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="210" y="18" width="220" height="46" rx="8" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
  <text x="320" y="37" text-anchor="middle" font-size="13" font-weight="bold" fill="#8b5cf6">CONSOLE</text>
  <text x="320" y="55" text-anchor="middle" font-size="10" fill="#9aa2b5">renvoie la trame 44 fois par seconde</text>
  <line x1="320" y1="64" x2="320" y2="84" stroke="#8b5cf6" stroke-width="2"/>
  <polygon points="315,84 325,84 320,92" fill="#8b5cf6"/>
  <text x="334" y="78" font-size="10" fill="#9aa2b5">1 trame = 512 valeurs</text>

  <text x="40" y="88" font-size="11" font-weight="bold" fill="#e8eaf0">L'univers DMX : 512 canaux numérotés</text>
  <g font-size="10.5" text-anchor="middle">
    <rect x="40" y="92" width="130" height="40" fill="#8b5cf6"/>
    <text x="105" y="117" fill="#ffffff">canaux 1 à 6</text>
    <rect x="170" y="92" width="130" height="40" fill="#6d28d9"/>
    <text x="235" y="117" fill="#ffffff">canaux 7 à 12</text>
    <rect x="300" y="92" width="100" height="40" fill="#38bdf8"/>
    <text x="350" y="117" fill="#0f1117">13 à 15</text>
    <rect x="400" y="92" width="70" height="40" fill="#a3e635"/>
    <text x="435" y="117" fill="#0f1117">16 à 17</text>
    <rect x="470" y="92" width="130" height="40" fill="#2a3040"/>
    <text x="535" y="117" fill="#9aa2b5">libres → 512</text>
  </g>

  <g stroke="#4b5563" stroke-width="1.5">
    <line x1="105" y1="132" x2="105" y2="160"/>
    <line x1="235" y1="132" x2="235" y2="160"/>
    <line x1="350" y1="132" x2="350" y2="160"/>
    <line x1="435" y1="132" x2="435" y2="160"/>
  </g>

  <g text-anchor="middle">
    <rect x="42" y="160" width="126" height="48" rx="8" fill="#181c26" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="105" y="180" font-size="11" font-weight="bold" fill="#8b5cf6">PAR LED 1</text>
    <text x="105" y="196" font-size="9.5" fill="#9aa2b5">adresse A001 · 6 can.</text>
    <rect x="172" y="160" width="126" height="48" rx="8" fill="#181c26" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="235" y="180" font-size="11" font-weight="bold" fill="#8b5cf6">PAR LED 2</text>
    <text x="235" y="196" font-size="9.5" fill="#9aa2b5">adresse A007 · 6 can.</text>
    <rect x="302" y="160" width="96" height="48" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="350" y="180" font-size="11" font-weight="bold" fill="#38bdf8">Découpe</text>
    <text x="350" y="196" font-size="9.5" fill="#9aa2b5">A013 · 3 can.</text>
    <rect x="402" y="160" width="66" height="48" rx="8" fill="#181c26" stroke="#a3e635" stroke-width="1.5"/>
    <text x="435" y="180" font-size="10" font-weight="bold" fill="#a3e635">Dimmer</text>
    <text x="435" y="196" font-size="9.5" fill="#9aa2b5">A016 · 2 can.</text>
  </g>

  <line x1="105" y1="208" x2="105" y2="240" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4,3"/>

  <rect x="40" y="240" width="560" height="110" rx="10" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
  <text x="320" y="262" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Zoom : le canal 3 — le rouge du PAR LED 1</text>
  <rect x="80" y="286" width="241" height="22" fill="#ef4444"/>
  <rect x="321" y="286" width="239" height="22" fill="#2a3040"/>
  <line x1="321" y1="280" x2="321" y2="314" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="321" y="278" text-anchor="middle" font-size="10" font-weight="bold" fill="#ef4444">valeur 128 ≈ 50 %</text>
  <g font-size="10" fill="#9aa2b5" text-anchor="middle">
    <text x="80" y="324">0</text>
    <text x="560" y="324">255</text>
    <text x="320" y="342">chaque canal transporte 1 nombre de 0 à 255 (1 octet)</text>
  </g>

  <text x="320" y="380" text-anchor="middle" font-size="11" fill="#9aa2b5">Chaque projecteur ne lit que ses canaux, à partir de son adresse de départ — et ignore tout le reste.</text>
</svg>`
  }

});

/* ---------------- Sous-fiches : Art-Net et sACN ---------------- */

Object.assign(DIAGRAMS, {

  "g-artnet": {
    caption: "Art-Net : la console diffuse les univers DMX sur Ethernet ; chaque node les reconvertit en lignes DMX physiques",
    svg: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="240" y="18" width="160" height="46" rx="8" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
  <text x="320" y="37" text-anchor="middle" font-size="13" font-weight="bold" fill="#8b5cf6">CONSOLE</text>
  <text x="320" y="55" text-anchor="middle" font-size="10" fill="#9aa2b5">serveur Art-Net</text>
  <line x1="320" y1="64" x2="320" y2="96" stroke="#8b5cf6" stroke-width="2"/>
  <polygon points="315,96 325,96 320,104" fill="#8b5cf6"/>
  <rect x="250" y="104" width="140" height="36" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
  <text x="320" y="127" text-anchor="middle" font-size="11" font-weight="bold" fill="#e8eaf0">SWITCH RJ45</text>
  <g stroke="#4b5563" stroke-width="1.5">
    <line x1="320" y1="140" x2="120" y2="172"/>
    <line x1="320" y1="140" x2="320" y2="172"/>
    <line x1="320" y1="140" x2="520" y2="172"/>
  </g>
  <g text-anchor="middle">
    <rect x="40" y="175" width="180" height="52" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="130" y="196" font-size="11" font-weight="bold" fill="#38bdf8">NODE ART-NET</text>
    <text x="130" y="214" font-size="10" fill="#9aa2b5">univers 0-0 → lignes DMX</text>
    <rect x="230" y="175" width="180" height="52" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="320" y="196" font-size="11" font-weight="bold" fill="#38bdf8">NODE ART-NET</text>
    <text x="320" y="214" font-size="10" fill="#9aa2b5">univers 0-1 → lignes DMX</text>
    <rect x="420" y="175" width="180" height="52" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="510" y="196" font-size="11" font-weight="bold" fill="#38bdf8">NODE ART-NET</text>
    <text x="510" y="214" font-size="10" fill="#9aa2b5">univers 0-2 → lignes DMX</text>
  </g>
  <rect x="40" y="260" width="560" height="95" rx="10" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
  <g text-anchor="middle">
    <text x="320" y="287" font-size="12" font-weight="bold" fill="#e8eaf0">1 paquet UDP = 1 univers DMX complet (512 canaux)</text>
    <text x="320" y="310" font-size="11" fill="#9aa2b5">Des milliers de canaux passent sur un seul câble réseau</text>
    <text x="320" y="332" font-size="11" fill="#9aa2b5">Univers numérotés 0-0, 0-1, 0-2… — numérotation cohérente entre console et nodes</text>
  </g>
</svg>`
  },

  "g-sacn": {
    caption: "sACN (E1.31) : les univers DMX voyagent en multicast sur le réseau, avec gestion de priorité entre consoles",
    svg: `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="50" y="18" width="170" height="50" rx="8" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
  <text x="135" y="38" text-anchor="middle" font-size="12" font-weight="bold" fill="#8b5cf6">CONSOLE 1</text>
  <text x="135" y="56" text-anchor="middle" font-size="9.5" fill="#9aa2b5">priorité 100 (principale)</text>
  <rect x="420" y="18" width="170" height="50" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="505" y="38" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">CONSOLE 2</text>
  <text x="505" y="56" text-anchor="middle" font-size="9.5" fill="#9aa2b5">priorité 50 (secours)</text>
  <line x1="135" y1="68" x2="295" y2="100" stroke="#8b5cf6" stroke-width="1.5"/>
  <line x1="505" y1="68" x2="345" y2="100" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="250" y="100" width="140" height="36" rx="8" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
  <text x="320" y="123" text-anchor="middle" font-size="11" font-weight="bold" fill="#e8eaf0">SWITCH RJ45</text>
  <g stroke="#4b5563" stroke-width="1.5">
    <line x1="320" y1="136" x2="135" y2="172"/>
    <line x1="320" y1="136" x2="505" y2="172"/>
  </g>
  <g text-anchor="middle">
    <rect x="50" y="175" width="170" height="52" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="135" y="196" font-size="11" font-weight="bold" fill="#38bdf8">NODE sACN</text>
    <text x="135" y="214" font-size="10" fill="#9aa2b5">abonné à l'univers 1</text>
    <rect x="420" y="175" width="170" height="52" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="505" y="196" font-size="11" font-weight="bold" fill="#38bdf8">NODE sACN</text>
    <text x="505" y="214" font-size="10" fill="#9aa2b5">abonné à l'univers 1</text>
  </g>
  <text x="320" y="252" text-anchor="middle" font-size="11" font-weight="bold" fill="#38bdf8">MULTICAST : un seul flux par univers, tous les récepteurs abonnés le reçoivent</text>
  <rect x="40" y="270" width="560" height="95" rx="10" fill="#181c26" stroke="#2a3040" stroke-width="2"/>
  <g text-anchor="middle">
    <text x="320" y="297" font-size="12" font-weight="bold" fill="#e8eaf0">Priorité : 2 consoles émettent le même univers → la plus prioritaire gagne</text>
    <text x="320" y="320" font-size="11" fill="#9aa2b5">Si la console principale tombe, le secours prend le relais automatiquement</text>
    <text x="320" y="342" font-size="11" fill="#9aa2b5">Norme ANSI E1.31 — apparaît souvent sous ce nom dans les menus des consoles</text>
  </g>
</svg>`
  }

});

GLOSSAIRE.push(

  {
    id: "g-artnet", label: "Art-Net", scope: ["lumiere"], title: "Art-Net : DMX sur réseau Ethernet", figure: "g-artnet",
    definition: [
      "<b>Art-Net</b> est le protocole historique (Artistic Licence) qui transporte les <b>univers DMX sur un réseau Ethernet</b> : chaque paquet UDP embarque un univers complet de 512 canaux, là où il faudrait une ligne XLR par univers.",
      "La console se branche sur un <b>switch</b> ; des <b>nodes</b> Art-Net reconvertissent le réseau en lignes DMX physiques vers les projecteurs. Les univers se numérotent (0-0, 0-1, 0-2…) : on dépasse largement la limite des 512 canaux — des dizaines de milliers de canaux sur un seul câble RJ45.",
      "Sur le terrain : réseau dédié à la lumière (jamais partagé avec la vidéo), nodes placés près du plateau pour raccourcir les lignes DMX, et <b>numéro d'univers cohérent</b> entre console et chaque node. Art-Net fonctionne en <b>broadcast/unicast</b> : toutes les trames circulent sur le réseau — à découper en sous-réseaux (VLAN) quand le flux devient lourd."
    ]
  },
  {
    id: "g-sacn", label: "sACN", aliases: ["E1.31"], scope: ["lumiere"], title: "sACN (E1.31) : DMX en multicast", figure: "g-sacn",
    definition: [
      "<b>sACN</b> (Streaming ACN, norme <b>ANSI E1.31</b>) est le successeur « officiel » d'Art-Net : il transporte aussi les univers DMX sur IP, mais en <b>multicast</b> — chaque univers est diffusé sur une adresse de groupe, et seuls les récepteurs <b>abonnés</b> l'écoutent. Le réseau n'est pas saturé par des trames que personne ne lit.",
      "Son atout majeur : la <b>priorité</b>. Deux consoles peuvent émettre le même univers (principale + secours) : chaque récepteur suit la source de plus haute priorité et bascule automatiquement si la principale disparaît. Indispensable sur les spectacles à redondance.",
      "Dans les menus des consoles, sACN apparaît souvent sous le nom « <b>E1.31</b> ». Le réflexe terrain reste le même qu'en Art-Net : nodes bien configurés, univers cohérents, réseau lumière isolé."
    ]
  }

);

/* ---------------- Sous-fiches : EQ dynamique et Q ---------------- */

Object.assign(DIAGRAMS, {

  "g-eqdyn": {
    caption: "EQ dynamique : un EQ paramétrique dont le creux ne s'applique qu'au-dessus d'un seuil",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <text x="60" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Énergie de la fréquence fautive</text>
  <line x1="60" y1="140" x2="290" y2="140" stroke="#ef4444" stroke-dasharray="4 3"/>
  <text x="60" y="132" font-size="11" fill="#ef4444">seuil</text>
  <path d="M60 200 L75 130 L90 200 L105 100 L120 200 L135 160 L150 100 L165 200 L180 170 L195 190 L210 185 L225 195 L240 190 L260 195 L290 192" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="75" cy="130" r="4" fill="#ef4444"/>
  <circle cx="105" cy="100" r="4" fill="#ef4444"/>
  <circle cx="150" cy="100" r="4" fill="#ef4444"/>
  <text x="60" y="262" font-size="11.5" fill="#9aa2b5">• Crête &gt; seuil : atténuation appliquée</text>
  <text x="60" y="280" font-size="11.5" fill="#9aa2b5">• Sinon : aucun traitement, timbre intact</text>
  <rect x="330" y="40" width="270" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <text x="350" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Bande ciblée : creux variable</text>
  <line x1="350" y1="140" x2="580" y2="140" stroke="#2a3040" stroke-dasharray="4 3"/>
  <path d="M350 130 h230" fill="none" stroke="#9aa2b5" stroke-width="1.5" stroke-dasharray="5 4"/>
  <path d="M350 130 q60 -5 90 -8 q15 55 30 0 q20 12 110 8" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <text x="350" y="170" font-size="11" fill="#9aa2b5">neutre sous le seuil</text>
  <text x="470" y="180" font-size="11" fill="#f59e0b">creux appliqué</text>
  <text x="350" y="262" font-size="11.5" fill="#9aa2b5">• Crête &gt; seuil : le creux s'applique</text>
  <text x="350" y="280" font-size="11.5" fill="#9aa2b5">• Sinon : courbe neutre</text>
  <text x="320" y="300" text-anchor="middle" font-size="12.5" fill="#f59e0b">L'EQ dynamique ne corrige que quand la fréquence fautive dépasse le seuil</text>
</svg>`
  },

  "g-q": {
    caption: "Le Q règle la largeur de la bande corrigée : Q élevé = bande étroite, Q faible = bande large",
    svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="560" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <text x="60" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Même atténuation, largeur différente</text>
  <line x1="70" y1="180" x2="570" y2="180" stroke="#2a3040" stroke-dasharray="4 3"/>
  <line x1="320" y1="90" x2="320" y2="190" stroke="#2a3040" stroke-dasharray="4 3"/>
  <text x="320" y="80" text-anchor="middle" font-size="11" fill="#9aa2b5">f₀</text>
  <path d="M110 180 q210 -120 420 0" fill="none" stroke="#38bdf8" stroke-width="3"/>
  <path d="M250 180 q70 -110 140 0" fill="none" stroke="#ef4444" stroke-width="3"/>
  <text x="90" y="105" font-size="11.5" fill="#38bdf8">Q faible (≈ 1) : bande large</text>
  <text x="390" y="105" font-size="11.5" fill="#ef4444">Q élevé (≈ 8) : bande étroite</text>
  <text x="70" y="62" font-size="11" fill="#9aa2b5">↑ niveau</text>
  <text x="570" y="200" text-anchor="end" font-size="11" fill="#9aa2b5">fréquence →</text>
  <text x="320" y="262" text-anchor="middle" font-size="12.5" fill="#e8eaf0">Q = f₀ / Δf (fréquence centrale ÷ largeur de bande)</text>
  <text x="320" y="284" text-anchor="middle" font-size="11.5" fill="#9aa2b5">Même creux appliqué : seule la largeur de la bande change</text>
</svg>`
  }

});

/* ---------------- Sous-fiche : le MADI ---------------- */

Object.assign(DIAGRAMS, {

  "g-madi": {
    caption: "MADI : 64 canaux audio transportés dans un seul câble entre la scène et la régie",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="13" text-anchor="middle">
    <rect x="40" y="60" width="140" height="80" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="110" y="88" fill="#e8eaf0">Boîtier de scène</text>
    <text x="110" y="108" font-size="11" fill="#9aa2b5">64 entrées micro/ligne</text>
    <rect x="340" y="60" width="140" height="80" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="410" y="88" fill="#e8eaf0">Console régie</text>
    <text x="410" y="108" font-size="11" fill="#9aa2b5">64 canaux reçus</text>
  </g>
  <g stroke="#38bdf8" stroke-width="2" fill="#38bdf8">
    <line x1="180" y1="92" x2="336" y2="92"/><polygon points="340,92 332,88 332,96"/>
  </g>
  <g stroke="#9aa2b5" stroke-width="1.5" fill="#9aa2b5">
    <line x1="340" y1="112" x2="184" y2="112"/><polygon points="180,112 188,108 188,116"/>
  </g>
  <text x="258" y="78" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">MADI</text>
  <text x="258" y="134" text-anchor="middle" font-size="10.5" fill="#9aa2b5">BNC 75 Ω ou fibre optique</text>
  <rect x="30" y="160" width="580" height="118" rx="10" fill="#181c26" stroke="#2a3040"/>
  <text x="50" y="186" font-size="13" font-weight="bold" fill="#e8eaf0">Comment ça marche (norme AES10)</text>
  <text x="50" y="210" font-size="11.5" fill="#9aa2b5">• 64 canaux 24 bits / 44,1–48 kHz multiplexés dans une trame série (norme AES10)</text>
  <text x="50" y="230" font-size="11.5" fill="#9aa2b5">• 96 kHz : mode S/MUX — la trame transporte alors 32 canaux</text>
  <text x="50" y="250" font-size="11.5" fill="#9aa2b5">• Coaxial BNC 75 Ω (~100 m) ou fibre optique (plusieurs km) : 1 câble remplace 64 XLR</text>
  <text x="50" y="270" font-size="11.5" fill="#9aa2b5">• Liaison unidirectionnelle : un MADI par sens (aller scène → régie, retour régie → scène)</text>
  <text x="320" y="304" text-anchor="middle" font-size="12" fill="#38bdf8">Le MADI relie directement le boîtier de scène à la console, sans conversion réseau</text>
</svg>`
  }

});

/* ---------------- Sous-fiche : la liaison point à point ---------------- */

Object.assign(DIAGRAMS, {

  "g-ptp": {
    caption: "Point à point : deux équipements reliés par un câble dédié, sans réseau intermédiaire",
    svg: `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="160" rx="10" fill="none" stroke="#2a3040"/>
  <text x="60" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Point à point (ex. MADI)</text>
  <g font-size="12" text-anchor="middle">
    <rect x="70" y="90" width="90" height="50" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="115" y="120" fill="#e8eaf0">Scène</text>
    <rect x="190" y="90" width="90" height="50" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="235" y="120" fill="#e8eaf0">Régie</text>
  </g>
  <g stroke="#38bdf8" stroke-width="2" fill="#38bdf8">
    <line x1="164" y1="115" x2="182" y2="115"/><polygon points="186,115 178,111 178,119"/>
    <line x1="186" y1="130" x2="168" y2="130"/><polygon points="164,130 172,126 172,134"/>
  </g>
  <text x="175" y="158" text-anchor="middle" font-size="10.5" fill="#9aa2b5">câble dédié</text>
  <text x="175" y="182" text-anchor="middle" font-size="10.5" fill="#9aa2b5">débit garanti, zéro config</text>
  <rect x="330" y="40" width="270" height="160" rx="10" fill="none" stroke="#2a3040"/>
  <text x="350" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Réseau IP (Dante, AES67)</text>
  <g font-size="12" text-anchor="middle">
    <rect x="420" y="80" width="90" height="36" rx="8" fill="#1f2432" stroke="#f59e0b"/>
    <text x="465" y="103" fill="#f59e0b">Switch</text>
    <rect x="350" y="150" width="80" height="36" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="390" y="173" fill="#e8eaf0">Scène</text>
    <rect x="455" y="150" width="70" height="36" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="490" y="173" fill="#e8eaf0">Régie</text>
    <rect x="540" y="150" width="50" height="36" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="565" y="173" fill="#e8eaf0">HP</text>
  </g>
  <g stroke="#9aa2b5" stroke-width="1.5" fill="none">
    <line x1="390" y1="150" x2="430" y2="116"/>
    <line x1="490" y1="150" x2="465" y2="116"/>
    <line x1="565" y1="150" x2="505" y2="116"/>
  </g>
  <text x="465" y="70" text-anchor="middle" font-size="10.5" fill="#9aa2b5">réseau partagé, routage flexible</text>
  <text x="320" y="230" text-anchor="middle" font-size="12" fill="#e8eaf0">Point à point : deux équipements, un câble dédié — débit garanti, aucun réglage réseau</text>
  <text x="320" y="252" text-anchor="middle" font-size="12" fill="#9aa2b5">Réseau IP : tout passe par des switches — souple et routable, mais à concevoir et configurer</text>
  <text x="320" y="278" text-anchor="middle" font-size="12.5" fill="#38bdf8">Le MADI est point à point ; Dante et AES67 sont des réseaux</text>
</svg>`
  }

});

/* ---------------- Sous-fiche : line array et front d'onde ---------------- */

Object.assign(DIAGRAMS, {

  "g-linearray": {
    caption: "Enceinte seule : front d'onde sphérique (−6 dB / doublement). Line array : front d'onde cylindrique (≈ −3 dB / doublement)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <text x="175" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">Une enceinte classique</text>
  <text x="175" y="48" text-anchor="middle" font-size="11" fill="#9aa2b5">front d'onde sphérique</text>
  <rect x="55" y="118" width="24" height="44" rx="4" fill="#1f2432" stroke="#38bdf8"/>
  <text x="67" y="145" text-anchor="middle" font-size="9" fill="#38bdf8">HP</text>
  <g fill="none" stroke="#38bdf8" stroke-width="1.6">
    <path d="M97.5 101 A 45 45 0 0 1 97.5 179" opacity="0.9"/>
    <path d="M115 70.7 A 80 80 0 0 1 115 209.3" opacity="0.7"/>
    <path d="M132.5 40.4 A 115 115 0 0 1 132.5 239.6" opacity="0.5"/>
  </g>
  <text x="175" y="268" text-anchor="middle" font-size="11.5" fill="#f59e0b">−6 dB par doublement de distance</text>
  <text x="175" y="288" text-anchor="middle" font-size="10.5" fill="#9aa2b5">l'énergie se dilue dans toutes les directions</text>
  <line x1="320" y1="20" x2="320" y2="300" stroke="#2a3040" stroke-width="1.5"/>
  <text x="475" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">Line array (colonne couplée)</text>
  <text x="475" y="48" text-anchor="middle" font-size="11" fill="#9aa2b5">front d'onde cylindrique</text>
  <g fill="#1f2432" stroke="#38bdf8">
    <rect x="420" y="52" width="22" height="22" rx="3"/>
    <rect x="420" y="77" width="22" height="22" rx="3"/>
    <rect x="420" y="102" width="22" height="22" rx="3"/>
    <rect x="420" y="127" width="22" height="22" rx="3"/>
    <rect x="420" y="152" width="22" height="22" rx="3"/>
    <rect x="420" y="177" width="22" height="22" rx="3"/>
    <rect x="420" y="202" width="22" height="22" rx="3"/>
    <rect x="420" y="227" width="22" height="22" rx="3"/>
  </g>
  <g stroke="#38bdf8" stroke-width="1.6" fill="none">
    <line x1="475" y1="68" x2="475" y2="238" opacity="0.9"/>
    <line x1="515" y1="72" x2="515" y2="234" opacity="0.7"/>
    <line x1="555" y1="76" x2="555" y2="230" opacity="0.5"/>
  </g>
  <text x="475" y="268" text-anchor="middle" font-size="11.5" fill="#22c55e">≈ −3 dB par doublement de distance</text>
  <text x="475" y="288" text-anchor="middle" font-size="10.5" fill="#9aa2b5">les sources couplées forment un « rideau » d'énergie</text>
  <text x="320" y="312" text-anchor="middle" font-size="12" fill="#e8eaf0">Le couplage fait porter le son loin, uniformément dans toute la salle</text>
</svg>`
  }

});
