/* =====================================================================
   FormaWorkbench — Schémas SVG (partie 2 : coordination RF)
   ===================================================================== */

Object.assign(DIAGRAMS, {
  "ww-scan": {
    caption: "Le scan RF montre ce qui occupe déjà le spectre : TV, autres utilisateurs, bruit",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Le scan : voir ce qui occupe le spectre</text>
    <rect x="40" y="60" width="560" height="180" rx="8" fill="#141824" stroke="#2a3040"/>
    <rect x="120" y="80" width="44" height="150" fill="#7f1d1d" stroke="#ef4444" opacity="0.55"/>
    <text x="142" y="74" text-anchor="middle" fill="#ef4444">TV</text>
    <rect x="470" y="80" width="44" height="150" fill="#7f1d1d" stroke="#ef4444" opacity="0.55"/>
    <text x="492" y="74" text-anchor="middle" fill="#ef4444">TV</text>
    <rect x="250" y="150" width="18" height="80" fill="#14532d" stroke="#22c55e"/>
    <rect x="300" y="130" width="18" height="100" fill="#14532d" stroke="#22c55e"/>
    <rect x="350" y="160" width="18" height="70" fill="#14532d" stroke="#22c55e"/>
  </g>
  <polyline points="45,228 60,222 75,226 90,218 105,224 120,220 135,225 150,219 165,224 180,220 195,226 210,221 225,225 240,222 255,227 270,222 285,225 300,221 315,226 330,222 345,225 360,220 375,226 390,222 405,225 420,221 435,226 450,222 465,225 480,221 495,226 510,222 525,225 540,220 555,226 570,222 585,225 598,224" fill="none" stroke="#9aa2b5" stroke-width="1.5" opacity="0.7"/>
  <g font-size="10" fill="#9aa2b5">
    <text x="50" y="262" text-anchor="start">470 MHz</text>
    <text x="590" y="262" text-anchor="end">694 MHz</text>
    <text x="320" y="292" text-anchor="middle" font-size="11">en rouge : TV et autres occupants — en vert : vos porteuses à placer</text>
  </g>
</svg>`
  },

  "ww-imd": {
    caption: "L'intermodulation : deux porteuses mélangées créent des fréquences fantômes (2f1−f2, 2f2−f1)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">L'intermodulation : des fréquences fantômes</text>
    <rect x="100" y="80" width="24" height="160" fill="#0c2d3d" stroke="#38bdf8" stroke-width="2"/>
    <text x="112" y="70" text-anchor="middle" fill="#38bdf8">f₁</text>
    <rect x="180" y="80" width="24" height="160" fill="#0c2d3d" stroke="#38bdf8" stroke-width="2"/>
    <text x="192" y="70" text-anchor="middle" fill="#38bdf8">f₂</text>
    <circle cx="320" cy="150" r="24" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="320" y="196" text-anchor="middle" font-size="10" fill="#f59e0b">mélange non linéaire</text>
    <rect x="420" y="120" width="24" height="120" fill="#3f1d2b" stroke="#ef4444" stroke-width="2"/>
    <text x="432" y="262" text-anchor="middle" fill="#ef4444">2f₁−f₂</text>
    <text x="320" y="300" text-anchor="middle" font-size="11" fill="#9aa2b5">les produits parasites peuvent tomber sur vos canaux</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="124" y1="90" x2="298" y2="138"/>
    <line x1="204" y1="90" x2="310" y2="130"/>
    <line x1="344" y1="150" x2="420" y2="170"/>
  </g>
</svg>`
  },

  "ww-coordination": {
    caption: "Calculate Compatibility calcule des jeux de fréquences sans interférence, puis Deploy les envoie aux appareils",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Calculate Compatibility, puis Deploy</text>
    <rect x="40" y="70" width="170" height="170" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="55" y="95" font-weight="bold" fill="#38bdf8">Entrées :</text>
    <text x="55" y="120" fill="#e8eaf0">• scan RF</text>
    <text x="55" y="140" fill="#e8eaf0">• canaux TV</text>
    <text x="55" y="160" fill="#e8eaf0">• vos appareils</text>
    <text x="55" y="180" fill="#e8eaf0">• exclusions</text>
    <rect x="250" y="100" width="160" height="110" rx="10" fill="#0c2d3d" stroke="#a855f7" stroke-width="2"/>
    <text x="330" y="130" text-anchor="middle" font-weight="bold" fill="#a855f7">Calculate</text>
    <text x="330" y="146" text-anchor="middle" font-weight="bold" fill="#a855f7">Compatibility</text>
    <text x="330" y="172" text-anchor="middle" fill="#e8eaf0">→ fréquences</text>
    <text x="330" y="188" text-anchor="middle" fill="#e8eaf0">compatibles</text>
    <rect x="450" y="70" width="150" height="170" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="465" y="95" font-weight="bold" fill="#22c55e">Deploy :</text>
    <text x="465" y="120" fill="#e8eaf0">envoi des</text>
    <text x="465" y="136" fill="#e8eaf0">fréquences</text>
    <text x="465" y="152" fill="#e8eaf0">aux appareils</text>
    <text x="465" y="180" font-size="10" fill="#9aa2b5">vérification</text>
    <text x="465" y="194" font-size="10" fill="#9aa2b5">sur chaque canal</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="210" y1="155" x2="250" y2="155"/>
    <line x1="410" y1="155" x2="450" y2="155"/>
  </g>
  <text x="320" y="290" text-anchor="middle" font-size="11" fill="#9aa2b5">Coordonner avec le plateau monté et le scan du jour</text>
</svg>`
  },

  "ww-monitor": {
    caption: "Le Monitor suit en direct le RF, l'audio et les batteries ; Show Mode verrouille l'écran pendant le show",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Le Monitor : tout se voit en direct</text>
    <rect x="50" y="70" width="130" height="90" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="115" y="108" text-anchor="middle" font-weight="bold" fill="#38bdf8">RF</text>
    <text x="115" y="128" text-anchor="middle" font-size="10" fill="#9aa2b5">niveau reçu</text>
    <rect x="200" y="70" width="130" height="90" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="265" y="108" text-anchor="middle" font-weight="bold" fill="#22c55e">Audio</text>
    <text x="265" y="128" text-anchor="middle" font-size="10" fill="#9aa2b5">modulation</text>
    <rect x="350" y="70" width="130" height="90" rx="8" fill="#1f2432" stroke="#f59e0b"/>
    <text x="415" y="108" text-anchor="middle" font-weight="bold" fill="#f59e0b">Batterie</text>
    <text x="415" y="128" text-anchor="middle" font-size="10" fill="#9aa2b5">temps restant</text>
    <rect x="500" y="70" width="90" height="90" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="545" y="108" text-anchor="middle" font-weight="bold" fill="#e8eaf0">Réseau</text>
    <text x="545" y="128" text-anchor="middle" font-size="10" fill="#9aa2b5">connexion</text>
    <rect x="50" y="180" width="580" height="40" rx="8" fill="#2b1218" stroke="#ef4444"/>
    <text x="340" y="205" text-anchor="middle" fill="#ef4444">⚠ alerte : batterie faible — chute RF — perte de diversité</text>
    <text x="320" y="262" text-anchor="middle" fill="#9aa2b5">Walk test : circulez avec un émetteur pour valider la couverture</text>
    <text x="320" y="282" text-anchor="middle" fill="#9aa2b5">Show Mode simplifie l'écran pendant le spectacle</text>
  </g>
</svg>`
  }
});

