/* =====================================================================
   FormaCaces — Schémas techniques (partie 2 : chariots & grues)
   ===================================================================== */

Object.assign(DIAGRAMS, {

  "ch-cat": {
    caption: "CACES R489 : les catégories de chariots de manutention",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <rect x="20" y="30" width="190" height="52" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="115" y="50" text-anchor="middle" font-size="13" font-weight="bold" fill="#22c55e">1A / 1B</text>
    <text x="115" y="68" text-anchor="middle" fill="#e8eaf0">transpalette et gerbeur</text>
    <rect x="230" y="30" width="190" height="52" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="325" y="50" text-anchor="middle" font-size="13" font-weight="bold" fill="#22c55e">2A / 2B</text>
    <text x="325" y="68" text-anchor="middle" fill="#e8eaf0">charge en porte-à-faux</text>
    <rect x="440" y="30" width="180" height="52" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="530" y="50" text-anchor="middle" font-size="13" font-weight="bold" fill="#22c55e">3</text>
    <text x="530" y="68" text-anchor="middle" fill="#e8eaf0">plateau (hauteur ≤ 1,2 m)</text>
    <rect x="20" y="100" width="190" height="52" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="115" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">4</text>
    <text x="115" y="138" text-anchor="middle" fill="#e8eaf0">chariot à flèche (porte-moyeu)</text>
    <rect x="230" y="100" width="190" height="52" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="325" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">5</text>
    <text x="325" y="138" text-anchor="middle" fill="#e8eaf0">chariot tout-terrain à fourches</text>
    <rect x="440" y="100" width="180" height="52" rx="8" fill="#1f2432" stroke="#9aa2b5" stroke-width="2"/>
    <text x="530" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="#9aa2b5">7</text>
    <text x="530" y="138" text-anchor="middle" fill="#e8eaf0">conduite hors production</text>
  </g>
  <rect x="60" y="180" width="520" height="110" rx="10" fill="#181c26" stroke="#2a3040"/>
  <text x="320" y="210" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">À retenir</text>
  <text x="80" y="235" fill="#f59e0b">• Un CACES ne couvre qu'une catégorie : le 5 (tout-terrain) n'ouvre pas les autres</text>
  <text x="80" y="258" fill="#e8eaf0">• Le CACES atteste de la capacité : c'est l'employeur qui autorise la conduite</text>
  <text x="80" y="281" fill="#38bdf8">• Chaque catégorie = formation théorique + pratique + test Cnam</text>
</svg>`
  },

  "ch-stabilite": {
    caption: "Stabilité du chariot : le porte-à-faux décolle l'avant et charge le centre de gravité",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="250" x2="600" y2="250" stroke="#2a3040" stroke-width="3"/>
  <rect x="120" y="160" width="120" height="90" rx="6" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="180" y="185" text-anchor="middle" font-size="11" font-weight="bold" fill="#22c55e">CHARIOT</text>
  <circle cx="150" cy="262" r="12" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <circle cx="210" cy="262" r="12" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <circle cx="180" cy="205" r="4" fill="#f59e0b"/>
  <text x="180" y="145" text-anchor="middle" font-size="10" fill="#f59e0b">centre de gravité</text>
  <line x1="240" y1="170" x2="380" y2="170" stroke="#e8eaf0" stroke-width="5"/>
  <rect x="380" y="110" width="90" height="60" rx="4" fill="#181c26" stroke="#38bdf8" stroke-width="2"/>
  <text x="425" y="145" text-anchor="middle" font-size="11" fill="#38bdf8">charge 📦</text>
  <text x="425" y="163" text-anchor="middle" font-size="10" fill="#9aa2b5">≤ CMU</text>
  <line x1="240" y1="200" x2="240" y2="250" stroke="#e8eaf0" stroke-width="4"/>
  <circle cx="240" cy="262" r="12" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <text x="310" y="230" text-anchor="middle" font-size="10" fill="#e8eaf0">roue porteuse</text>
  <g font-size="11">
    <rect x="500" y="110" width="120" height="56" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="560" y="132" text-anchor="middle" font-weight="bold" fill="#e8eaf0">4ᵉ roue</text>
    <text x="560" y="150" text-anchor="middle" fill="#9aa2b5">virtuelle du</text>
    <text x="560" y="164" text-anchor="middle" fill="#9aa2b5">triangle de stabilité</text>
  </g>
  <rect x="60" y="285" width="520" height="28" rx="6" fill="#181c26" stroke="#ef4444"/>
  <text x="320" y="304" text-anchor="middle" font-size="11" fill="#ef4444">⚠ Surcharge, charge mal placée, vitesse en virage ou pente : basculement — la charge au plus près du mât</text>
</svg>`
  },

  "ch-circulation": {
    caption: "Circuler en chariot : piétons d'abord, klaxon et visibilité avant chaque recul",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="200" x2="600" y2="200" stroke="#2a3040" stroke-width="3"/>
  <rect x="100" y="150" width="110" height="50" rx="6" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="155" y="172" text-anchor="middle" font-size="11" fill="#22c55e">chariot 🚜</text>
  <text x="155" y="188" text-anchor="middle" font-size="9" fill="#9aa2b5">girouette allumée</text>
  <circle cx="300" cy="170" r="14" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="300" y="175" text-anchor="middle" font-size="10" fill="#f59e0b">🚶</text>
  <text x="300" y="215" text-anchor="middle" font-size="10" fill="#f59e0b">piéton prioritaire</text>
  <line x1="230" y1="165" x2="270" y2="168" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arr)"/>
  <defs>
    <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <g font-size="11">
    <rect x="400" y="40" width="220" height="44" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="510" y="60" text-anchor="middle" fill="#f59e0b">🔊 Klaxon avant de reculer</text>
    <text x="510" y="76" text-anchor="middle" fill="#9aa2b5">et si la visibilité est coupée</text>
    <rect x="400" y="96" width="220" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="510" y="116" text-anchor="middle" fill="#e8eaf0">Recul = marche arrière</text>
    <text x="510" y="132" text-anchor="middle" fill="#9aa2b5">regarder par la fenêtre arrière</text>
    <rect x="400" y="152" width="220" height="44" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="510" y="172" text-anchor="middle" fill="#e8eaf0">Vitesse adaptée, virages au pas</text>
    <text x="510" y="188" text-anchor="middle" fill="#9aa2b5">chargé, en pente : prudence</text>
    <rect x="400" y="208" width="220" height="44" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="510" y="228" text-anchor="middle" fill="#ef4444">Jamais de passager</text>
    <text x="510" y="244" text-anchor="middle" fill="#9aa2b5">jamais de personne sur les fourches</text>
  </g>
  <rect x="60" y="272" width="520" height="30" rx="6" fill="#181c26" stroke="#2a3040"/>
  <text x="320" y="292" text-anchor="middle" font-size="11" fill="#e8eaf0">Le conducteur garde toujours la charge côté mât, jamais au-dessus des personnes</text>
</svg>`
  },

  "ch-fin": {
    caption: "Fin de service : chariot immobilisé, fourches au sol, frein serré",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="60" y1="240" x2="380" y2="240" stroke="#2a3040" stroke-width="3"/>
  <rect x="130" y="150" width="130" height="90" rx="6" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="195" y="178" text-anchor="middle" font-size="12" font-weight="bold" fill="#22c55e">CHARIOT</text>
  <line x1="150" y1="150" x2="150" y2="240" stroke="#e8eaf0" stroke-width="5"/>
  <text x="150" y="262" text-anchor="middle" font-size="10" fill="#22c55e">fourches au sol ✔</text>
  <circle cx="165" cy="252" r="11" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <circle cx="230" cy="252" r="11" fill="#141824" stroke="#e8eaf0" stroke-width="2"/>
  <g font-size="12">
    <rect x="420" y="40" width="200" height="52" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="520" y="62" text-anchor="middle" font-weight="bold" fill="#22c55e">✔ Frein de parking serré</text>
    <text x="520" y="80" text-anchor="middle" fill="#9aa2b5">mât vertical, charge baissée</text>
    <rect x="420" y="104" width="200" height="52" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="520" y="126" text-anchor="middle" font-weight="bold" fill="#f59e0b">🔑 Clé retirée, contact coupé</text>
    <text x="520" y="144" text-anchor="middle" fill="#9aa2b5">pour chariot électrique : chargeur</text>
    <rect x="420" y="168" width="200" height="52" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="520" y="186" text-anchor="middle" font-weight="bold" fill="#e8eaf0">📋 Anomalie signalée</text>
    <text x="520" y="204" text-anchor="middle" fill="#9aa2b5">défaut noté avant de</text>
  <text x="520" y="219" text-anchor="middle" fill="#9aa2b5">quitter la machine</text>
    <rect x="420" y="232" width="200" height="52" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="520" y="254" text-anchor="middle" font-weight="bold" fill="#ef4444">✘ Stationnement hors passage</text>
    <text x="520" y="272" text-anchor="middle" fill="#9aa2b5" font-size="11.6">ni devant issue, extincteur ou tableau</text>
  </g>
  <text x="320" y="300" text-anchor="middle" font-size="11" fill="#e8eaf0">Un chariot garé n'est plus une machine en service : il doit être neutre pour tous</text>
</svg>`
  },

  "gr-ref": {
    caption: "Grues : R483 (mobiles A treillis / B télescopique) et R490 (grue auxiliaire de camion)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="30" y="40" width="280" height="180" rx="10" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="170" y="66" text-anchor="middle" font-size="13" font-weight="bold" fill="#ef4444">R483 — GRUES MOBILES</text>
  <line x1="70" y1="220" x2="100" y2="90" stroke="#e8eaf0" stroke-width="4"/>
  <line x1="100" y1="90" x2="240" y2="70" stroke="#e8eaf0" stroke-width="4"/>
  <line x1="240" y1="70" x2="240" y2="110" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="225" y="110" width="30" height="24" fill="#181c26" stroke="#38bdf8" stroke-width="2"/>
  <text x="240" y="127" text-anchor="middle" font-size="9" fill="#38bdf8">CMU</text>
  <line x1="130" y1="100" x2="270" y2="84" stroke="#9aa2b5" stroke-width="6" stroke-dasharray="6 3"/>
  <text x="170" y="120" text-anchor="middle" font-size="10" fill="#9aa2b5">Cat. A : flèche treillis</text>
  <text x="170" y="136" text-anchor="middle" font-size="10" fill="#9aa2b5">Cat. B : flèche télescopique</text>
  <text x="170" y="170" text-anchor="middle" font-size="10" fill="#e8eaf0">stabilisateurs obligatoires</text>
  <text x="170" y="188" text-anchor="middle" font-size="10" fill="#e8eaf0">tables de charges constructeur</text>
  <rect x="330" y="40" width="280" height="180" rx="10" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="470" y="66" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">R490 — GRUE AUXILIAIRE</text>
  <rect x="360" y="150" width="220" height="60" rx="6" fill="#181c26" stroke="#2a3040"/>
  <text x="470" y="185" text-anchor="middle" font-size="11" fill="#e8eaf0">CAMION 🚚</text>
  <line x1="470" y1="150" x2="470" y2="110" stroke="#e8eaf0" stroke-width="4"/>
  <line x1="470" y1="110" x2="560" y2="95" stroke="#e8eaf0" stroke-width="3"/>
  <text x="515" y="88" text-anchor="middle" font-size="10" fill="#9aa2b5">bras pliable</text>
  <text x="478" y="128" font-size="10" fill="#e8eaf0">montée sur véhicule :</text>
  <text x="478" y="143" font-size="10" fill="#9aa2b5">charge utile du camion</text>
  <rect x="60" y="252" width="520" height="46" rx="8" fill="#181c26" stroke="#2a3040"/>
  <text x="320" y="272" text-anchor="middle" font-size="11" fill="#e8eaf0">Une catégorie R483 ≠ R490 : chaque référentiel a sa formation et son test Cnam</text>
  <text x="320" y="290" text-anchor="middle" font-size="10" fill="#9aa2b5">et la conduite reste autorisée par l'employeur (autorisation de conduite)</text>
</svg>`
  },

  "gr-appuis": {
    caption: "Grue mobile : appuis déployés, plaques de répartition et respect de la limite de vent",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="40" y1="240" x2="600" y2="240" stroke="#2a3040" stroke-width="3"/>
  <rect x="220" y="150" width="200" height="90" rx="8" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="320" y="185" text-anchor="middle" font-size="13" font-weight="bold" fill="#ef4444">GRUE 🏗️</text>
  <text x="320" y="205" text-anchor="middle" font-size="10" fill="#9aa2b5">tourelle orientable</text>
  <line x1="250" y1="240" x2="250" y2="220" stroke="#e8eaf0" stroke-width="6"/>
  <line x1="390" y1="240" x2="390" y2="220" stroke="#e8eaf0" stroke-width="6"/>
  <rect x="200" y="248" width="100" height="16" fill="#14532d" stroke="#22c55e"/>
  <rect x="340" y="248" width="100" height="16" fill="#14532d" stroke="#22c55e"/>
  <text x="250" y="285" text-anchor="middle" font-size="10" fill="#22c55e">✔ stabilisateur + plaque</text>
  <text x="390" y="285" text-anchor="middle" font-size="10" fill="#22c55e">✔ stabilisateur + plaque</text>
  <g font-size="11">
    <rect x="440" y="50" width="180" height="56" rx="8" fill="#181c26" stroke="#38bdf8"/>
    <text x="530" y="72" text-anchor="middle" fill="#38bdf8">Plaques sous vérins</text>
    <text x="530" y="90" text-anchor="middle" fill="#9aa2b5">répartition de la pression au sol</text>
    <rect x="440" y="118" width="180" height="56" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="530" y="140" text-anchor="middle" fill="#f59e0b">⚠ Sol : plat, ferme, reconnu</text>
    <text x="530" y="158" text-anchor="middle" fill="#9aa2b5">regard, regard technique, réseaux</text>
    <rect x="440" y="178" width="180" height="60" rx="8" fill="#181c26" stroke="#ef4444"/>
    <text x="530" y="200" text-anchor="middle" fill="#ef4444">💨 Vent : limite constructeur</text>
    <text x="530" y="218" text-anchor="middle" fill="#9aa2b5">au-delà : arrêt et</text>
  <text x="530" y="234" text-anchor="middle" fill="#9aa2b5">repli de la flèche</text>
  </g>
  <text x="200" y="90" text-anchor="middle" font-size="11" fill="#e8eaf0">Tables de charge : CMU selon rayon et angle — jamais dépassée</text>
</svg>`
  },

  "gr-charge": {
    caption: "Élingage et manœuvre : centre de gravité connu, chef de manœuvre, signaux clairs",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="120" y1="50" x2="280" y2="50" stroke="#2a3040" stroke-width="2"/>
  <text x="200" y="40" text-anchor="middle" font-size="11" fill="#9aa2b5">crochet de grue</text>
  <line x1="160" y1="50" x2="200" y2="120" stroke="#38bdf8" stroke-width="3"/>
  <line x1="240" y1="50" x2="200" y2="120" stroke="#38bdf8" stroke-width="3"/>
  <rect x="140" y="120" width="120" height="70" rx="4" fill="#181c26" stroke="#e8eaf0" stroke-width="2"/>
  <circle cx="200" cy="155" r="5" fill="#f59e0b"/>
  <text x="200" y="145" text-anchor="middle" font-size="10" fill="#f59e0b">centre de gravité</text>
  <text x="200" y="172" text-anchor="middle" font-size="10" fill="#9aa2b5">charge connue 📦</text>
  <text x="200" y="215" text-anchor="middle" font-size="10" fill="#e8eaf0">élingage sous le CG, jamais sur une arête</text>
  <g font-size="11">
    <rect x="340" y="60" width="270" height="48" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="475" y="80" text-anchor="middle" fill="#e8eaf0">Un chef de manœuvre désigné</text>
    <text x="475" y="98" text-anchor="middle" fill="#9aa2b5">seul habilité à</text>
  <text x="475" y="114" text-anchor="middle" fill="#9aa2b5">donner les signaux</text>
    <rect x="340" y="120" width="270" height="48" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="475" y="140" fill="#e8eaf0" font-size="10.1">Signaux conventionnels clairs</text>
    <text x="475" y="158" fill="#9aa2b5">mouvement stoppé</text>
  <text x="475" y="174" fill="#9aa2b5">dès la perte de vue</text>
    <rect x="340" y="180" width="270" height="48" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="475" y="200" fill="#22c55e" font-size="8.2">Essai à faible hauteur avant de lever</text>
    <text x="475" y="218" fill="#9aa2b5">équilibre, freins,</text>
  <text x="475" y="234" fill="#9aa2b5">affaissement vérifiés</text>
    <rect x="340" y="240" width="270" height="48" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="475" y="260" text-anchor="middle" fill="#f59e0b" font-size="8.2">⚠ Arrêt d'urgence si un doute apparaît</text>
    <text x="475" y="278" fill="#9aa2b5">on ne reprend</text>
  <text x="475" y="294" fill="#9aa2b5">que le doute levé</text>
  </g>
</svg>`
  },

  "gr-zone": {
    caption: "Zone de danger : rayon de balancement interdit à toute personne pendant le levage",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <circle cx="320" cy="140" r="90" fill="#141824" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="320" y="154" text-anchor="middle" font-size="11" font-weight="bold" fill="#ef4444">ZONE DE DANGER</text>
  <text x="320" y="172" text-anchor="middle" font-size="10" fill="#ef4444">rayon de la charge suspendue</text>
  <line x1="320" y1="40" x2="320" y2="110" stroke="#e8eaf0" stroke-width="3"/>
  <rect x="290" y="110" width="60" height="30" fill="#181c26" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="130" text-anchor="middle" font-size="9" fill="#38bdf8">charge</text>
  <circle cx="200" cy="250" r="12" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="200" y="255" text-anchor="middle" font-size="10" fill="#ef4444">🚶</text>
  <line x1="212" y1="242" x2="238" y2="216" stroke="#ef4444" stroke-width="2"/>
  <line x1="238" y1="216" x2="260" y2="196" stroke="#ef4444" stroke-width="3"/>
  <text x="200" y="285" text-anchor="middle" font-size="10" fill="#ef4444">✘ jamais sous la charge</text>
  <g font-size="11">
    <rect x="430" y="70" width="190" height="48" rx="8" fill="#181c26" stroke="#f59e0b"/>
    <text x="525" y="90" text-anchor="middle" fill="#f59e0b">Balisage matériel de la zone</text>
    <text x="525" y="108" text-anchor="middle" fill="#9aa2b5">et interdiction d'accès</text>
  <text x="525" y="124" text-anchor="middle" fill="#9aa2b5">pendant le levage</text>
    <rect x="430" y="130" width="190" height="48" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="525" y="150" text-anchor="middle" fill="#e8eaf0">Passages au-dessus des têtes</text>
    <text x="525" y="168" text-anchor="middle" fill="#9aa2b5">jamais au-dessus d'un poste occupé</text>
    <rect x="430" y="190" width="190" height="48" rx="8" fill="#181c26" stroke="#22c55e"/>
    <text x="525" y="210" text-anchor="middle" fill="#22c55e">✔ Un seul chef de manœuvre</text>
    <text x="525" y="228" text-anchor="middle" fill="#9aa2b5">et une trajectoire</text>
  <text x="525" y="244" text-anchor="middle" fill="#9aa2b5">dégagée jusqu'au posé</text>
  </g>
  <text x="320" y="305" text-anchor="middle" font-size="11" fill="#e8eaf0">Le risque principal du levage : la chute de charge — la zone en interdit l'accès, sans exception</text>
</svg>`
  }

});
