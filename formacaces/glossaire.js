/* =====================================================================
   FormaCaces — Glossaire des sous-fiches
   Chaque entrée : un terme cliquable dans les fiches, une définition
   claire et un schéma explicatif. Figures eg-* dédiées au glossaire.
   ===================================================================== */

Object.assign(DIAGRAMS, {

  "eg-cmu": {
    caption: "CMU : la Charge Maximale Utilisable est marquée et jamais dépassée",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="320" y1="30" x2="320" y2="80" stroke="#e8eaf0" stroke-width="3"/>
  <rect x="240" y="80" width="160" height="70" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="110" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">ACCESSOIRE</text>
  <text x="320" y="132" text-anchor="middle" font-size="11" fill="#e8eaf0">élingue, manille, crochet, palan</text>
  <rect x="180" y="180" width="280" height="40" rx="8" fill="#181c26" stroke="#f59e0b" stroke-width="2"/>
  <text x="320" y="205" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">CMU gravée : 2 t</text>
  <g font-size="12">
    <text x="60" y="255" fill="#e8eaf0">• La chaîne de levage prend toujours la plus petite CMU</text>
    <text x="60" y="280" fill="#ef4444">• Charge &gt; CMU : rupture possible — jamais de marge « au feeling »</text>
    <text x="60" y="305" fill="#9aa2b5">• Sans marquage lisible : l'accessoire ne sert pas</text>
  </g>
</svg>`
  },

  "eg-elingue": {
    caption: "Élingue et brins : la tension dans chaque brin augmente avec l'angle",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <circle cx="320" cy="50" r="12" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <line x1="320" y1="50" x2="220" y2="140" stroke="#38bdf8" stroke-width="3"/>
  <line x1="320" y1="50" x2="420" y2="140" stroke="#38bdf8" stroke-width="3"/>
  <text x="240" y="90" text-anchor="middle" font-size="11" fill="#38bdf8">brin 1</text>
  <text x="405" y="90" text-anchor="middle" font-size="11" fill="#38bdf8">brin 2</text>
  <rect x="180" y="140" width="280" height="60" rx="6" fill="#1f2432" stroke="#e8eaf0" stroke-width="2"/>
  <text x="320" y="176" text-anchor="middle" font-size="12" fill="#e8eaf0">charge 📦</text>
  <rect x="120" y="225" width="400" height="36" rx="8" fill="#181c26" stroke="#f59e0b"/>
  <text x="320" y="249" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">Brin = charge ÷ (2 × cos angle/verticale) — jamais &gt; 120° au total</text>
  <text x="320" y="290" text-anchor="middle" font-size="11" fill="#9aa2b5">Une élingue en sangle, chaîne ou câble : CMU marquée, état contrôlé avant chaque levage</text>
</svg>`
  },

  "eg-accessoires": {
    caption: "Manille, crochet, palan : accessoires marqués, contrôlés, jamais improvisés",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="40" y="50" width="170" height="90" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="125" y="78" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">MANILLE ⭕</text>
    <text x="125" y="100" text-anchor="middle" fill="#e8eaf0">axe serré, jamais de travers</text>
    <text x="125" y="120" text-anchor="middle" fill="#9aa2b5">CMU gravée sur le corps</text>
    <rect x="235" y="50" width="170" height="90" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="320" y="78" text-anchor="middle" font-size="13" font-weight="bold" fill="#22c55e">CROCHET 🪝</text>
    <text x="320" y="100" text-anchor="middle" fill="#e8eaf0">linguet de sécurité fermé</text>
    <text x="320" y="120" text-anchor="middle" fill="#9aa2b5">siège de l'élingue centré</text>
    <rect x="430" y="50" width="170" height="90" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="515" y="78" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">PALAN ⛓️</text>
    <text x="515" y="100" text-anchor="middle" fill="#e8eaf0">CMU et contrôle datés</text>
    <text x="515" y="114" text-anchor="middle" fill="#9aa2b5">chaîne guidée,</text>
    <text x="515" y="130" text-anchor="middle" fill="#9aa2b5">pas de coincement</text>
  </g>
  <rect x="80" y="180" width="480" height="90" rx="10" fill="#181c26" stroke="#ef4444"/>
  <text x="320" y="212" text-anchor="middle" font-size="12" fill="#ef4444">✘ Jamais d'accessoire bricolé : réduction improvisée, soudure, fil de fer</text>
  <text x="320" y="238" text-anchor="middle" font-size="12" fill="#e8eaf0">Un accessoire tombé ou choqué est retiré du service jusqu'à contrôle</text>
  <text x="320" y="260" text-anchor="middle" font-size="11" fill="#9aa2b5">Vérification périodique réglementaire + examen d'adaptation avant chaque levage</text>
</svg>`
  },

  "eg-cg": {
    caption: "Centre de gravité : le point où le poids semble s'appliquer — l'élingage passe dessous",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="140" y1="50" x2="500" y2="50" stroke="#2a3040" stroke-width="2"/>
  <text x="320" y="40" text-anchor="middle" font-size="11" fill="#9aa2b5">crochet</text>
  <line x1="220" y1="50" x2="240" y2="120" stroke="#38bdf8" stroke-width="3"/>
  <line x1="420" y1="50" x2="400" y2="120" stroke="#38bdf8" stroke-width="3"/>
  <rect x="180" y="120" width="280" height="100" rx="6" fill="#1f2432" stroke="#e8eaf0" stroke-width="2"/>
  <circle cx="320" cy="170" r="6" fill="#f59e0b"/>
  <text x="320" y="195" text-anchor="middle" font-size="11" fill="#f59e0b">centre de gravité (CG)</text>
  <g font-size="12">
    <text x="80" y="255" fill="#e8eaf0">• CG sous le crochet et entre les points d'élingage : la charge reste horizontale</text>
    <text x="80" y="280" fill="#f59e0b">• CG décalé : la charge bascule dès le décollage — d'où l'essai à faible hauteur</text>
    <text x="80" y="305" fill="#9aa2b5">• Poids inconnu ? On pèse, on consulte la fiche, on ne lève pas</text>
  </g>
</svg>`
  },

  "eg-chef": {
    caption: "Chef de manœuvre : un seul donneur de signaux et un arrêt d'urgence sans délai",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="60" width="220" height="120" rx="10" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="170" y="92" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">CHEF DE MANŒUVRE 🗣️</text>
  <text x="170" y="118" text-anchor="middle" font-size="11" fill="#e8eaf0">désigné avant le levage</text>
  <text x="170" y="140" text-anchor="middle" font-size="11" fill="#e8eaf0">voit la charge et le conducteur</text>
  <text x="170" y="162" text-anchor="middle" font-size="11" fill="#9aa2b5">seul habilité à donner les signaux</text>
  <line x1="280" y1="120" x2="380" y2="120" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arr2)"/>
  <defs>
    <marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 z" fill="#38bdf8"/>
    </marker>
  </defs>
  <rect x="380" y="60" width="200" height="120" rx="10" fill="#1f2432" stroke="#e8eaf0" stroke-width="2"/>
  <text x="480" y="92" text-anchor="middle" font-size="13" font-weight="bold" fill="#e8eaf0">CONDUCTEUR</text>
  <text x="480" y="118" text-anchor="middle" font-size="11" fill="#e8eaf0">n'exécute que les signaux</text>
  <text x="480" y="140" text-anchor="middle" font-size="11" fill="#f59e0b">perte de vue = arrêt</text>
  <rect x="150" y="210" width="340" height="46" rx="8" fill="#181c26" stroke="#ef4444" stroke-width="2"/>
  <text x="320" y="238" text-anchor="middle" font-size="12" font-weight="bold" fill="#ef4444">🛑 Arrêt d'urgence : tout le monde peut le donner</text>
  <text x="320" y="290" text-anchor="middle" font-size="11" fill="#9aa2b5">on ne reprend la manœuvre que lorsque le doute est levé</text>
</svg>`
  },

  "eg-caces": {
    caption: "CACES, autorisation de conduite et recyclage : qui délivre quoi",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="50" width="270" height="110" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="175" y="80" text-anchor="middle" font-size="13" font-weight="bold" fill="#22c55e">CACES (certificat Cnam)</text>
  <text x="175" y="106" text-anchor="middle" font-size="11" fill="#e8eaf0">atteste de la capacité de l'opérateur</text>
  <text x="175" y="128" text-anchor="middle" font-size="11" fill="#e8eaf0">théorie + pratique + test</text>
  <text x="175" y="150" text-anchor="middle" font-size="11" fill="#9aa2b5">validité 5 ans (recyclage)</text>
  <rect x="330" y="50" width="270" height="110" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="465" y="80" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">AUTORISATION DE CONDUITE</text>
  <text x="465" y="106" text-anchor="middle" font-size="11" fill="#e8eaf0">délivrée par l'employeur</text>
  <text x="465" y="128" text-anchor="middle" font-size="11" fill="#e8eaf0">médicale, formation, connaissance des lieux</text>
  <text x="465" y="150" text-anchor="middle" font-size="11" fill="#9aa2b5">c'est elle qui autorise à conduire</text>
  <rect x="120" y="200" width="400" height="50" rx="8" fill="#181c26" stroke="#2a3040"/>
  <text x="320" y="222" text-anchor="middle" font-size="12" fill="#e8eaf0">CACES + autorisation + vérifications : les trois conditions</text>
  <text x="320" y="242" text-anchor="middle" font-size="11" fill="#9aa2b5">un CACES seul ne suffit pas à autoriser la conduite</text>
</svg>`
  },

  "eg-pemp": {
    caption: "PEMP : catégories A (élévation verticale) et B (bras articulé)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="260" x2="300" y2="260" stroke="#2a3040" stroke-width="3"/>
  <rect x="90" y="200" width="120" height="60" rx="6" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <line x1="150" y1="200" x2="150" y2="90" stroke="#38bdf8" stroke-width="5"/>
  <rect x="115" y="60" width="70" height="34" rx="4" fill="#181c26" stroke="#e8eaf0" stroke-width="2"/>
  <text x="150" y="82" text-anchor="middle" font-size="10" fill="#e8eaf0">plateau</text>
  <text x="150" y="290" text-anchor="middle" font-size="12" font-weight="bold" fill="#38bdf8">CATÉGORIE A</text>
  <text x="150" y="308" text-anchor="middle" font-size="10" fill="#9aa2b5">élévation verticale (mât)</text>
  <line x1="340" y1="260" x2="600" y2="260" stroke="#2a3040" stroke-width="3"/>
  <rect x="390" y="200" width="120" height="60" rx="6" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <line x1="450" y1="200" x2="520" y2="140" stroke="#f59e0b" stroke-width="5"/>
  <line x1="520" y1="140" x2="560" y2="90" stroke="#f59e0b" stroke-width="5"/>
  <rect x="525" y="60" width="70" height="34" rx="4" fill="#181c26" stroke="#e8eaf0" stroke-width="2"/>
  <text x="560" y="82" text-anchor="middle" font-size="10" fill="#e8eaf0">plateau</text>
  <text x="470" y="290" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">CATÉGORIE B</text>
  <text x="470" y="308" text-anchor="middle" font-size="10" fill="#9aa2b5">bras articulé / multidirectionnel</text>
</svg>`
  },

  "eg-harnais": {
    caption: "Harnais anti-chute : longe avec absorbeur et ancrage au point constructeur",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="150" y="150" width="200" height="70" rx="6" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="250" y="180" text-anchor="middle" font-size="12" fill="#38bdf8">plateau de nacelle</text>
  <text x="250" y="200" text-anchor="middle" font-size="10" fill="#9aa2b5">point d'ancrage dédié ✔</text>
  <circle cx="420" cy="120" r="12" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <text x="420" y="150" text-anchor="middle" font-size="10" fill="#e8eaf0">🧍 harnais</text>
  <line x1="250" y1="150" x2="412" y2="122" stroke="#f59e0b" stroke-width="3"/>
  <text x="330" y="128" text-anchor="middle" font-size="10" fill="#f59e0b">longe + absorbeur</text>
  <g font-size="12">
    <text x="70" y="250" fill="#22c55e">✔ Ancrage : uniquement le point dédié du plateau</text>
    <text x="70" y="275" fill="#ef4444">✘ Jamais la structure extérieure, jamais un point voisin, jamais le garde-corps</text>
    <text x="70" y="300" fill="#9aa2b5">• Le harnais se porte ajusté, contrôlé avant usage, vérifié périodiquement</text>
  </g>
</svg>`
  },

  "eg-vent": {
    caption: "Vent : une vitesse maximale d'utilisation constructeur, sinon on arrête",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="200" y="80" width="240" height="90" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="320" y="115" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">💨 VENT</text>
  <text x="320" y="140" text-anchor="middle" font-size="11" fill="#e8eaf0">vitesse maximale d'utilisation : notice machine</text>
  <g font-size="12">
    <text x="90" y="215" fill="#22c55e">✔ Anémomètre sur site, valeur relevée avant et pendant le travail</text>
    <text x="90" y="240" fill="#ef4444">✘ Au-delà de la limite : arrêt, plateau baissé ou flèche repliée</text>
    <text x="90" y="265" fill="#9aa2b5">• Rafales : une charge ou un plateau accroché au vent emporte la machine</text>
    <text x="90" y="290" fill="#9aa2b5">• Le vent limite aussi la charge réelle (prise au vent de la charge)</text>
  </g>
</svg>`
  },

  "eg-chariot": {
    caption: "Familles de chariots : transpalette, gerbeur, porte-à-faux, tout-terrain",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="40" y="50" width="170" height="100" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="125" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#22c55e">TRANSPALETTE</text>
    <text x="125" y="100" text-anchor="middle" fill="#e8eaf0">1A : soulève juste les fourches</text>
    <text x="125" y="120" text-anchor="middle" fill="#9aa2b5">manutention au ras du sol</text>
    <rect x="235" y="50" width="170" height="100" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="320" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#38bdf8">GERBEUR</text>
    <text x="320" y="100" text-anchor="middle" fill="#e8eaf0">1B : lève la charge en hauteur</text>
    <text x="320" y="120" text-anchor="middle" fill="#9aa2b5">limité en capacité et en hauteur</text>
    <rect x="430" y="50" width="170" height="100" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="515" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">TOUT-TERRAIN (5)</text>
    <text x="515" y="100" text-anchor="middle" fill="#e8eaf0">fourches, sols accidentés</text>
    <text x="515" y="120" text-anchor="middle" fill="#9aa2b5">catégorie autonome</text>
  </g>
  <rect x="120" y="180" width="400" height="90" rx="10" fill="#181c26" stroke="#2a3040"/>
  <text x="320" y="212" text-anchor="middle" font-size="12" fill="#e8eaf0">Fourches : charge centrée, contre le mât, jamais de passager debout dessus</text>
  <text x="320" y="238" text-anchor="middle" font-size="12" fill="#9aa2b5">Chaque famille a sa catégorie CACES : la capacité reste liée à la machine</text>
  <text x="320" y="260" text-anchor="middle" font-size="11" fill="#9aa2b5">et l'employeur autorise la conduite machine par machine</text>
</svg>`
  },

  "eg-stabilite": {
    caption: "Triangle de stabilité : le centre de gravité combiné doit rester dedans",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <polygon points="320,60 180,240 460,240" fill="#141824" stroke="#22c55e" stroke-width="3"/>
  <circle cx="310" cy="170" r="8" fill="#f59e0b"/>
  <text x="310" y="155" text-anchor="middle" font-size="11" fill="#f59e0b">CG combiné</text>
  <text x="320" y="272" text-anchor="middle" font-size="11" fill="#9aa2b5">essieu avant + pivot arrière (roue virtuelle)</text>
  <g font-size="12">
    <text x="480" y="90" fill="#e8eaf0">Charge levée et</text>
    <text x="480" y="110" fill="#e8eaf0">porte-à-faux : le CG</text>
    <text x="480" y="130" fill="#e8eaf0">avance vers le bord…</text>
    <text x="480" y="160" fill="#ef4444">✘ Sortie du triangle</text>
    <text x="480" y="180" fill="#ef4444">= basculement</text>
    <text x="480" y="210" fill="#f59e0b">⚠ Vitesse + virage :</text>
    <text x="480" y="230" fill="#f59e0b">la force centrifuge</text>
    <text x="480" y="250" fill="#f59e0b">pousse le CG de côté</text>
  </g>
</svg>`
  },

  "eg-circulation": {
    caption: "Chariot et piétons : séparer les flux, avertir, céder le passage",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="190" x2="600" y2="190" stroke="#2a3040" stroke-width="3"/>
  <rect x="90" y="150" width="110" height="40" rx="6" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="145" y="175" text-anchor="middle" font-size="11" fill="#22c55e">chariot 🚜</text>
  <circle cx="310" cy="165" r="13" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="310" y="170" text-anchor="middle" font-size="10" fill="#f59e0b">🚶</text>
  <text x="310" y="215" text-anchor="middle" font-size="10" fill="#f59e0b">piéton</text>
  <g font-size="12">
    <text x="80" y="70" fill="#e8eaf0">• Passages piétons séparés, lignes au sol, miroirs aux angles</text>
    <text x="80" y="95" fill="#f59e0b">• Klaxon avant de reculer et à chaque intersection masquée</text>
    <text x="80" y="120" fill="#e8eaf0">• Le piéton est prioritaire : le chariot s'arrête, toujours</text>
  </g>
  <rect x="430" y="230" width="180" height="50" rx="8" fill="#181c26" stroke="#ef4444"/>
  <text x="520" y="252" text-anchor="middle" font-size="11" fill="#ef4444">✘ Un piéton sous une charge</text>
  <text x="520" y="270" text-anchor="middle" font-size="11" fill="#ef4444">ou sur les fourches : interdit</text>
</svg>`
  },

  "eg-balisage": {
    caption: "Balisage et zone de danger : matérialiser, interdire, signaler",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <circle cx="280" cy="150" r="80" fill="#141824" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="280" y="145" text-anchor="middle" font-size="11" font-weight="bold" fill="#ef4444">ZONE DE DANGER</text>
  <text x="280" y="165" text-anchor="middle" font-size="10" fill="#ef4444">accès interdit pendant l'opération</text>
  <g font-size="12">
    <rect x="420" y="70" width="190" height="44" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="515" y="90" text-anchor="middle" fill="#f59e0b">🚧 Balisage matériel</text>
    <text x="515" y="106" text-anchor="middle" fill="#9aa2b5">barrières, ruban, panneaux</text>
    <rect x="420" y="126" width="190" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="515" y="146" text-anchor="middle" fill="#e8eaf0">Signaux lumineux ou sonores</text>
    <text x="515" y="162" text-anchor="middle" fill="#9aa2b5">pendant toute la manœuvre</text>
    <rect x="420" y="182" width="190" height="44" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="515" y="202" text-anchor="middle" fill="#22c55e">✔ Zone levée à la fin</text>
    <text x="515" y="218" text-anchor="middle" fill="#9aa2b5">le balisage ne reste</text>
  <text x="515" y="234" text-anchor="middle" fill="#9aa2b5">pas « pour rien »</text>
  </g>
  <text x="320" y="290" text-anchor="middle" font-size="11" fill="#e8eaf0">Un balisage non respecté, c'est une zone de danger ouverte : on le rétablit immédiatement</text>
</svg>`
  },

  "eg-verif": {
    caption: "Vérifications : journalière par l'opérateur, périodique réglementaire",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="50" y="60" width="260" height="130" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="180" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="#22c55e">JOURNALIÈRE (prise de poste)</text>
    <text x="70" y="115" fill="#e8eaf0">• Visuelle et fonctionnelle par l'opérateur</text>
    <text x="70" y="138" fill="#e8eaf0">• Commandes, sécurité, niveaux, pneus</text>
    <text x="70" y="161" fill="#e8eaf0">• Fiche de contrôle signée</text>
    <rect x="330" y="60" width="260" height="130" rx="10" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="460" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">PÉRIODIQUE (organisme)</text>
    <text x="350" y="115" fill="#e8eaf0">• Examen général périodique daté</text>
    <text x="350" y="138" fill="#e8eaf0">• Vérification d'adéquation au chantier</text>
    <text x="350" y="161" fill="#e8eaf0">• Rapport disponible sur site</text>
  </g>
  <rect x="120" y="215" width="400" height="50" rx="8" fill="#181c26" stroke="#ef4444"/>
  <text x="320" y="238" text-anchor="middle" font-size="12" fill="#ef4444">✘ Un défaut constaté = machine immobilisée jusqu'à intervention</text>
  <text x="320" y="258" text-anchor="middle" font-size="11" fill="#9aa2b5">l'anomalie est signalée et notée, même si la machine « tient encore »</text>
</svg>`
  },

  "eg-appuis": {
    caption: "Stabilisateurs et plaques : la grue se pose, elle ne se gare pas n'importe où",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="220" x2="600" y2="220" stroke="#2a3040" stroke-width="3"/>
  <rect x="180" y="150" width="280" height="70" rx="8" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="320" y="180" text-anchor="middle" font-size="12" font-weight="bold" fill="#ef4444">GRUE MOBILE 🏗️</text>
  <line x1="220" y1="220" x2="220" y2="200" stroke="#e8eaf0" stroke-width="6"/>
  <line x1="420" y1="220" x2="420" y2="200" stroke="#e8eaf0" stroke-width="6"/>
  <rect x="180" y="228" width="110" height="16" fill="#14532d" stroke="#22c55e"/>
  <rect x="390" y="228" width="110" height="16" fill="#14532d" stroke="#22c55e"/>
  <text x="235" y="270" text-anchor="middle" font-size="10" fill="#22c55e">✔ stabilisateur + plaque</text>
  <text x="445" y="270" text-anchor="middle" font-size="10" fill="#22c55e">✔ stabilisateur + plaque</text>
  <g font-size="12">
    <text x="90" y="85" fill="#e8eaf0">• Vérins sortis à fond selon la notice, grue de niveau</text>
    <text x="90" y="108" fill="#f59e0b">• Plaques : répartir la pression, surtout sol meuble ou récent</text>
    <text x="90" y="131" fill="#9aa2b5">• Réseaux enterrés, regards, fosses : reconnus avant l'installation</text>
  </g>
</svg>`
  },

  "eg-tables": {
    caption: "Tables de charges : la CMU dépend du rayon et de l'angle de la flèche",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="120" y1="80" x2="480" y2="60" stroke="#e8eaf0" stroke-width="4"/>
  <line x1="120" y1="80" x2="320" y2="200" stroke="#9aa2b5" stroke-width="2" stroke-dasharray="5 3"/>
  <rect x="460" y="70" width="50" height="26" fill="#181c26" stroke="#38bdf8" stroke-width="2"/>
  <text x="485" y="88" text-anchor="middle" font-size="9" fill="#38bdf8">CMU</text>
  <text x="200" y="150" text-anchor="middle" font-size="11" fill="#9aa2b5">rayon</text>
  <g font-size="12">
    <text x="440" y="140" fill="#e8eaf0">Plus le rayon grandit,</text>
    <text x="440" y="162" fill="#ef4444">plus la CMU chute</text>
    <text x="440" y="190" fill="#e8eaf0">La table constructeur</text>
    <text x="440" y="212" fill="#e8eaf0">donne la valeur exacte</text>
    <text x="440" y="240" fill="#f59e0b">⚠ Elle est dans la cabine :</text>
    <text x="440" y="262" fill="#f59e0b">on la consulte avant de lever</text>
  </g>
</svg>`
  }

});

