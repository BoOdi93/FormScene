/* =====================================================================
   FormaCaces — Schémas techniques (partie 1 : levage & PEMP)
   ===================================================================== */

const DIAGRAMS = {

  "lv-cmu": {
    caption: "Moyens de levage : la CMU est une limite absolue, jamais dépassée",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="80" y1="40" x2="560" y2="40" stroke="#2a3040" stroke-width="6"/>
  <text x="320" y="26" text-anchor="middle" font-size="12" fill="#9aa2b5">STRUCTURE / POTENCE</text>
  <g font-size="12" text-anchor="middle">
    <rect x="90" y="90" width="120" height="80" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="150" y="122" font-size="24">🪢</text>
    <text x="150" y="152" fill="#e8eaf0">Palan</text>
    <rect x="260" y="90" width="120" height="80" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="320" y="122" font-size="24">🔗</text>
    <text x="320" y="152" fill="#e8eaf0">Élingues</text>
    <rect x="430" y="90" width="120" height="80" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="490" y="122" font-size="24">🏗️</text>
    <text x="490" y="152" fill="#e8eaf0">Grue</text>
  </g>
  <g stroke="#e8eaf0" stroke-width="2.5">
    <line x1="150" y1="170" x2="150" y2="215"/>
    <line x1="320" y1="170" x2="320" y2="215"/>
    <line x1="490" y1="170" x2="490" y2="215"/>
  </g>
  <rect x="90" y="215" width="530" height="50" rx="8" fill="#181c26" stroke="#ef4444" stroke-width="2"/>
  <text x="355" y="238" text-anchor="middle" font-size="13" font-weight="bold" fill="#ef4444">CMU : Charge Maximale Utilisable</text>
  <text x="355" y="256" text-anchor="middle" font-size="11" fill="#9aa2b5">marquée sur chaque accessoire — on prend toujours la plus petite de la chaîne</text>
  <rect x="90" y="280" width="530" height="30" rx="6" fill="#14532d" stroke="#22c55e"/>
  <text x="355" y="300" text-anchor="middle" font-size="12" fill="#22c55e">Règle d'or : charge connue, pesée ou calculée — jamais « au doigt mouillé »</text>
</svg>`
  },

  "lv-elingues": {
    caption: "Élingues : plus l'angle entre brins s'ouvre, moins la monture peut porter",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g>
    <line x1="150" y1="50" x2="110" y2="160" stroke="#22c55e" stroke-width="4"/>
    <line x1="150" y1="50" x2="190" y2="160" stroke="#22c55e" stroke-width="4"/>
    <text x="150" y="40" text-anchor="middle" font-size="11" fill="#22c55e">angle fermé ✔</text>
    <rect x="95" y="160" width="110" height="40" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="150" y="185" text-anchor="middle" font-size="11" fill="#e8eaf0">charge 📦</text>
    <text x="150" y="230" text-anchor="middle" font-size="11" fill="#22c55e">≈ 100 % de la capacité</text>
  </g>
  <g>
    <line x1="400" y1="50" x2="300" y2="160" stroke="#f59e0b" stroke-width="4"/>
    <line x1="400" y1="50" x2="500" y2="160" stroke="#f59e0b" stroke-width="4"/>
    <text x="400" y="40" text-anchor="middle" font-size="11" fill="#f59e0b">angle ouvert ⚠</text>
    <rect x="345" y="160" width="110" height="40" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="400" y="185" text-anchor="middle" font-size="11" fill="#e8eaf0">charge 📦</text>
    <text x="400" y="230" text-anchor="middle" font-size="11" fill="#f59e0b">tension augmentée dans chaque brin</text>
  </g>
  <rect x="70" y="255" width="500" height="50" rx="8" fill="#181c26" stroke="#f59e0b"/>
  <g font-size="12" fill="#e8eaf0">
    <text x="90" y="277" font-size="11">Chaque brin porte : charge ÷ (2 × cos angle / verticale). À 60°, chaque brin porte 100 % !</text>
    <text x="90" y="295" fill="#ef4444">Ne jamais dépasser 120° entre brins — et</text>
  <text x="90" y="311" fill="#ef4444">vérifier l'état des élingues avant chaque levage</text>
  </g>
</svg>`
  },

  "lv-accessoires": {
    caption: "Accessoires de levage : manilles, crochets, palans — chaque pièce est contrôlée et marquée",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="50" y="50" width="170" height="110" rx="10" fill="#1f2432" stroke="#f59e0b"/>
    <text x="135" y="85" font-size="24">⭕</text>
    <text x="135" y="112" fill="#e8eaf0">Manille</text>
    <text x="135" y="132" font-size="10" fill="#9aa2b5">axe serré, pas de travers</text>
    <rect x="235" y="50" width="170" height="110" rx="10" fill="#1f2432" stroke="#f59e0b"/>
    <text x="320" y="85" font-size="24">🪝</text>
    <text x="320" y="112" fill="#e8eaf0">Crochet</text>
    <text x="320" y="132" font-size="10" fill="#9aa2b5">avec linguet de sécurité</text>
    <rect x="420" y="50" width="170" height="110" rx="10" fill="#1f2432" stroke="#f59e0b"/>
    <text x="505" y="85" font-size="24">⛓️</text>
    <text x="505" y="112" fill="#e8eaf0">Palan / treuil</text>
    <text x="505" y="132" font-size="10" fill="#9aa2b5">CMU et contrôle datés</text>
  </g>
  <rect x="50" y="185" width="540" height="110" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#e8eaf0">
    <text x="70" y="215">• Tout accessoire porte sa CMU gravée ou marquée : sans marquage, on ne l'utilise pas</text>
    <text x="70" y="240">• Vérification périodique réglementaire + examen d'adaptation avant chaque levage</text>
    <text x="70" y="265">• Un accessoire tombé ou choqué est retiré du service jusqu'à contrôle</text>
    <text x="70" y="285" fill="#ef4444">Jamais d'accessoire bricolé : réduction improvisée, soudure, fil de fer</text>
  </g>
</svg>`
  },

  "lv-plan": {
    caption: "Le levage se prépare : charge, trajectoire, zone balisée, personnel informé",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="150" y="110" width="340" height="140" rx="10" fill="#181c26" stroke="#f59e0b" stroke-width="2" stroke-dasharray="8 6"/>
  <text x="320" y="175" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">ZONE DE LEVAGE BALISÉE</text>
  <text x="320" y="200" text-anchor="middle" font-size="11" fill="#9aa2b5">personne sous la charge, jamais</text>
  <g font-size="20">
    <text x="140" y="140">🚧</text>
    <text x="480" y="140">🚧</text>
    <text x="140" y="240">🚧</text>
    <text x="480" y="240">🚧</text>
  </g>
  <rect x="60" y="40" width="200" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="160" y="62" text-anchor="middle" font-size="11" fill="#e8eaf0">1. Charge : poids, centre de gravité</text>
  <text x="160" y="78" text-anchor="middle" font-size="10" fill="#9aa2b5">CMU de toute la chaîne</text>
  <rect x="420" y="40" width="160" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="500" y="62" text-anchor="middle" font-size="11" fill="#e8eaf0">2. Trajectoire dégagée</text>
  <text x="500" y="78" text-anchor="middle" font-size="10" fill="#9aa2b5">au-dessus des têtes</text>
  <rect x="60" y="270" width="520" height="36" rx="6" fill="#1f2432" stroke="#2a3040"/>
  <text x="320" y="293" text-anchor="middle" font-size="12" fill="#e8eaf0">3. Un chef de manœuvre, des signaux clairs, un essai à faible hauteur avant de lever</text>
</svg>`
  },

  "pemp-cat": {
    caption: "PEMP (CACES R486) : catégorie A (élévation verticale) et B (bras articulé)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g>
    <rect x="120" y="240" width="120" height="16" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <line x1="180" y1="240" x2="180" y2="90" stroke="#38bdf8" stroke-width="8"/>
    <rect x="155" y="60" width="50" height="34" rx="5" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="180" y="82" text-anchor="middle" font-size="10" fill="#e8eaf0">🧑‍🔧</text>
    <text x="180" y="280" text-anchor="middle" font-size="12" font-weight="bold" fill="#38bdf8">CATÉGORIE A</text>
    <text x="180" y="300" text-anchor="middle" font-size="11" fill="#9aa2b5">élévation verticale (mât)</text>
  </g>
  <g>
    <rect x="400" y="240" width="120" height="16" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <line x1="460" y1="240" x2="460" y2="150" stroke="#f59e0b" stroke-width="8"/>
    <line x1="460" y1="150" x2="540" y2="80" stroke="#f59e0b" stroke-width="8"/>
    <rect x="525" y="55" width="50" height="34" rx="5" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="550" y="77" text-anchor="middle" font-size="10" fill="#e8eaf0">🧑‍🔧</text>
    <text x="460" y="280" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">CATÉGORIE B</text>
    <text x="460" y="300" text-anchor="middle" font-size="11" fill="#9aa2b5">bras articulé / multidirectionnel</text>
  </g>
  <rect x="230" y="110" width="180" height="60" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#e8eaf0" text-anchor="middle">
    <text x="320" y="132">Un CACES B ne couvre PAS</text>
    <text x="320" y="150">une nacelle A : catégories distinctes</text>
  </g>
</svg>`
  },

  "pemp-verif": {
    caption: "Contrôles journaliers : chaque point se vérifie avant de monter",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="60" y="40" width="250" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="78" y="67" fill="#e8eaf0">✔ Niveau de charge / presse-étoupes</text>
    <rect x="60" y="96" width="250" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="78" y="123" fill="#e8eaf0">✔ Commandes, arrêt d'urgence</text>
    <rect x="60" y="152" width="250" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="78" y="179" fill="#e8eaf0">✔ Pneus, bastingage, portillons</text>
    <rect x="60" y="208" width="250" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="78" y="235" fill="#e8eaf0">✔ Harnais et ancrages présents</text>
    <rect x="350" y="40" width="230" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="368" y="67" fill="#e8eaf0">✔ Vérifications périodiques à jour</text>
    <rect x="350" y="96" width="230" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="368" y="123" fill="#e8eaf0">✔ Fiche de contrôle journalier signée</text>
    <rect x="350" y="152" width="230" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="368" y="179" fill="#e8eaf0">✔ Autonomie / carburant suffisants</text>
    <rect x="350" y="208" width="230" height="44" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="368" y="235" fill="#ef4444">✘ Un défaut = nacelle immobilisée</text>
  </g>
  <rect x="60" y="270" width="520" height="36" rx="6" fill="#181c26" stroke="#f59e0b"/>
  <text x="320" y="293" text-anchor="middle" font-size="12" fill="#f59e0b">⚠ Le CACES ne remplace pas la vérification : on contrôle la machine à chaque prise de poste</text>
</svg>`
  },

  "pemp-stabilite": {
    caption: "Stabilité : sol porteur, plat, vents limités — hors des pentes et du vide",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <path d="M 40 220 L 600 220 L 600 260 L 40 260 Z" fill="#1f2432" stroke="#2a3040"/>
  <text x="320" y="285" text-anchor="middle" font-size="11" fill="#9aa2b5">sol plat, ferme, résistant — plaques de répartition si nécessaire</text>
  <g>
    <rect x="130" y="150" width="110" height="70" rx="6" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <line x1="185" y1="150" x2="185" y2="70" stroke="#38bdf8" stroke-width="6"/>
    <rect x="165" y="48" width="40" height="26" rx="4" fill="#141824" stroke="#38bdf8" stroke-width="2"/>
    <text x="176" y="140" text-anchor="end" font-size="10" fill="#22c55e">✔ appuis déployés</text>
  </g>
  <g>
    <rect x="420" y="150" width="110" height="70" rx="6" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
    <line x1="475" y1="150" x2="475" y2="70" stroke="#ef4444" stroke-width="6"/>
    <rect x="455" y="48" width="40" height="26" rx="4" fill="#141824" stroke="#ef4444" stroke-width="2"/>
    <text x="466" y="140" text-anchor="end" font-size="10" fill="#ef4444">✘ sur pente / plaque fragile</text>
  </g>
  <rect x="60" y="40" width="520" height="40" rx="8" fill="#181c26" stroke="#f59e0b"/>
  <text x="320" y="66" text-anchor="middle" font-size="12" fill="#f59e0b">Vent : on respecte la vitesse maximale d'utilisation — une nacelle n'est pas une grue</text>
</svg>`
  },

  "pemp-epi": {
    caption: "Travail en nacelle : harnais et longe raccordés au point d'ancrage prévu par le constructeur",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="200" y="180" width="160" height="60" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="280" y="215" text-anchor="middle" font-size="11" fill="#e8eaf0">plateau de nacelle</text>
  <circle cx="280" cy="130" r="14" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="280" y1="144" x2="280" y2="180" stroke="#22c55e" stroke-width="3"/>
  <path d="M 272 122 l 8 -8 l 8 8" fill="none" stroke="#22c55e" stroke-width="3"/>
  <text x="280" y="105" text-anchor="middle" font-size="11" fill="#22c55e">harnais + longe</text>
  <rect x="60" y="255" width="520" height="50" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#e8eaf0">
    <text x="80" y="277" font-size="11.1">✔ Ancrage : point dédié du plateau (jamais la structure extérieure, jamais un point voisin)</text>
    <text x="80" y="295" font-size="11.1">✔ Longe avec absorbeur ; interdiction de monter sur le garde-corps ou de se pencher au-delà</text>
  </g>
  <rect x="60" y="40" width="520" height="40" rx="8" fill="#181c26" stroke="#ef4444"/>
  <text x="320" y="66" text-anchor="middle" font-size="12" fill="#ef4444">✘ Déplacer la nacelle quand le plateau est levé : seulement si le constructeur l'autorise</text>
</svg>`
  }
};
