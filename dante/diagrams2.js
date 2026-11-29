/* =====================================================================
   DantePrep — Illustrations SVG des fiches
   Partie 2 : Niveau 3 + Parcours de certification
   ===================================================================== */

Object.assign(DIAGRAMS, {

  "d3-ptp": {
    caption: "PTP : le grand maître est élu, chaque esclave se synchronise en mesurant l'offset ; deux profils coexistent (v1 Brooklyn / v2 Ultimo & Brooklyn3)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="220" y="30" width="200" height="56" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="320" y="53" text-anchor="middle" font-size="14" font-weight="bold" fill="#22c55e">GRAND MAÎTRE PTP</text>
  <text x="320" y="66" text-anchor="middle" font-size="10.5" fill="#9aa2b5">Élu (plus petite priorité + UUID)</text>
  <text x="320" y="80" text-anchor="middle" font-size="10.5" fill="#9aa2b5">ou forcé via Preferred Master</text>
  <g font-size="12" text-anchor="middle">
    <rect x="60" y="180" width="150" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="135" y="210" fill="#e8eaf0">Console (esclave)</text>
    <rect x="245" y="180" width="150" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="320" y="210" fill="#e8eaf0">Ampli Dante (esclave)</text>
    <rect x="430" y="180" width="150" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="505" y="200" fill="#e8eaf0">Stagebox</text>
    <text x="505" y="218" fill="#fca5a5">Preferred Master ✔</text>
  </g>
  <g stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4">
    <line x1="135" y1="180" x2="270" y2="86"/>
    <line x1="320" y1="180" x2="320" y2="86"/>
    <line x1="505" y1="180" x2="370" y2="86"/>
  </g>
  <rect x="40" y="110" width="140" height="52" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="50" y="130" font-weight="bold" fill="#e8eaf0">Synchronisation</text>
    <text x="50" y="148">Offset mesuré ≈ 1 µs</text>
  </g>
  <rect x="460" y="110" width="140" height="52" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="470" y="130" font-weight="bold" fill="#e8eaf0">Règle d'or</text>
    <text x="470" y="148">UN SEUL leader par réseau</text>
  </g>
  <g font-size="12">
    <rect x="40" y="252" width="270" height="52" rx="8" fill="#181c26" stroke="#38bdf8"/>
    <text x="50" y="272" font-weight="bold" fill="#38bdf8">PTP v1 (IEEE 1588-2002)</text>
    <text x="50" y="292" fill="#9aa2b5">Périphériques Brooklyn (Dante origine)</text>
    <rect x="330" y="252" width="270" height="62" rx="8" fill="#181c26" stroke="#a855f7"/>
    <text x="340" y="272" font-weight="bold" fill="#a855f7">PTP v2 (IEEE 1588-2008)</text>
    <text x="340" y="292" fill="#9aa2b5">Ultimo &amp; Brooklyn3 — v1</text>
  <text x="340" y="308" fill="#9aa2b5">et v2 ne se mélangent pas</text>
  </g>
</svg>`
  },

  "d3-subnets": {
    caption: "Dante reste sur un sous-réseau ; pour franchir des sous-réseaux : routage unicast (pas de multicast ni de découverte mDNS à travers) ou domaines DDM",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="30" y="40" width="250" height="150" rx="10" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="155" y="62" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">Sous-réseau A — 192.168.1.x</text>
  <g font-size="11" text-anchor="middle">
    <rect x="55" y="90" width="90" height="36" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="100" y="113" fill="#e8eaf0">Console</text>
    <rect x="165" y="90" width="90" height="36" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="210" y="113" fill="#e8eaf0">Stagebox</text>
    <text x="155" y="158" fill="#9aa2b5">Multicast + mDNS ✔ (local)</text>
    <text x="155" y="176" fill="#9aa2b5">Horloge PTP locale ✔</text>
  </g>
  <rect x="360" y="40" width="250" height="150" rx="10" fill="#181c26" stroke="#f97316" stroke-width="1.5"/>
  <text x="485" y="62" text-anchor="middle" font-size="13" font-weight="bold" fill="#f97316">Sous-réseau B — 192.168.2.x</text>
  <g font-size="11" text-anchor="middle">
    <rect x="385" y="90" width="90" height="36" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="430" y="113" fill="#e8eaf0">Amplis</text>
    <rect x="495" y="90" width="90" height="36" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="540" y="113" fill="#e8eaf0">Enceintes DSP</text>
    <text x="485" y="158" fill="#9aa2b5" font-size="10.6">Multicast + mDNS ✔ (local)</text>
    <text x="485" y="176" fill="#9aa2b5">Horloge PTP locale ✔</text>
  </g>
  <rect x="285" y="95" width="70" height="40" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="320" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="#22c55e">ROUTEUR</text>
  <text x="320" y="128" text-anchor="middle" font-size="10" fill="#9aa2b5">L3</text>
  <line x1="280" y1="115" x2="285" y2="115" stroke="#22c55e" stroke-width="2"/>
  <line x1="355" y1="115" x2="360" y2="115" stroke="#22c55e" stroke-width="2"/>
  <g font-size="11">
    <text x="40" y="225" font-weight="bold" fill="#e8eaf0">À travers le routeur :</text>
    <text x="40" y="245" fill="#22c55e">✔ Flux UNICAST routés (abonnements point à point)</text>
    <text x="40" y="263" fill="#9aa2b5">— Découverte : adresses IP saisies manuellement (pas de mDNS à travers)</text>
    <text x="40" y="281" fill="#ef4444">✘ Multicast : ne traverse pas (sauf configuration IGMP/PIM très soignée)</text>
    <text x="40" y="299" fill="#ef4444">✘ Horloge : chaque sous-réseau élit son propre maître (dérive entre zones)</text>
  </g>
  <rect x="400" y="225" width="210" height="74" rx="8" fill="#181c26" stroke="#f59e0b"/>
  <text x="410" y="247" font-size="12" font-weight="bold" fill="#f59e0b">Solution propre : DDM</text>
  <text x="410" y="266" font-size="11" fill="#9aa2b5">Le Dante Domain Manager gère</text>
  <text x="410" y="283" font-size="11" fill="#9aa2b5">plusieurs sous-réseaux et unifie</text>
  <text x="410" y="298" font-size="11" fill="#9aa2b5">le contrôle et l'horloge par domaine</text>
</svg>`
  },

  "d3-ddm": {
    caption: "Dante Domain Manager : les appareils s'enregistrent dans des domaines ; l'accès est contrôlé par rôles utilisateurs (admin, concepteur, opérateur…)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="235" y="25" width="170" height="55" rx="10" fill="#1f2432" stroke="#f97316" stroke-width="2"/>
  <text x="320" y="47" text-anchor="middle" font-size="14" font-weight="bold" fill="#f97316">SERVEUR DDM</text>
  <text x="320" y="66" text-anchor="middle" font-size="10" fill="#9aa2b5">Serveur Linux / VM / cloud (DDM-C)</text>
  <g font-size="11" text-anchor="middle">
    <rect x="40" y="120" width="170" height="60" rx="8" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="125" y="142" font-weight="bold" fill="#38bdf8">Domaine « Théâtre »</text>
    <text x="125" y="160" fill="#9aa2b5">Console, stagebox, amplis</text>
    <text x="125" y="174" fill="#9aa2b5">Horloge unifiée du domaine</text>
    <rect x="430" y="120" width="170" height="60" rx="8" fill="#181c26" stroke="#a855f7" stroke-width="1.5"/>
    <text x="515" y="142" font-weight="bold" fill="#a855f7">Domaine « Studio »</text>
    <text x="515" y="158" fill="#9aa2b5">Interface audio, DVS</text>
    <text x="515" y="176" fill="#9aa2b5">Politiques distinctes</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="270" y1="80" x2="125" y2="120"/>
    <line x1="370" y1="80" x2="515" y2="120"/>
  </g>
  <text x="320" y="98" text-anchor="middle" font-size="11" fill="#9aa2b5">Enrôlement des appareils</text>
  <text x="320" y="114" text-anchor="middle" font-size="11" fill="#9aa2b5">(authentification + certificat)</text>
  <g font-size="11">
    <rect x="40" y="215" width="560" height="85" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="55" y="238" font-weight="bold" fill="#e8eaf0">Rôles utilisateurs (contrôle d'accès par domaine)</text>
    <g fill="#9aa2b5">
      <text x="55" y="260">• Admin : tout gérer (domaines, appareils, utilisateurs, journalisation)</text>
      <text x="55" y="277">• Concepteur : configurer le routage audio et les paramètres</text>
      <text x="55" y="294">• Opérateur : utiliser Dante Controller en lecture / exploitation uniquement</text>
    </g>
  </g>
</svg>`
  },

  "d3-cloud": {
    caption: "Dante Director (cloud) supervise un parc complet ; la Managed API permet l'automatisation par scripts et intégrations tierces",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="220" y="25" width="200" height="55" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="320" y="47" text-anchor="middle" font-size="14" font-weight="bold" fill="#22c55e">☁ DANTE DIRECTOR</text>
  <text x="320" y="66" text-anchor="middle" font-size="10" fill="#9aa2b5">Cloud Audinate — gestion à distance</text>
  <g font-size="11" text-anchor="middle">
    <rect x="40" y="120" width="160" height="58" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="120" y="142" fill="#e8eaf0">🏪 Site 1 — Théâtre</text>
    <text x="120" y="160" fill="#9aa2b5">DDM local ou appareils</text>
    <rect x="240" y="120" width="160" height="58" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="320" y="142" fill="#e8eaf0">⛪ Site 2 — Église</text>
    <text x="320" y="160" fill="#9aa2b5">Inventaire + santé</text>
    <rect x="440" y="120" width="160" height="58" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="520" y="142" fill="#e8eaf0">🏢 Site 3 — Studios</text>
    <text x="520" y="160" fill="#9aa2b5">Alertes +</text>
  <text x="520" y="176" fill="#9aa2b5">mises à jour</text>
  </g>
  <g stroke="#22c55e" stroke-width="1.5" stroke-dasharray="5 4">
    <line x1="120" y1="120" x2="270" y2="80"/>
    <line x1="320" y1="120" x2="320" y2="80"/>
    <line x1="520" y1="120" x2="370" y2="80"/>
  </g>
  <rect x="40" y="215" width="270" height="85" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="55" y="238" font-weight="bold" fill="#e8eaf0">Dante Director apporte</text>
    <text x="55" y="258">• Inventaire centralisé du parc Dante</text>
    <text x="55" y="275">• Surveillance, alertes, mises à jour</text>
    <text x="55" y="292">• Gestion multi-sites sans VPN</text>
  </g>
  <rect x="330" y="215" width="270" height="85" rx="8" fill="#181c26" stroke="#f59e0b"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="345" y="238" font-weight="bold" fill="#f59e0b">Managed API (Dante API)</text>
    <text x="345" y="258">• API REST / événements pour piloter le parc</text>
    <text x="345" y="275" font-size="10.2">• Automatisation : scripts, réservations, monitoring</text>
    <text x="345" y="292">• Intégration avec les systèmes</text>
  <text x="345" y="308">de contrôle du bâtiment</text>
  </g>
</svg>`
  },

  "d3-aes67": {
    caption: "Interopérabilité audio sur IP : Dante (propriétaire) dialogue avec AES67 (interops) et SSE ST 2110 (broadcast) selon des modes de compatibilité",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="180" height="70" rx="10" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="130" y="68" text-anchor="middle" font-size="14" font-weight="bold" fill="#38bdf8">DANTE</text>
  <text x="130" y="88" text-anchor="middle" font-size="11" fill="#9aa2b5">Le plus répandu (live, install)</text>
  <rect x="230" y="125" width="180" height="70" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="320" y="153" text-anchor="middle" font-size="14" font-weight="bold" fill="#22c55e">AES67</text>
  <text x="320" y="173" text-anchor="middle" font-size="11" fill="#9aa2b5">Norme d'interopérabilité AoIP</text>
  <rect x="420" y="210" width="180" height="70" rx="10" fill="#1f2432" stroke="#f97316" stroke-width="2"/>
  <text x="510" y="238" text-anchor="middle" font-size="13" font-weight="bold" fill="#f97316">SMPTE ST 2110</text>
  <text x="510" y="258" text-anchor="middle" font-size="11" fill="#9aa2b5">Broadcast (essence séparées)</text>
  <line x1="175" y1="110" x2="240" y2="140" stroke="#22c55e" stroke-width="2"/>
  <line x1="400" y1="180" x2="455" y2="212" stroke="#22c55e" stroke-width="2"/>
  <g font-size="11">
    <rect x="40" y="150" width="180" height="130" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="55" y="172" font-weight="bold" fill="#e8eaf0">Dante ↔ AES67</text>
    <g fill="#9aa2b5">
      <text x="55" y="192">• Mode AES67 activable par</text>
      <text x="55" y="208">  appareil (Dante Controller)</text>
      <text x="55" y="228">• Horloge : PTP v2 compatible,</text>
      <text x="55" y="244">  attention aux profils</text>
      <text x="55" y="264">• Multicast uniquement pour</text>
      <text x="55" y="280">  les flux AES67</text>
    </g>
    <rect x="420" y="40" width="180" height="120" rx="8" fill="#181c26" stroke="#2a3040"/>
    <text x="435" y="62" font-weight="bold" fill="#e8eaf0">ST 2110 (broadcast)</text>
    <g fill="#9aa2b5">
      <text x="435" y="82">• Essences audio/vidéo/aux</text>
      <text x="435" y="98">  séparées sur IP</text>
      <text x="435" y="118">• Passerelles et cartes</text>
      <text x="435" y="134" font-weight="bold" fill="#f59e0b">d'interface hybrides</text>
      <text x="435" y="152" font-weight="bold" fill="#f59e0b">Dante ↔ 2110-30/31</text>
    </g>
  </g>
  <text x="320" y="312" text-anchor="middle" font-size="10.6" fill="#9aa2b5">À retenir : Dante reste le hub — les équipements AES67/2110 s'y connectent via leurs modes de compatibilité</text>
</svg>`
  },

  "d3-security": {
    caption: "Sécurité et bon sens réseau : segmenter (VLAN), contrôler les ports nécessaires, limiter l'accès physique et surveiller",
    svg: `<svg viewBox="0 0 640 368" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="30" y="30" width="280" height="170" rx="10" fill="#181c26" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="170" y="52" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">Segmentation</text>
  <g font-size="11" text-anchor="middle">
    <rect x="50" y="70" width="110" height="40" rx="6" fill="#1f2432" stroke="#38bdf8"/>
    <text x="105" y="95" fill="#e8eaf0">VLAN Dante</text>
    <rect x="180" y="70" width="110" height="40" rx="6" fill="#1f2432" stroke="#a855f7"/>
    <text x="235" y="95" fill="#e8eaf0">VLAN bureautique</text>
    <rect x="50" y="125" width="110" height="40" rx="6" fill="#1f2432" stroke="#22c55e"/>
    <text x="105" y="150" fill="#e8eaf0">VLAN contrôle</text>
    <rect x="180" y="125" width="110" height="40" rx="6" fill="#1f2432" stroke="#f97316"/>
    <text x="235" y="150" fill="#e8eaf0">VLAN invités</text>
    <text x="170" y="185" fill="#9aa2b5">Le réseau Dante reste isolé du trafic inutile</text>
  </g>
  <rect x="330" y="30" width="280" height="170" rx="10" fill="#181c26" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="470" y="52" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">Ports &amp; pare-feu (à autoriser)</text>
  <g font-size="11" fill="#9aa2b5">
    <text x="350" y="78">• mDNS découverte : UDP <tspan fill="#e8eaf0" font-weight="bold">5353</tspan></text>
    <text x="350" y="99">• PTP horloge : UDP <tspan fill="#e8eaf0" font-weight="bold">319 – 320</tspan></text>
    <text x="350" y="120">• Audio Dante : UDP <tspan fill="#e8eaf0" font-weight="bold">14336 – 14591</tspan></text>
    <text x="350" y="141">• Contrôle / DDM : HTTPS <tspan fill="#e8eaf0" font-weight="bold">443 / 8443</tspan></text>
    <text x="350" y="170" fill="#fca5a5">Un pare-feu trop zélé = appareils invisibles,</text>
    <text x="350" y="188" fill="#fca5a5">flux muets, horloge instable</text>
  </g>
  <rect x="30" y="210" width="580" height="146" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="45" y="232" font-size="12" font-weight="bold" fill="#e8eaf0">Boni de sécurité</text>
    <text x="45" y="254">• Désactiver les ports switch inutilisés</text>
    <text x="45" y="272">• Accès physique à la régie contrôlé</text>
    <text x="45" y="290">• Mots de passe DDM forts et rôles limités</text>
    <text x="45" y="308">• Journalisation DDM (qui a fait quoi, quand)</text>
    <text x="45" y="326">• Mises à jour firmware suivies</text>
    <text x="45" y="344">• Pas de réseau Dante exposé à Internet</text>
  </g>
</svg>`
  },

  "dx-exam": {
    caption: "Parcours de certification Dante : en ligne, gratuit, à votre rythme — chaque niveau validé rapporte des crédits de formation continue (RU AVIXA / CEU CEDIA)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="35" y="70" width="130" height="110" rx="10" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
    <text x="100" y="95" font-weight="bold" fill="#38bdf8">NIVEAU 1</text>
    <text x="100" y="115" fill="#e8eaf0">Certification</text>
    <text x="100" y="131" fill="#e8eaf0">Dante Niveau 1</text>
    <text x="100" y="152" font-size="9" fill="#9aa2b5">5,5 RU AVIXA</text>
    <text x="100" y="166" font-size="9" fill="#9aa2b5">3,25 CEU CEDIA</text>
    <rect x="205" y="70" width="130" height="110" rx="10" fill="#1f2432" stroke="#a855f7" stroke-width="2"/>
    <text x="270" y="95" font-weight="bold" fill="#a855f7">NIVEAU 2</text>
    <text x="270" y="115" fill="#e8eaf0">Réseaux avancés</text>
    <text x="270" y="131" fill="#e8eaf0">QoS, redondance</text>
    <text x="270" y="152" font-size="9" fill="#9aa2b5">8 RU AVIXA</text>
    <text x="270" y="166" font-size="9" fill="#9aa2b5">4 CEU CEDIA</text>
    <rect x="375" y="70" width="130" height="110" rx="10" fill="#1f2432" stroke="#f97316" stroke-width="2"/>
    <text x="440" y="95" font-weight="bold" fill="#f97316">NIVEAU 3</text>
    <text x="440" y="115" fill="#e8eaf0">Expert : DDM,</text>
    <text x="440" y="131" fill="#e8eaf0">multi-réseaux, 2110</text>
    <text x="440" y="152" font-size="9" fill="#9aa2b5">6,25 RU AVIXA</text>
    <text x="440" y="166" font-size="9" fill="#9aa2b5">3,5 CEU CEDIA</text>
    <rect x="545" y="70" width="80" height="110" rx="10" fill="#181c26" stroke="#22c55e" stroke-width="2"/>
    <text x="585" y="95" font-weight="bold" fill="#22c55e">DDM</text>
    <text x="585" y="115" fill="#e8eaf0">Admin</text>
    <text x="585" y="158" font-size="10" fill="#9aa2b5">2,75 RU</text>
  </g>
  <g stroke="#2a3040" stroke-width="2">
    <line x1="165" y1="125" x2="205" y2="125"/>
    <line x1="335" y1="125" x2="375" y2="125"/>
    <line x1="505" y1="125" x2="545" y2="125"/>
  </g>
  <rect x="35" y="215" width="590" height="85" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="50" y="238" font-weight="bold" fill="#e8eaf0">Comment ça se passe (audinate.com → Certification / getdante.com)</text>
    <text x="50" y="258">1. Créez un compte gratuit sur le portail de formation Audinate (Audinate Certification Portal).</text>
    <text x="50" y="275">2. Suivez la formation en ligne du niveau, puis passez l'examen en ligne (QCM, à votre rythme).</text>
    <text x="50" y="292">3. Score suffisant = certificat téléchargeable + crédits</text>
  <text x="50" y="308">RU/CEU enregistrés. Chaque niveau est un prérequis du suivant.</text>
  </g>
</svg>`
  }

});