const GLOSSAIRE = [
  {
    id: "lv-cmu", label: "CMU", scope: ["levage", "pemp", "chariot", "grue"], title: "CMU — Charge Maximale Utilisable", figure: "eg-cmu",
    definition: [
      "La <b>CMU</b> (Charge Maximale Utilisable) est la charge maximale qu'un accessoire ou un engin de levage peut supporter. Elle est gravée ou marquée sur chaque accessoire, et donnée par les <b>tables de charges</b> pour une grue.",
      "Dans une chaîne de levage (crochet, élingues, manilles, palan), on prend toujours <b>la plus petite CMU de la chaîne</b> : le maillon le plus faible limite tout.",
      "Dépasser la CMU, même « un peu », fait sortir l'accessoire de son domaine garanti : risque de rupture et de chute de charge. Sans marquage lisible, l'accessoire ne sert pas."
    ]
  },
  {
    id: "lv-charge", label: "charge", scope: ["levage", "pemp", "chariot", "grue"], title: "Charge — poids, connaissance, maîtrise", figure: "eg-cmu",
    definition: [
      "La <b>charge</b> est ce qui est levé ou déplacé. Sa règle d'or : elle est <b>connue, pesée ou calculée</b> — jamais évaluée « au doigt mouillé ».",
      "On connaît aussi son <b>centre de gravité</b> : c'est lui qui décide de l'équilibre au décollage.",
      "Toute personne sous une charge suspendue est un interdit absolu, et la zone de levage est balisée pendant toute la manœuvre."
    ]
  },
  {
    id: "lv-elingue", label: "élingue", scope: ["levage", "grue"], title: "Élingue — sangle, câble ou chaîne", figure: "eg-elingue",
    definition: [
      "Une <b>élingue</b> relie la charge au crochet. Elle existe en sangle textile, câble ou chaîne, avec sa <b>CMU</b> marquée et un état contrôlé avant chaque levage (coupures, fils sortis, maillons déformés).",
      "La tension dans chaque <b>brin</b> dépend de l'angle des élingues : plus l'angle s'ouvre, plus chaque brin tire fort.",
      "Une élingue choquée ou tombée est retirée du service jusqu'à contrôle."
    ]
  },
  {
    id: "lv-brin", label: "brin", scope: ["levage", "grue"], title: "Brin d'élingue — la règle des angles", figure: "eg-elingue",
    definition: [
      "Un <b>brin</b> est une partie d'élingue qui porte la charge. Chaque brin porte : charge ÷ (nombre de brins × cos de l'angle / verticale).",
      "À 60° d'ouverture entre deux brins, chaque brin porte déjà <b>100 % de la charge</b> : l'angle multiplie la tension, il ne la répartit pas.",
      "Règle pratique : <b>ne jamais dépasser 120° entre les brins</b>, et préférer des angles fermés avec des élingues correctement dimensionnées."
    ]
  },
  {
    id: "lv-manille", label: "manille", scope: ["levage"], title: "Manille — anneau de liaison", figure: "eg-accessoires",
    definition: [
      "La <b>manille</b> relie deux éléments de la chaîne de levage. Son axe doit être <b>serré et en appui correct</b>, jamais de travers ni chargé sur le mauvais côté.",
      "Elle porte sa <b>CMU</b> gravée sur le corps ; un axe bloqué, tordu ou usé la retire du service.",
      "On n'échange jamais l'axe par un boulon ou un fil de fer : c'est un accessoire bricolé, interdit."
    ]
  },
  {
    id: "lv-crochet", label: "crochet", scope: ["levage"], title: "Crochet — avec linguet de sécurité", figure: "eg-accessoires",
    definition: [
      "Le <b>crochet</b> reçoit les élingues au bout du palan ou de la grue. Il doit être équipé d'un <b>linguet de sécurité</b> qui empêche l'élingue de s'échapper.",
      "L'élingue se pose au <b>siège du crochet</b>, centrée, jamais sur le bec ni entre le linguet et la lèvre.",
      "Un crochet ouvert, déformé ou dont le linguet manque est mis hors service."
    ]
  },
  {
    id: "lv-palan", label: "palan", scope: ["levage"], title: "Palan et treuil — moyens de levage", figure: "eg-accessoires",
    definition: [
      "Le <b>palan</b> (manuel ou électrique) multiplie la force de levage ; le <b>treuil</b> enroule un câble pour tracter ou lever.",
      "Tout palan porte sa <b>CMU</b> et la date de son contrôle : on vérifie les deux avant l'emploi, et la chaîne doit rester guidée, sans coincement ni saut de maillon.",
      "On ne force jamais la butée en fin de course : c'est un choc sur la structure, pas une fin de course de travail."
    ]
  },
  {
    id: "lv-cg", label: "centre de gravité", scope: ["levage", "chariot", "grue"], title: "Centre de gravité (CG)", figure: "eg-cg",
    definition: [
      "Le <b>centre de gravité</b> est le point d'application du poids de la charge. Pour rester stable, il doit être <b>sous le crochet et entre les points d'élingage</b>.",
      "Si le CG est décalé, la charge bascule dès le décollage : c'est pourquoi on fait un <b>essai à faible hauteur</b> avant de lever.",
      "Pour un chariot, on parle de CG combiné charge + machine : il doit rester dans le <b>triangle de stabilité</b>, sinon la machine se renverse."
    ]
  },
  {
    id: "lv-chef", label: "chef de manœuvre", scope: ["levage", "grue"], title: "Chef de manœuvre et signaux", figure: "eg-chef",
    definition: [
      "Le <b>chef de manœuvre</b> est désigné avant le levage : il voit la charge et le conducteur, et il est <b>seul habilité à donner les signaux</b>.",
      "Les signaux conventionnels (bras, gestes) sont clairs et constants ; dès que le conducteur perd la charge de vue, il <b>arrête</b>.",
      "L'<b>arrêt d'urgence</b> peut être donné par n'importe qui dès qu'un doute apparaît : on ne reprend la manœuvre que le doute levé."
    ]
  },
  {
    id: "lv-balisage", label: "balisage", scope: ["levage", "pemp", "chariot", "grue"], title: "Balisage de la zone de levage", figure: "eg-balisage",
    definition: [
      "Le <b>balisage</b> matérialise la zone de danger pendant une manœuvre : barrières, ruban, panneaux, signaux lumineux ou sonores.",
      "Il interdit l'accès aux personnes non concernées et s'applique pendant <b>toute la durée du levage ou du déplacement</b>.",
      "À la fin de l'opération, le balisage est levé : une zone interdite qui ne sert plus devient un faux repère pour tout le monde."
    ]
  },
  {
    id: "lv-verification", label: "vérification", scope: ["levage", "pemp", "chariot", "grue"], title: "Vérifications journalières et périodiques", figure: "eg-verif",
    definition: [
      "La <b>vérification journalière</b> est faite par l'opérateur à chaque prise de poste : visuelle et fonctionnelle, notée sur une fiche signée.",
      "La <b>vérification périodique</b> est faite par un organisme compétent : examen général périodique daté, et vérification d'adéquation à l'opération prévue.",
      "Un défaut constaté = machine ou accessoire <b>immobilisé</b> jusqu'à intervention, même s'il semble encore fonctionner."
    ]
  },
  {
    id: "lv-caces", label: "CACES", scope: ["levage", "pemp", "chariot", "grue"], title: "CACES — certificat d'aptitude (Cnam)", figure: "eg-caces",
    definition: [
      "Le <b>CACES</b> (Certificat d'Aptitude à la Conduite En Sécurité) est délivré après un test <b>Cnam</b> : théorie + pratique, par référentiel et par catégorie (R486 PEMP, R489 chariots, R483 grues mobiles, R490 grues auxiliaires).",
      "Il <b>atteste d'une capacité</b>, il n'autorise pas la conduite à lui seul.",
      "Sa validité est de <b>5 ans</b> : au-delà, un recyclage est nécessaire."
    ]
  },
  {
    id: "lv-autorisation", label: "autorisation de conduite", scope: ["levage", "pemp", "chariot", "grue"], title: "Autorisation de conduite — délivrée par l'employeur", figure: "eg-caces",
    definition: [
      "L'<b>autorisation de conduite</b> est le document par lequel l'<b>employeur</b> autorise un opérateur à conduire un engin donné.",
      "Elle s'appuie sur : examen d'aptitude médicale, formation et CACES, et connaissance des lieux et des instructions.",
      "Un CACES sans autorisation ne permet pas de conduire : c'est l'employeur qui engage sa responsabilité."
    ]
  },
  {
    id: "lv-recyclage", label: "recyclage", scope: ["levage", "pemp", "chariot", "grue"], title: "Recyclage — validité de 5 ans", figure: "eg-caces",
    definition: [
      "Le <b>recyclage</b> est la formation de renouvellement du CACES, à passer <b>tous les 5 ans</b> (10 ans pour le R482 engins de chantier).",
      "Il combine remise à niveau théorique et pratique, puis nouveau test Cnam.",
      "Sans recyclage dans les délais, le certificat n'est plus valable : l'employeur retire l'autorisation de conduire."
    ]
  },
  {
    id: "lv-urgence", label: "arrêt d'urgence", scope: ["levage", "pemp", "chariot", "grue"], title: "Arrêt d'urgence — le doute stoppe tout", figure: "eg-chef",
    definition: [
      "L'<b>arrêt d'urgence</b> coupe immédiatement les mouvements de l'engin. Il est accessible depuis le poste de conduite et repérable par tous.",
      "Il se déclenche <b>dès qu'un doute apparaît</b> : personne au sol, comportement anormal, bruit, mouvement imprévu.",
      "On ne reprend le travail qu'une fois la cause identifiée et le doute levé — jamais « pour finir le geste »."
    ]
  },
  {
    id: "pm-pemp", label: "PEMP", scope: ["pemp"], title: "PEMP — Plateforme Élévatrice Mobile de Personnel", figure: "eg-pemp",
    definition: [
      "Une <b>PEMP</b> (nacelle) élève du personnel. <b>Catégorie A</b> : élévation verticale (mât). <b>Catégorie B</b> : bras articulé ou multidirectionnel.",
      "Le CACES <b>R486</b> distingue les catégories : un CACES B ne couvre pas une nacelle A, et la catégorie C concerne les utilisations hors production.",
      "Avant montée : sol reconnu, vérifications faites, harnais prêt, et on respecte la charge et la hauteur maximales du plateau."
    ]
  },
  {
    id: "pm-harnais", label: "harnais", scope: ["pemp"], title: "Harnais anti-chute en nacelle", figure: "eg-harnais",
    definition: [
      "En <b>PEMP</b>, le harnais anti-chute se porte ajusté, avec une <b>longe</b> munie d'un absorbeur, accrochée au <b>point d'ancrage</b> dédié du plateau.",
      "Il ne remplace pas le garde-corps : il protège si la personne est éjectée ou si le plateau bascule.",
      "Interdit : monter sur le garde-corps, se pencher au-delà, ou s'ancrer à la structure extérieure ou à un point voisin."
    ]
  },
  {
    id: "pm-longe", label: "longe", scope: ["pemp"], title: "Longe et absorbeur de choc", figure: "eg-harnais",
    definition: [
      "La <b>longe</b> relie le harnais au point d'ancrage. Avec <b>absorbeur de choc</b>, elle limite la force subie par le corps en cas de chute.",
      "Elle reste courte : une longe tendue au maximum augmente la hauteur de chute et le choc subi.",
      "Elle se contrôle avant chaque usage : coutures, absorbeur, mousqueton — et on n'improvise jamais une longe anti-chute."
    ]
  },
  {
    id: "pm-ancrage", label: "ancrage", scope: ["pemp"], title: "Ancrage — le point constructeur du plateau", figure: "eg-harnais",
    definition: [
      "Un <b>ancrage</b> est un point prévu et calculé par le constructeur pour recevoir une longe anti-chute.",
      "En nacelle : uniquement le <b>point dédié du plateau</b> — jamais la structure extérieure, jamais un point voisin, jamais le garde-corps.",
      "Au sol (toiture, échafaudage), l'ancrage doit être au-dessus du point de travail autant que possible, et noté dans le plan de prévention."
    ]
  },
  {
    id: "pm-vent", label: "vent", scope: ["pemp", "grue"], title: "Vent — limite constructeur", figure: "eg-vent",
    definition: [
      "Le <b>vent</b> limite l'utilisation des PEMP et des grues : chaque constructeur fixe une <b>vitesse maximale d'utilisation</b> dans la notice.",
      "On relève la vitesse avant et pendant le travail (anémomètre) ; au-delà de la limite : arrêt, plateau baissé ou flèche repliée.",
      "La charge elle-même prend au vent : une charge légère et grande (bâche, panneau) devient dangereuse bien avant la limite machine."
    ]
  },
  {
    id: "ch-fourches", label: "fourches", scope: ["chariot"], title: "Fourches — charge centrée et contre le mât", figure: "eg-chariot",
    definition: [
      "Les <b>fourches</b> portent la charge : elle doit être <b>centrée</b>, <b>plaquée contre le mât</b>, et jamais au-delà de la CMU du chariot.",
      "On ne prend jamais de passager debout sur les fourches, et on ne circule pas avec la charge levée plus haut que nécessaire.",
      "En fin de service : fourches <b>au sol</b>, mât vertical, frein serré."
    ]
  },
  {
    id: "ch-stabilite", label: "triangle de stabilité", scope: ["chariot"], title: "Triangle de stabilité du chariot", figure: "eg-stabilite",
    definition: [
      "Le chariot tient debout grâce à son <b>triangle de stabilité</b> : essieu avant + pivot arrière (roue virtuelle). Le <b>centre de gravité combiné</b> machine + charge doit rester à l'intérieur.",
      "Charge en <b>porte-à-faux</b>, surcharge, vitesse en virage ou pente : le CG sort du triangle et le chariot se renverse.",
      "D'où les réflexes : charge au plus près du mât, mât incliné en arrière en circulation, vitesse adaptée."
    ]
  },
  {
    id: "ch-pieton", label: "piéton", scope: ["chariot"], title: "Chariot et piétons — le piéton est prioritaire", figure: "eg-circulation",
    definition: [
      "Le <b>piéton</b> est prioritaire : face à un chariot, il passe, le chariot s'arrête.",
      "Le conducteur <b>avertit avant de reculer</b> (klaxon) et à chaque visibilité coupée, circule à vitesse adaptée et garde la charge côté mât.",
      "L'idéal reste de <b>séparer les flux</b> : passages piétons matérialisés, miroirs aux angles, et interdiction absolue de circuler au-dessus des personnes."
    ]
  },
  {
    id: "ch-transpalette", label: "transpalette", scope: ["chariot"], title: "Transpalette (catégorie 1A)", figure: "eg-chariot",
    definition: [
      "Le <b>transpalette</b> (catégorie 1A) soulève juste les fourches pour manutentionner au ras du sol, sur sols durs et plats.",
      "Même « petit », il reste un chariot : charge centrée, ≤ CMU, circulation maîtrisée, piétons respectés.",
      "Électrique, il se recharge dans une zone dédiée et ventilée, frein serré, hors des passages."
    ]
  },
  {
    id: "ch-gerbeur", label: "gerbeur", scope: ["chariot"], title: "Gerbeur — lever et gerber (1B)", figure: "eg-chariot",
    definition: [
      "Le <b>gerbeur</b> (catégorie 1B) lève la charge pour la ranger en hauteur ou gerber des palettes.",
      "Sa capacité chute avec la hauteur : la plaque de charge du chariot donne la <b>CMU</b> selon l'élévation.",
      "On gerbe sur sol plat, palette en état, sans personne dans l'axe de retombée de la charge."
    ]
  },
  {
    id: "gr-stabilisateur", label: "stabilisateur", scope: ["grue", "pemp"], title: "Stabilisateurs et plaques de répartition", figure: "eg-appuis",
    definition: [
      "Les <b>stabilisateurs</b> (vérins) posent la grue et la mettent de niveau : sortis à fond selon la notice, avec les <b>plaques</b> de répartition sous les patins.",
      "Les plaques répartissent la pression au sol : indispensables sur sol meuble, récent, ou après pluie.",
      "On reconnaît le sol avant d'installer : réseaux enterrés, regards, fosses, pentes — et on ne lève pas tant que l'installation n'est pas conforme."
    ]
  },
  {
    id: "gr-tables", label: "tables de charges", scope: ["grue"], title: "Tables de charges de la grue", figure: "eg-tables",
    definition: [
      "Les <b>tables de charges</b> du constructeur donnent la <b>CMU</b> selon le <b>rayon</b> (distance charge–axe) et la configuration de la flèche.",
      "Plus le rayon grandit, plus la CMU chute : la même grue qui lève 20 t près d'elle n'en lève que quelques tonnes en bout de flèche.",
      "La table est dans la cabine : on la consulte avant chaque levage, et le limiteur de charge n'est pas un outil de travail mais un dernier garde-fou."
    ]
  },
  {
    id: "gr-zone", label: "zone de danger", scope: ["grue"], title: "Zone de danger d'une grue", figure: "eg-balisage",
    definition: [
      "La <b>zone de danger</b> couvre le rayon de balancement de la charge : personne ne s'y tient pendant le levage, et elle est balisée.",
      "La charge ne passe jamais <b>au-dessus d'un poste occupé</b> ; la trajectoire est dégagée jusqu'au posé.",
      "Le risque principal est la chute de charge : la zone interdite n'est levée qu'une fois la charge posée et l'engin hors manœuvre."
    ]
  }
];