Object.assign(DIAGRAMS, {
  "ww-gammes": {
    caption: "Les gammes HF Shure : du SLX-D à l'Axient Digital, et les in-ear PSM1000+",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Les gammes HF Shure</text>
    <rect x="45" y="60" width="130" height="110" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="110" y="85" text-anchor="middle" font-weight="bold" fill="#38bdf8">SLX-D</text>
    <text x="110" y="106" text-anchor="middle" font-size="9.5" fill="#e8eaf0">numérique</text>
    <text x="110" y="122" text-anchor="middle" font-size="9.5" fill="#9aa2b5">entrée de gamme</text>
    <text x="110" y="138" text-anchor="middle" font-size="9.5" fill="#9aa2b5">réseau (WWB)</text>
    <rect x="205" y="60" width="130" height="110" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="270" y="85" text-anchor="middle" font-weight="bold" fill="#22c55e">QLX-D</text>
    <text x="270" y="106" text-anchor="middle" font-size="9.5" fill="#e8eaf0">numérique</text>
    <text x="270" y="122" text-anchor="middle" font-size="9.5" fill="#9aa2b5">plus de canaux</text>
    <text x="270" y="138" text-anchor="middle" font-size="9.5" fill="#9aa2b5">réseau (WWB)</text>
    <rect x="365" y="60" width="130" height="110" rx="8" fill="#1f2432" stroke="#a855f7" stroke-width="2"/>
    <text x="430" y="85" text-anchor="middle" font-weight="bold" fill="#a855f7">ULX-D</text>
    <text x="430" y="106" text-anchor="middle" font-size="9.5" fill="#e8eaf0">numérique</text>
    <text x="430" y="122" text-anchor="middle" font-size="9.5" fill="#9aa2b5">dual / quad</text>
    <text x="430" y="138" text-anchor="middle" font-size="9.5" fill="#9aa2b5">haute densité</text>
    <rect x="525" y="60" width="90" height="110" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="570" y="85" text-anchor="middle" font-weight="bold" fill="#f59e0b">Axient</text>
    <text x="570" y="106" text-anchor="middle" font-size="9.5" fill="#e8eaf0">haut de gamme</text>
    <text x="570" y="122" text-anchor="middle" font-size="9.5" fill="#9aa2b5">redondance</text>
    <text x="570" y="138" text-anchor="middle" font-size="9.5" fill="#9aa2b5">Spectrum</text>
    <text x="570" y="152" text-anchor="middle" font-size="9.5" fill="#9aa2b5">Manager</text>
    <rect x="45" y="196" width="570" height="44" rx="8" fill="#0c2d3d" stroke="#22c55e"/>
    <text x="330" y="216" text-anchor="middle" fill="#e8eaf0">🎧 PSM1000+ : la référence in-ear (émetteur P10T+, récepteur P10R+)</text>
    <text x="330" y="232" text-anchor="middle" font-size="9.5" fill="#9aa2b5">retours stéréo monitorés dans WWB comme les micros</text>
  </g>
  <text x="320" y="278" text-anchor="middle" font-size="11" fill="#9aa2b5">Le choix dépend du nombre de canaux et du niveau de sécurité requis</text>
</svg>`
  },

  "ww-antennes": {
    caption: "Les antennes HF : log-périodique (directionnelle), hélice (circulaire) ou omni",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Les antennes : types et placement</text>
    <rect x="45" y="60" width="170" height="100" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="130" y="85" text-anchor="middle" font-weight="bold" fill="#38bdf8">📡 Log-périodique</text>
    <text x="130" y="106" text-anchor="middle" font-size="10" fill="#e8eaf0">antenne directionnelle</text>
    <text x="130" y="122" text-anchor="middle" font-size="9.5" fill="#9aa2b5">vise la zone de jeu</text>
    <text x="130" y="138" text-anchor="middle" font-size="9.5" fill="#9aa2b5">rejette les côtés</text>
    <rect x="235" y="60" width="170" height="100" rx="8" fill="#1f2432" stroke="#a855f7" stroke-width="2"/>
    <text x="320" y="85" text-anchor="middle" font-weight="bold" fill="#a855f7">🌀 Hélice</text>
    <text x="320" y="106" text-anchor="middle" font-size="10" fill="#e8eaf0">antenne hélice (circulaire)</text>
    <text x="320" y="122" text-anchor="middle" font-size="9.5" fill="#9aa2b5">haut gain</text>
    <text x="320" y="138" text-anchor="middle" font-size="9.5" fill="#9aa2b5">rejette les réflexions</text>
    <rect x="425" y="60" width="170" height="100" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="510" y="85" text-anchor="middle" font-weight="bold" fill="#22c55e">🔈 Omni</text>
    <text x="510" y="106" text-anchor="middle" font-size="10" fill="#e8eaf0">omnidirectionnelle</text>
    <text x="510" y="122" text-anchor="middle" font-size="9.5" fill="#9aa2b5">couvre tout autour</text>
    <text x="510" y="138" text-anchor="middle" font-size="9.5" fill="#9aa2b5">portée réduite</text>
    <rect x="45" y="186" width="550" height="74" rx="8" fill="#141824" stroke="#2a3040"/>
    <text x="60" y="212" text-anchor="start" fill="#e8eaf0">placement : vue directe vers les artistes, en hauteur, à 3–10 m du plateau</text>
    <text x="60" y="232" text-anchor="start" font-size="10" fill="#9aa2b5">jamais dans le rack métallique, jamais derrière un décor métallique ou un rideau à armature</text>
    <text x="60" y="248" text-anchor="start" font-size="10" fill="#9aa2b5">espacer les antennes de récepteurs voisins pour limiter l'intermodulation</text>
  </g>
</svg>`
  },

  "ww-coupleurs": {
    caption: "Le coupleur d'antennes : deux antennes partagées par tous les récepteurs du rack",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Le coupleur : des antennes pour tout le rack</text>
    <rect x="88" y="60" width="6" height="60" fill="#9aa2b5"/>
    <text x="91" y="52" text-anchor="middle" fill="#38bdf8">A</text>
    <rect x="128" y="60" width="6" height="60" fill="#9aa2b5"/>
    <text x="131" y="52" text-anchor="middle" fill="#38bdf8">B</text>
    <rect x="60" y="140" width="200" height="66" rx="8" fill="#0c2d3d" stroke="#a855f7" stroke-width="2"/>
    <text x="160" y="168" text-anchor="middle" font-weight="bold" fill="#a855f7">Coupleur d'antennes</text>
    <text x="160" y="188" text-anchor="middle" font-size="10" fill="#9aa2b5">distribue et alimente</text>
    <rect x="400" y="60" width="170" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="485" y="85" text-anchor="middle" fill="#e8eaf0">📻 Récepteur 1</text>
    <rect x="400" y="116" width="170" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="485" y="141" text-anchor="middle" fill="#e8eaf0">📻 Récepteur 2</text>
    <rect x="400" y="172" width="170" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="485" y="197" text-anchor="middle" fill="#e8eaf0">📻 Récepteur 3</text>
    <rect x="400" y="228" width="170" height="40" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="485" y="253" text-anchor="middle" fill="#e8eaf0">📻 Récepteur 4</text>
    <text x="160" y="250" text-anchor="middle" font-size="10" fill="#9aa2b5">moins de câbles, moins de bruit</text>
    <text x="320" y="298" text-anchor="middle" font-size="11" fill="#9aa2b5">deux antennes suffisent pour alimenter tout un rack de récepteurs</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="91" y1="120" x2="120" y2="140"/>
    <line x1="131" y1="120" x2="150" y2="140"/>
    <line x1="260" y1="158" x2="400" y2="80"/>
    <line x1="260" y1="172" x2="400" y2="136"/>
    <line x1="260" y1="176" x2="400" y2="192"/>
    <line x1="260" y1="190" x2="400" y2="248"/>
  </g>
</svg>`
  },

  "ww-rack": {
    caption: "Un rack HF bien organisé : distribution, switch PoE, coupleur en tête, récepteurs",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">Un rack HF bien organisé</text>
    <rect x="200" y="56" width="170" height="232" rx="10" fill="#141824" stroke="#2a3040" stroke-width="2"/>
    <rect x="212" y="68" width="146" height="34" rx="6" fill="#1f2432" stroke="#f59e0b"/>
    <text x="285" y="90" text-anchor="middle" fill="#f59e0b">🔌 Distribution</text>
    <rect x="212" y="110" width="146" height="34" rx="6" fill="#1f2432" stroke="#22c55e"/>
    <text x="285" y="132" text-anchor="middle" fill="#22c55e">🔀 Switch PoE</text>
    <rect x="212" y="152" width="146" height="34" rx="6" fill="#0c2d3d" stroke="#a855f7"/>
    <text x="285" y="174" text-anchor="middle" fill="#a855f7">Coupleur</text>
    <rect x="212" y="194" width="146" height="34" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="285" y="216" text-anchor="middle" fill="#e8eaf0">📻 Récepteurs 1-4</text>
    <rect x="212" y="236" width="146" height="34" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="285" y="258" text-anchor="middle" fill="#e8eaf0">📻 Récepteurs 5-8</text>
  </g>
  <g font-size="10.5">
    <text x="400" y="86" text-anchor="start" fill="#9aa2b5">secteur protégé (onduleur)</text>
    <text x="400" y="128" text-anchor="start" fill="#9aa2b5">réseau vers le PC WWB</text>
    <text x="400" y="170" text-anchor="start" fill="#9aa2b5">2 antennes partagées</text>
    <text x="400" y="212" text-anchor="start" fill="#9aa2b5">câbles courts et repérés</text>
    <text x="400" y="254" text-anchor="start" fill="#9aa2b5">antennes hors du rack, en hauteur</text>
    <text x="285" y="308" text-anchor="middle" font-size="11" fill="#9aa2b5">coupleur au-dessus des récepteurs, tout repéré, tout raccourci</text>
  </g>
</svg>`
  }
});
