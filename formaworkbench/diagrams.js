/* =====================================================================
   FormaWorkbench — Schémas SVG (partie 1)
   ===================================================================== */

const DIAGRAMS = {
  "ww-presentation": {
    caption: "Wireless Workbench : un seul logiciel gratuit pour piloter tout le parc HF Shure",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="13">
    <text x="320" y="36" text-anchor="middle" font-weight="bold" fill="#e8eaf0">Wireless Workbench — le poste de pilotage HF</text>
    <rect x="250" y="130" width="140" height="60" rx="10" fill="#0c2d3d" stroke="#38bdf8" stroke-width="2"/>
    <text x="320" y="155" text-anchor="middle" font-weight="bold" fill="#38bdf8">🖥 WWB</text>
    <text x="320" y="173" text-anchor="middle" font-size="10" fill="#9aa2b5">logiciel gratuit</text>
    <rect x="50" y="70" width="150" height="54" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="125" y="92" text-anchor="middle" font-size="11" fill="#e8eaf0">Inventaire</text>
    <text x="125" y="110" text-anchor="middle" font-size="10" fill="#9aa2b5">parc, n° de série</text>
    <rect x="440" y="70" width="150" height="54" rx="8" fill="#1f2432" stroke="#a855f7"/>
    <text x="515" y="92" text-anchor="middle" font-size="11" fill="#e8eaf0">Coordination RF</text>
    <text x="515" y="110" text-anchor="middle" font-size="10" fill="#9aa2b5">fréquences compatibles</text>
    <rect x="50" y="210" width="150" height="54" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="125" y="232" text-anchor="middle" font-size="11" fill="#e8eaf0">Monitoring</text>
    <text x="125" y="250" text-anchor="middle" font-size="10" fill="#9aa2b5">RF, audio, batteries</text>
    <rect x="440" y="210" width="150" height="54" rx="8" fill="#1f2432" stroke="#f59e0b"/>
    <text x="515" y="232" text-anchor="middle" font-size="11" fill="#e8eaf0">Show Mode</text>
    <text x="515" y="250" text-anchor="middle" font-size="10" fill="#9aa2b5">spectacle verrouillé</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="250" y1="145" x2="200" y2="110"/>
    <line x1="390" y1="145" x2="440" y2="110"/>
    <line x1="250" y1="175" x2="200" y2="210"/>
    <line x1="390" y1="175" x2="440" y2="210"/>
  </g>
  <text x="320" y="295" text-anchor="middle" font-size="11" fill="#9aa2b5">Un seul logiciel pour tout le parc HF du spectacle</text>
</svg>`
  },

  "ww-reseau": {
    caption: "WWB communique avec les appareils par le réseau Ethernet : un switch relie PC et récepteurs",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <text x="320" y="36" text-anchor="middle" font-weight="bold" fill="#e8eaf0">Tout passe par le réseau Ethernet</text>
    <rect x="40" y="60" width="140" height="60" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="110" y="85" text-anchor="middle" fill="#e8eaf0">💻 PC / Mac</text>
    <text x="110" y="103" text-anchor="middle" font-size="10" fill="#9aa2b5">WWB installé</text>
    <rect x="250" y="60" width="140" height="60" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
    <text x="320" y="85" text-anchor="middle" fill="#e8eaf0">🔀 Switch (PoE)</text>
    <text x="320" y="103" text-anchor="middle" font-size="10" fill="#9aa2b5">un port par appareil</text>
    <rect x="40" y="190" width="150" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="115" y="223" text-anchor="middle" fill="#e8eaf0">📻 Récepteur 1</text>
    <rect x="245" y="190" width="150" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="320" y="223" text-anchor="middle" fill="#e8eaf0">📻 Récepteur 2</text>
    <rect x="450" y="190" width="150" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="525" y="223" text-anchor="middle" fill="#e8eaf0">📻 Récepteur 3</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="180" y1="90" x2="250" y2="90"/>
    <line x1="285" y1="120" x2="115" y2="190"/>
    <line x1="320" y1="120" x2="320" y2="190"/>
    <line x1="355" y1="120" x2="525" y2="190"/>
  </g>
  <text x="320" y="285" text-anchor="middle" font-size="11" fill="#9aa2b5">Découverte automatique des appareils présents sur le réseau</text>
</svg>`
  },

  "ww-inventaire": {
    caption: "L'inventaire : un profil par appareil — modèle, n° de série, accès (bande), emplacement",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="320" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#e8eaf0">L'inventaire : un profil par appareil</text>
    <rect x="40" y="56" width="560" height="34" rx="6" fill="#0c2d3d" stroke="#2a3040"/>
    <text x="320" y="78" text-anchor="middle" fill="#38bdf8">Modèle · n° de série · accès (bande) · emplacement</text>
    <rect x="40" y="104" width="560" height="46" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="60" y="132" fill="#e8eaf0">📻 SLX-D4Q+ · 4 canaux</text>
    <text x="580" y="132" text-anchor="end" fill="#9aa2b5">régie</text>
    <rect x="40" y="162" width="560" height="46" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="60" y="190" fill="#e8eaf0">🎤 SLXD2/SM58 · 1 canal</text>
    <text x="580" y="190" text-anchor="end" fill="#9aa2b5">scène</text>
    <rect x="40" y="220" width="560" height="46" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="60" y="248" fill="#e8eaf0">🎧 P10T+ · 2 canaux</text>
    <text x="580" y="248" text-anchor="end" fill="#9aa2b5">retours</text>
    <text x="320" y="298" text-anchor="middle" font-size="11" fill="#9aa2b5">Chaque appareil ajouté devient un canal à coordonner</text>
  </g>
</svg>`
  },

  "ww-interface": {
    caption: "WWB s'organise en espaces de travail : chaque tâche a sa fenêtre et ses colonnes",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <text x="320" y="36" text-anchor="middle" font-weight="bold" fill="#e8eaf0">Une fenêtre par tâche : les espaces de travail</text>
    <rect x="40" y="56" width="560" height="200" rx="10" fill="#141824" stroke="#2a3040" stroke-width="2"/>
    <rect x="60" y="76" width="250" height="70" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="185" y="104" text-anchor="middle" font-weight="bold" fill="#38bdf8">Inventory</text>
    <text x="185" y="124" text-anchor="middle" font-size="10" fill="#9aa2b5">votre parc d'appareils</text>
    <rect x="330" y="76" width="250" height="70" rx="8" fill="#1f2432" stroke="#a855f7"/>
    <text x="455" y="104" text-anchor="middle" font-weight="bold" fill="#a855f7">Coordination</text>
    <text x="455" y="124" text-anchor="middle" font-size="10" fill="#9aa2b5">calcul des fréquences</text>
    <rect x="60" y="166" width="250" height="70" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="185" y="194" text-anchor="middle" font-weight="bold" fill="#22c55e">Monitor</text>
    <text x="185" y="214" text-anchor="middle" font-size="10" fill="#9aa2b5">suivi temps réel</text>
    <rect x="330" y="166" width="250" height="70" rx="8" fill="#1f2432" stroke="#f59e0b"/>
    <text x="455" y="194" text-anchor="middle" font-weight="bold" fill="#f59e0b">Show Modes</text>
    <text x="455" y="214" text-anchor="middle" font-size="10" fill="#9aa2b5">préparation / spectacle</text>
  </g>
  <text x="320" y="292" text-anchor="middle" font-size="11" fill="#9aa2b5">Chaque espace se compose à la demande : fenêtres, colonnes, filtres</text>
</svg>`
  }
};