const HOTSPOTS = {
  "lv-cmu": [
    { label: "STRUCTURE / POTENCE", term: "lv-cmu" },
    { label: "Palan", term: "lv-palan" },
    { label: "Élingues", term: "lv-elingue" },
    { label: "CMU : Charge Maximale Utilisable", term: "lv-cmu" },
    { label: "Règle d'or", term: "lv-charge" }
  ],
  "lv-elingues": [
    { label: "angle fermé", term: "lv-brin" },
    { label: "angle ouvert", term: "lv-brin" },
    { label: "tension augmentée dans chaque brin", term: "lv-brin" },
    { label: "Chaque brin porte", term: "lv-brin" }
  ],
  "lv-accessoires": [
    { label: "Manille", term: "lv-manille" },
    { label: "Crochet", term: "lv-crochet" },
    { label: "Palan / treuil", term: "lv-palan" },
    { label: "Tout accessoire porte sa CMU", term: "lv-cmu" }
  ],
  "lv-plan": [
    { label: "ZONE DE LEVAGE BALISÉE", term: "lv-balisage" },
    { label: "personne sous la charge, jamais", term: "lv-charge" },
    { label: "centre de gravité", term: "lv-cg" },
    { label: "chef de manœuvre", term: "lv-chef" }
  ],
  "pemp-cat": [
    { label: "CATÉGORIE A", term: "pm-pemp" },
    { label: "CATÉGORIE B", term: "pm-pemp" },
    { label: "Un CACES B ne couvre PAS", term: "lv-caces" }
  ],
  "pemp-verif": [
    { label: "Fiche de contrôle journalier signée", term: "lv-verification" },
    { label: "Vérifications périodiques à jour", term: "lv-verification" },
    { label: "Harnais et ancrages présents", term: "pm-harnais" },
    { label: "Un défaut = nacelle immobilisée", term: "lv-verification" }
  ],
  "pemp-stabilite": [
    { label: "appuis déployés", term: "gr-stabilisateur" },
    { label: "Vent", term: "pm-vent" },
    { label: "plaques de répartition", term: "gr-stabilisateur" }
  ],
  "pemp-epi": [
    { label: "harnais + longe", term: "pm-harnais" },
    { label: "Ancrage", term: "pm-ancrage" },
    { label: "Longe avec absorbeur", term: "pm-longe" }
  ],
  "ch-cat": [
    { label: "transpalette et gerbeur", term: "ch-transpalette" },
    { label: "chariot tout-terrain à fourches", term: "ch-fourches" },
    { label: "conduite hors production", term: "lv-caces" },
    { label: "c'est l'employeur qui autorise la conduite", term: "lv-autorisation" }
  ],
  "ch-stabilite": [
    { label: "centre de gravité", term: "lv-cg" },
    { label: "triangle de stabilité", term: "ch-stabilite" },
    { label: "roue porteuse", term: "ch-stabilite" },
    { label: "Surcharge", term: "lv-cmu" }
  ],
  "ch-circulation": [
    { label: "piéton prioritaire", term: "ch-pieton" },
    { label: "Klaxon avant de reculer", term: "ch-pieton" },
    { label: "jamais de personne sur les fourches", term: "ch-fourches" },
    { label: "girouette allumée", term: "ch-pieton" }
  ],
  "ch-fin": [
    { label: "fourches au sol", term: "ch-fourches" },
    { label: "Anomalie signalée", term: "lv-verification" },
    { label: "Frein de parking serré", term: "ch-fourches" }
  ],
  "gr-ref": [
    { label: "stabilisateurs obligatoires", term: "gr-stabilisateur" },
    { label: "tables de charges constructeur", term: "gr-tables" },
    { label: "CMU", term: "lv-cmu" },
    { label: "grue auxiliaire", term: "gr-tables" }
  ],
  "gr-appuis": [
    { label: "Plaques sous vérins", term: "gr-stabilisateur" },
    { label: "Vent : limite constructeur", term: "pm-vent" },
    { label: "Tables de charge", term: "gr-tables" },
    { label: "Sol : plat, ferme, reconnu", term: "gr-stabilisateur" }
  ],
  "gr-charge": [
    { label: "chef de manœuvre", term: "lv-chef" },
    { label: "centre de gravité", term: "lv-cg" },
    { label: "élingage sous le CG", term: "lv-elingue" },
    { label: "Arrêt d'urgence", term: "lv-urgence" }
  ],
  "gr-zone": [
    { label: "ZONE DE DANGER", term: "gr-zone" },
    { label: "Balisage matériel de la zone", term: "lv-balisage" },
    { label: "jamais sous la charge", term: "lv-charge" },
    { label: "Un seul chef de manœuvre", term: "lv-chef" }
  ]
};
