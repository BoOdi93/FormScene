/* =====================================================================
   DantePrep — Illustrations SVG des fiches
   Partie 1 : Niveau 1 + Niveau 2
   ===================================================================== */

const DIAGRAMS = {};

Object.assign(DIAGRAMS, {

  "d1-dante": {
    caption: "Dante : audio + horloge transportés sur un réseau IP standard, interopérables entre fabricants",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="230" y="130" width="180" height="50" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="160" text-anchor="middle" font-size="14" font-weight="bold" fill="#38bdf8">SWITCH Gigabit</text>
  <g font-size="12" text-anchor="middle">
    <rect x="40" y="30" width="130" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="105" y="60" fill="#e8eaf0">🎛 Console</text>
    <rect x="470" y="30" width="130" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="535" y="60" fill="#e8eaf0">🔊</text>
  <text x="535" y="76" fill="#e8eaf0">Amplificateur</text>
    <rect x="40" y="230" width="130" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="105" y="252" fill="#e8eaf0">💻 PC (DVS)</text>
    <text x="105" y="270" font-size="11" fill="#9aa2b5">Virtual Soundcard</text>
    <rect x="470" y="230" width="130" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="535" y="252" fill="#e8eaf0">🎚 Stagebox</text>
    <text x="535" y="270" font-size="11" fill="#9aa2b5">E/S de scène</text>
  </g>
  <g stroke="#38bdf8" stroke-width="2">
    <line x1="105" y1="80" x2="105" y2="110"/><line x1="105" y1="110" x2="250" y2="110"/>
    <line x1="535" y1="80" x2="535" y2="110"/><line x1="535" y1="110" x2="390" y2="110"/>
    <line x1="105" y1="230" x2="105" y2="200"/><line x1="105" y1="200" x2="250" y2="200"/>
    <line x1="535" y1="230" x2="535" y2="200"/><line x1="535" y1="200" x2="390" y2="200"/>
    <line x1="250" y1="110" x2="250" y2="200" opacity="0.4"/>
    <line x1="390" y1="110" x2="390" y2="200" opacity="0.4"/>
  </g>
  <rect x="40" y="120" width="120" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="50" y="142" font-weight="bold" fill="#e8eaf0">Transporté</text>
    <text x="50" y="160">• Audio (IP/UDP)</text>
    <text x="50" y="178">• Horloge PTP</text>
  </g>
  <rect x="480" y="120" width="120" height="70" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="490" y="142" font-weight="bold" fill="#e8eaf0">Garanti</text>
    <text x="490" y="160">• 100 % interopérable</text>
    <text x="490" y="178">• Toutes marques</text>
  </g>
  <text x="320" y="305" text-anchor="middle" font-size="11.5" fill="#9aa2b5">Un seul câble Ethernet par appareil : audio, timing, contrôle et alimentation (PoE) le cas échéant</text>
</svg>`
  },

  "d1-audio": {
    caption: "Audio numérique : échantillonnage (fréquence), quantification (24 bits) et word clock",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="180" rx="10" fill="none" stroke="#2a3040"/>
  <line x1="60" y1="130" x2="290" y2="130" stroke="#2a3040"/>
  <path d="M60 130 q20 -60 40 0 q20 60 40 0 q20 -60 40 0 q20 60 40 0 q20 -60 40 0 q20 60 20 0" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
  <g fill="#f59e0b">
    <circle cx="60" cy="130" r="4"/><circle cx="80" cy="95" r="4"/><circle cx="100" cy="130" r="4"/>
    <circle cx="120" cy="165" r="4"/><circle cx="140" cy="130" r="4"/><circle cx="160" cy="95" r="4"/>
    <circle cx="180" cy="130" r="4"/><circle cx="200" cy="165" r="4"/><circle cx="220" cy="130" r="4"/>
  </g>
  <text x="60" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Échantillonnage</text>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="200">• Fréquence : 44,1 / 48 / 96 kHz</text>
    <text x="60" y="220">  → fixe la bande passante audio maximale</text>
    <text x="60" y="244" fill="#f59e0b">Standard Dante : 48 kHz (tout le réseau</text>
    <text x="60" y="264" fill="#f59e0b">doit être à la même fréquence)</text>
  </g>
  <rect x="340" y="40" width="260" height="180" rx="10" fill="none" stroke="#2a3040"/>
  <text x="360" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Quantification</text>
  <g fill="#1f2432" stroke="#22c55e">
    <rect x="360" y="60" width="220" height="16" rx="3"/>
    <rect x="360" y="82" width="220" height="16" rx="3"/>
    <rect x="360" y="104" width="220" height="16" rx="3"/>
  </g>
  <g font-size="11" fill="#9aa2b5">
    <text x="368" y="72">16 bits : 65 536 niveaux</text>
    <text x="368" y="94">24 bits : ~16,7 M niveaux (standard pro)</text>
    <text x="368" y="116">Word clock : l'échantillon « quand »</text>
  </g>
  <g font-size="12" fill="#9aa2b5">
    <text x="360" y="150">Le <tspan fill="#e8eaf0">word clock</tspan> synchronise tous</text>
    <text x="360" y="170" font-size="10.2">les appareils au même instant.</text>
    <text x="360" y="194" fill="#38bdf8" font-size="11.2">Dante distribue ce timing via PTP (IEEE 1588)</text>
    <text x="360" y="214" fill="#38bdf8">sur le réseau, sans horloge externe.</text>
  </g>
  <text x="320" y="300" text-anchor="middle" font-size="12" fill="#9aa2b5">Bruit de quantification et jitter : quasi inaudibles dans un système Dante bien synchronisé</text>
</svg>`
  },

  "d1-network": {
    caption: "Adressage automatique : DHCP s'il existe, sinon Auto-IP (169.254.x.x) — zéro configuration",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="240" y="120" width="160" height="60" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="155" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">Switch</text>
  <g text-anchor="middle" font-size="12">
    <rect x="60" y="40" width="150" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="135" y="62" fill="#e8eaf0">Appareil A</text>
    <text x="135" y="80" fill="#22c55e">169.254.12.34</text>
    <rect x="440" y="40" width="150" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="515" y="62" fill="#e8eaf0">Appareil B</text>
    <text x="515" y="80" fill="#22c55e">169.254.87.65</text>
    <rect x="60" y="210" width="150" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="135" y="232" fill="#e8eaf0">PC Dante Controller</text>
    <text x="135" y="250" fill="#22c55e">169.254.3.21</text>
    <rect x="440" y="210" width="150" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="515" y="232" fill="#e8eaf0">Serveur DHCP</text>
    <text x="515" y="250" fill="#f59e0b">192.168.1.x</text>
  </g>
  <g stroke="#9aa2b5" stroke-width="2">
    <line x1="135" y1="90" x2="250" y2="120"/>
    <line x1="515" y1="90" x2="390" y2="120"/>
    <line x1="135" y1="210" x2="250" y2="180"/>
    <line x1="515" y1="210" x2="390" y2="180"/>
  </g>
  <rect x="40" y="120" width="130" height="80" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="50" y="142" font-weight="bold" fill="#e8eaf0">Ordre DHCP</text>
    <text x="50" y="160">1. DHCP si présent</text>
    <text x="50" y="178">2. Sinon Auto-IP</text>
  </g>
  <rect x="470" y="120" width="130" height="80" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="480" y="142" font-weight="bold" fill="#e8eaf0">Découverte</text>
    <text x="480" y="160">mDNS (port 5353)</text>
    <text x="480" y="178">= même sous-réseau</text>
  </g>
  <text x="320" y="300" text-anchor="middle" font-size="12" fill="#9aa2b5">Un réseau Dante autonome fonctionne sans aucune configuration IP : tout est automatique</text>
</svg>`
  },

  "d1-controller": {
    caption: "Dante Controller : matrice de routage (souscriptions) et onglets de diagnostic",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="11">
    <text x="60" y="40" font-weight="bold" fill="#38bdf8">Émetteurs (Tx)</text>
    <text x="330" y="40" text-anchor="middle" font-weight="bold" fill="#22c55e">Récepteurs (Rx)</text>
    <rect x="40" y="55" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="50" y="72" fill="#e8eaf0">Console Out 1</text>
    <rect x="40" y="87" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="50" y="104" fill="#e8eaf0">Console Out 2</text>
    <rect x="40" y="119" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="50" y="136" fill="#e8eaf0">Stagebox In 1</text>
    <rect x="40" y="151" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="50" y="168" fill="#e8eaf0">Stagebox In 2</text>
    <rect x="270" y="55" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="280" y="72" fill="#e8eaf0">Ampli In L</text>
    <rect x="270" y="87" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="280" y="104" fill="#e8eaf0">Ampli In R</text>
    <rect x="270" y="119" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="280" y="136" fill="#e8eaf0">Console In 1</text>
    <rect x="270" y="151" width="120" height="26" rx="4" fill="#1f2432" stroke="#2a3040"/>
    <text x="280" y="168" fill="#e8eaf0">Console In 2</text>
  </g>
  <g>
    <line x1="160" y1="68" x2="270" y2="68" stroke="#22c55e" stroke-width="2"/>
    <line x1="160" y1="100" x2="270" y2="100" stroke="#22c55e" stroke-width="2"/>
    <line x1="160" y1="132" x2="270" y2="132" stroke="#9aa2b5" stroke-width="2" stroke-dasharray="3 4"/>
    <line x1="160" y1="164" x2="270" y2="164" stroke="#9aa2b5" stroke-width="2" stroke-dasharray="3 4"/>
    <circle cx="215" cy="68" r="7" fill="#22c55e"/>
    <circle cx="215" cy="100" r="7" fill="#22c55e"/>
    <circle cx="215" cy="132" r="7" fill="none" stroke="#9aa2b5"/>
    <circle cx="215" cy="164" r="7" fill="none" stroke="#9aa2b5"/>
  </g>
  <text x="215" y="192" text-anchor="middle" font-size="11" fill="#22c55e">✔ souscription active</text>
  <rect x="420" y="40" width="190" height="230" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="435" y="66" font-weight="bold" fill="#e8eaf0">Onglets Network View</text>
    <text x="435" y="90">• Routing : les souscriptions</text>
    <text x="435" y="112">• Device Info : nom, IP, latence</text>
    <text x="435" y="134">• Clock Status : qualité PTP</text>
    <text x="435" y="156">• Network Status : débit ports</text>
    <text x="435" y="178">• Events : journal système</text>
    <text x="435" y="204" font-weight="bold" fill="#e8eaf0">Device View</text>
    <text x="435" y="226">Receive, Transmit, Status,</text>
    <text x="435" y="244">Device Config, Network…</text>
  </g>
  <text x="320" y="300" text-anchor="middle" font-size="12" fill="#9aa2b5">Gratuit, multi-fabricants : c'est l'outil principal de tout réseau Dante</text>
</svg>`
  },

  "d1-clock": {
    caption: "Horloge PTP : un leader élu (Preferred Master force le choix), tous les esclaves s'alignent",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="240" y="40" width="160" height="56" rx="8" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2"/>
  <text x="320" y="64" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">⏱ Clock Leader</text>
  <text x="320" y="78" text-anchor="middle" font-size="10.5" fill="#9aa2b5">élu par élection</text>
  <text x="320" y="92" text-anchor="middle" font-size="10.5" fill="#9aa2b5">(ou Preferred Master)</text>
  <g stroke="#38bdf8" stroke-width="2">
    <line x1="250" y1="96" x2="110" y2="170"/>
    <line x1="320" y1="96" x2="320" y2="170"/>
    <line x1="390" y1="96" x2="530" y2="170"/>
  </g>
  <g text-anchor="middle" font-size="12">
    <rect x="40" y="170" width="140" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="110" y="192" fill="#e8eaf0">Esclave</text>
    <text x="110" y="210" font-size="11" fill="#9aa2b5">offset ≈ 0 µs</text>
    <rect x="250" y="170" width="140" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="320" y="192" fill="#e8eaf0">Esclave</text>
    <text x="320" y="210" font-size="11" fill="#9aa2b5">offset ≈ 0 µs</text>
    <rect x="460" y="170" width="140" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="530" y="192" fill="#e8eaf0">Esclave</text>
    <text x="530" y="210" font-size="11" fill="#9aa2b5">offset ≈ 0 µs</text>
  </g>
  <rect x="40" y="240" width="560" height="60" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="266" font-weight="bold" fill="#e8eaf0">À retenir</text>
    <text x="60" y="286">• PTP : précision ~1 µs, sans horloge externe</text>
    <text x="380" y="266" font-size="10.3">• Vérifier dans Clock Status : 1 seul leader,</text>
    <text x="380" y="286">plusieurs leaders = mauvaise</text>
  <text x="380" y="302">configuration réseau</text>
  </g>
</svg>`
  },

  "d1-latency": {
    caption: "Latence : 1 ms par défaut, ajustable — surveiller la latence réelle avec le Latency Monitor",
    svg: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="50" y1="150" x2="600" y2="150" stroke="#2a3040" stroke-width="2"/>
  <g text-anchor="middle" font-size="12">
    <circle cx="90" cy="150" r="8" fill="#38bdf8"/>
    <text x="90" y="128" fill="#e8eaf0">Échantillon</text>
    <text x="90" y="178" font-size="11" fill="#9aa2b5">convertisseur Tx</text>
    <circle cx="260" cy="150" r="8" fill="#38bdf8"/>
    <text x="260" y="128" fill="#e8eaf0">Paquets IP</text>
    <text x="260" y="178" font-size="11" fill="#9aa2b5">réseau</text>
    <circle cx="430" cy="150" r="8" fill="#38bdf8"/>
    <text x="430" y="128" fill="#e8eaf0">Tampon Rx</text>
    <text x="430" y="178" font-size="11" fill="#9aa2b5">tampon de latence</text>
    <circle cx="560" cy="150" r="8" fill="#22c55e"/>
    <text x="560" y="128" fill="#22c55e">Lecture</text>
    <text x="560" y="178" font-size="8.6" fill="#9aa2b5">convertisseur Rx</text>
  </g>
  <line x1="90" y1="200" x2="560" y2="200" stroke="#f59e0b" stroke-width="2"/>
  <line x1="90" y1="192" x2="90" y2="208" stroke="#f59e0b" stroke-width="2"/>
  <line x1="560" y1="192" x2="560" y2="208" stroke="#f59e0b" stroke-width="2"/>
  <text x="325" y="224" text-anchor="middle" font-size="12" fill="#f59e0b">latence totale ≈ 1 ms par défaut (0,5 ms possible sur la plupart des appareils)</text>
  <rect x="40" y="246" width="560" height="84" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="270" font-weight="bold" fill="#e8eaf0">Règle</text>
    <text x="60" y="292">• tampon trop petit = dropouts</text>
    <text x="60" y="310">• tampon trop grand = décalage perceptible</text>
    <text x="60" y="326">Mesurer la latence réelle : Latency Monitor de Dante Controller</text>
  </g>
</svg>`
  },

  "d1-flows": {
    caption: "Flux audio : 4 canaux max en unicast (~6 Mbps), 8 canaux max en multicast",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="180" rx="10" fill="none" stroke="#2a3040"/>
  <text x="60" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Flux unicast (défaut)</text>
  <rect x="70" y="70" width="80" height="40" rx="6" fill="#1f2432" stroke="#38bdf8"/>
  <text x="110" y="95" text-anchor="middle" font-size="12" fill="#e8eaf0">Tx</text>
  <g stroke="#22c55e" stroke-width="2">
    <line x1="150" y1="78" x2="230" y2="70"/>
    <line x1="150" y1="86" x2="230" y2="80"/>
    <line x1="150" y1="94" x2="230" y2="90"/>
    <line x1="150" y1="102" x2="230" y2="100"/>
  </g>
  <rect x="230" y="60" width="60" height="50" rx="6" fill="#1f2432" stroke="#38bdf8"/>
  <text x="260" y="90" text-anchor="middle" font-size="12" fill="#e8eaf0">Rx</text>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="140">• 1 à 1 : n'utilise le réseau que si</text>
    <text x="60" y="160">  une souscription existe</text>
    <text x="60" y="188" fill="#22c55e">• Max 4 canaux / flux</text>
    <text x="60" y="208" fill="#22c55e">• ≈ 6 Mbps (48 kHz / 24 bits)</text>
  </g>
  <rect x="330" y="40" width="270" height="180" rx="10" fill="none" stroke="#2a3040"/>
  <text x="350" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Flux multicast</text>
  <rect x="360" y="70" width="80" height="40" rx="6" fill="#1f2432" stroke="#38bdf8"/>
  <text x="400" y="95" text-anchor="middle" font-size="12" fill="#e8eaf0">Tx</text>
  <path d="M440 90 h60" stroke="#f59e0b" stroke-width="2"/>
  <g stroke="#f59e0b" stroke-width="2" fill="none">
    <path d="M500 90 q10 -30 30 -34"/>
    <path d="M500 90 h50"/>
    <path d="M500 90 q10 30 30 34"/>
  </g>
  <g fill="#1f2432" stroke="#38bdf8">
    <rect x="540" y="50" width="46" height="30" rx="5"/>
    <rect x="556" y="75" width="46" height="30" rx="5"/>
    <rect x="540" y="100" width="46" height="30" rx="5"/>
  </g>
  <g font-size="12" fill="#9aa2b5">
    <text x="350" y="150">• 1 vers N : le Tx diffuse une copie</text>
    <text x="350" y="170">  vers un groupe d'abonnés</text>
    <text x="350" y="198" fill="#f59e0b">• Max 8 canaux / flux</text>
    <text x="350" y="218" fill="#f59e0b">• Nécessite IGMP au-delà de 5 récepteurs</text>
  </g>
  <text x="320" y="270" text-anchor="middle" font-size="12.1" fill="#38bdf8">Quand le même canal part vers &gt; 5 récepteurs : avertissement « Fan-out » → passer en multicast</text>
  <text x="320" y="294" text-anchor="middle" font-size="12" fill="#9aa2b5">Chaque canal 48 kHz / 24 bits ≈ 1,5 Mbps</text>
</svg>`
  },

  "d2-ip": {
    caption: "Adressage : DHCP, statique ou Auto-IP — un sous-réseau par VLAN Dante",
    svg: `<svg viewBox="0 0 640 344" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="40" width="220" height="80" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="80" y="66" font-size="13" font-weight="bold" fill="#e8eaf0">192.168.10.20</text>
  <g font-size="11" fill="#9aa2b5">
    <text x="80" y="88">192.168.10 = réseau</text>
    <text x="80" y="104">20 = hôte</text>
    <text x="200" y="66" fill="#f59e0b">/24</text>
    <text x="200" y="82" font-size="10">masque</text>
    <text x="200" y="98" font-size="10">255.255.255.0</text>
  </g>
  <g text-anchor="middle" font-size="12">
    <rect x="300" y="40" width="100" height="80" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="350" y="64" fill="#22c55e" font-weight="bold">DHCP</text>
    <text x="350" y="86" font-size="11" fill="#9aa2b5">automatique</text>
    <text x="350" y="104" font-size="11" fill="#9aa2b5">réseau avec serveur</text>
    <rect x="420" y="40" width="100" height="80" rx="8" fill="#1f2432" stroke="#f59e0b"/>
    <text x="470" y="64" fill="#f59e0b" font-weight="bold">Statique</text>
    <text x="470" y="86" font-size="11" fill="#9aa2b5">fixe, documenté</text>
    <text x="470" y="104" font-size="11" fill="#9aa2b5">infrastructures fixes</text>
    <rect x="540" y="40" width="70" height="80" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="575" y="64" fill="#38bdf8" font-weight="bold">Auto-IP</text>
    <text x="575" y="86" font-size="11" fill="#9aa2b5">169.254.x.x</text>
    <text x="575" y="104" font-size="11" fill="#9aa2b5">autonome</text>
  </g>
  <rect x="60" y="150" width="540" height="88" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="80" y="174" font-weight="bold" fill="#e8eaf0">Bonnes pratiques</text>
    <text x="80" y="196">• Un sous-réseau unique et dédié par VLAN Dante</text>
    <text x="80" y="214">• Plages d'adresses documentées</text>
    <text x="80" y="232">• Jamais deux VLAN sur le même sous-réseau</text>
  </g>
  <rect x="60" y="250" width="540" height="84" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="80" y="274" font-weight="bold" fill="#e8eaf0">Pièges</text>
    <text x="80" y="296">• Deux interfaces du même appareil dans le même sous-réseau = routage indéterminé</text>
    <text x="80" y="314">• La découverte mDNS (niveau 1) ne traverse pas les sous-réseaux</text>
  <text x="80" y="330">   — voir Dante Domain Manager (niveau 3)</text>
  </g>
</svg>`
  },

  "d2-vlan": {
    caption: "VLAN : isoler le trafic Dante temps réel du trafic de contrôle ou de bureau",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="230" y="120" width="180" height="60" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">Switch géré</text>
  <text x="320" y="166" text-anchor="middle" font-size="11" fill="#9aa2b5">VLAN 10 · VLAN 20</text>
  <g text-anchor="middle" font-size="12">
    <rect x="50" y="40" width="140" height="44" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/>
    <text x="120" y="67" fill="#38bdf8">Console (VLAN 10)</text>
    <rect x="230" y="40" width="140" height="44" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/>
    <text x="300" y="67" fill="#38bdf8">Amplis (VLAN 10)</text>
    <rect x="410" y="40" width="140" height="44" rx="8" fill="rgba(168,85,247,0.12)" stroke="#a855f7"/>
    <text x="480" y="67" fill="#a855f7">Contrôle (VLAN 20)</text>
  </g>
  <g stroke="#9aa2b5" stroke-width="2">
    <line x1="120" y1="84" x2="260" y2="120"/>
    <line x1="300" y1="84" x2="320" y2="120"/>
    <line x1="480" y1="84" x2="390" y2="120"/>
  </g>
  <rect x="230" y="220" width="180" height="50" rx="8" fill="#1f2432" stroke="#a855f7"/>
  <text x="320" y="250" text-anchor="middle" font-size="12" fill="#a855f7">Routeur inter-VLAN</text>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="220" font-weight="bold" fill="#e8eaf0">Pourquoi des VLAN ?</text>
    <text x="60" y="242">• Temps réel isolé du trafic lourd</text>
    <text x="60" y="262">• Diffusion (broadcast) contenue</text>
    <text x="60" y="282">• Sécurité et diagnostic facilités</text>
    <text x="420" y="220" font-weight="bold" fill="#e8eaf0">STP</text>
    <text x="420" y="242">• Prévient les boucles (tempêtes</text>
    <text x="420" y="262" font-size="9.8">  broadcast) sur architectures redondantes</text>
    <text x="420" y="282">• À configurer avec</text>
  <text x="420" y="298">connaissance de cause</text>
  </g>
</svg>`
  },

  "d2-qos": {
    caption: "QoS : les files de priorité (DSCP) — PTP 56, Audio 46, Réservé 34, Autres 0",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12" text-anchor="middle">
    <rect x="60" y="40" width="200" height="50" rx="8" fill="rgba(239,68,68,0.15)" stroke="#ef4444"/>
    <text x="160" y="62" font-weight="bold" fill="#ef4444">DSCP 56 (CS7) — PTP</text>
    <text x="160" y="80" font-size="11" fill="#9aa2b5">le plus urgent : synchronisation</text>
    <rect x="60" y="100" width="200" height="50" rx="8" fill="rgba(245,158,11,0.15)" stroke="#f59e0b"/>
    <text x="160" y="122" font-weight="bold" fill="#f59e0b">DSCP 46 (EF) — Audio</text>
    <text x="160" y="140" font-size="11" fill="#9aa2b5">flux temps réel</text>
    <rect x="60" y="160" width="200" height="50" rx="8" fill="rgba(56,189,248,0.15)" stroke="#38bdf8"/>
    <text x="160" y="182" font-weight="bold" fill="#38bdf8">DSCP 34 (AF41)</text>
    <text x="160" y="200" font-size="11" fill="#9aa2b5">réservé (vidéo/contrôle)</text>
    <rect x="60" y="220" width="200" height="50" rx="8" fill="rgba(154,162,181,0.15)" stroke="#9aa2b5"/>
    <text x="160" y="242" font-weight="bold" fill="#9aa2b5">DSCP 0 — Autres</text>
    <text x="160" y="260" font-size="11" fill="#9aa2b5">données, fichiers, web</text>
  </g>
  <rect x="330" y="40" width="270" height="230" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="350" y="68" font-weight="bold" fill="#e8eaf0">Dans le switch</text>
    <text x="350" y="94">4 files de sortie ; les paquets à DSCP</text>
    <text x="350" y="114">élevé sont envoyés en premier.</text>
    <text x="350" y="144" font-weight="bold" fill="#e8eaf0">Utilité</text>
    <text x="350" y="170">• Protège PTP et audio des rafales</text>
    <text x="350" y="190">  de trafic non temps réel</text>
    <text x="350" y="216">• Inutile si chaque lien ne transporte</text>
    <text x="350" y="236">  que du trafic à débit constant</text>
    <text x="350" y="262" fill="#f59e0b">• Même marquage de bout en bout</text>
  </g>
</svg>`
  },

  "d2-igmp": {
    caption: "Multicast : IGMP Snooping + Querier pour ne router les flux que vers les abonnés",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="200" y="120" width="240" height="60" rx="8" fill="#1f2432" stroke="#38bdf8" stroke-width="2"/>
  <text x="320" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="#38bdf8">Switch (IGMP Snooping actif)</text>
  <text x="320" y="166" text-anchor="middle" font-size="11" fill="#9aa2b5">n'envoie le flux qu'aux ports abonnés</text>
  <rect x="250" y="40" width="140" height="40" rx="8" fill="#1f2432" stroke="#f59e0b"/>
  <text x="320" y="65" text-anchor="middle" font-size="12" fill="#f59e0b">Tx multicast</text>
  <g stroke="#f59e0b" stroke-width="2">
    <line x1="300" y1="80" x2="270" y2="120"/>
    <line x1="340" y1="80" x2="370" y2="120"/>
  </g>
  <g text-anchor="middle" font-size="12">
    <rect x="60" y="220" width="120" height="44" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="120" y="247" fill="#22c55e">Rx abonné ✔</text>
    <rect x="260" y="220" width="120" height="44" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="320" y="247" fill="#22c55e">Rx abonné ✔</text>
    <rect x="460" y="220" width="120" height="44" rx="8" fill="#1f2432" stroke="#9aa2b5"/>
    <text x="520" y="247" fill="#9aa2b5">Rx non abonné ✘</text>
  </g>
  <g stroke="#22c55e" stroke-width="2">
    <line x1="260" y1="180" x2="130" y2="220"/>
    <line x1="360" y1="180" x2="330" y2="220"/>
  </g>
  <rect x="470" y="120" width="140" height="60" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="480" y="142" font-weight="bold" fill="#e8eaf0">Querier</text>
    <text x="480" y="160">interroge les abonnés</text>
    <text x="480" y="176">(1 seul par réseau)</text>
  </g>
  <text x="320" y="292" text-anchor="middle" font-size="13" fill="#f59e0b">Sans IGMP, le multicast inonde tous les ports : saturations et dropouts</text>
</svg>`
  },

  "d2-redundancy": {
    caption: "Redondance Dante : réseau secondaire séparé, basculement sans coupure audible",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="150" y="40" width="150" height="46" rx="8" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="225" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#22c55e">Switch PRIMAIRE</text>
  <rect x="340" y="40" width="150" height="46" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
  <text x="415" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">Switch SECONDAIRE</text>
  <text x="495" y="68" font-size="11" fill="#9aa2b5">← switchs séparés !</text>
  <g text-anchor="middle" font-size="12">
    <rect x="60" y="150" width="130" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="125" y="172" fill="#e8eaf0">Console</text>
    <text x="125" y="190" font-size="11" fill="#9aa2b5">2 ports Dante</text>
    <rect x="255" y="150" width="130" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="320" y="172" fill="#e8eaf0">Stagebox</text>
    <text x="320" y="190" font-size="11" fill="#9aa2b5">2 ports Dante</text>
    <rect x="450" y="150" width="130" height="50" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="515" y="172" fill="#e8eaf0">Amplis</text>
    <text x="515" y="190" font-size="11" fill="#9aa2b5">2 ports Dante</text>
  </g>
  <g stroke="#22c55e" stroke-width="2">
    <line x1="185" y1="86" x2="105" y2="150"/>
    <line x1="255" y1="86" x2="300" y2="150"/>
    <line x1="270" y1="86" x2="500" y2="150"/>
  </g>
  <g stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4">
    <line x1="375" y1="86" x2="140" y2="150"/>
    <line x1="390" y1="86" x2="335" y2="150"/>
    <line x1="430" y1="86" x2="535" y2="150"/>
  </g>
  <rect x="60" y="230" width="520" height="70" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="80" y="256" font-weight="bold" fill="#e8eaf0">Règles</text>
    <text x="80" y="278">• Les deux réseaux ne doivent jamais se rejoindre (pas de lien primaire↔secondaire)</text>
    <text x="80" y="296" font-size="11.5">• Le secondaire transporte la même audio : basculement instantané si le primaire tombe</text>
  </g>
</svg>`
  },

  "d2-tools": {
    caption: "Dante Controller avancé : Latency Monitor, Event Log, filtres et monitoring des ports",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="290" height="180" rx="10" fill="#0f1117" stroke="#2a3040"/>
  <line x1="60" y1="190" x2="310" y2="190" stroke="#2a3040"/>
  <line x1="60" y1="60" x2="60" y2="190" stroke="#2a3040"/>
  <path d="M60 120 q40 -20 80 -10 q60 14 170 8" fill="none" stroke="#22c55e" stroke-width="2"/>
  <line x1="60" y1="85" x2="310" y2="85" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="66" y="78" font-size="11" fill="#ef4444">limite configurée</text>
  <text x="185" y="212" text-anchor="middle" font-size="12" fill="#e8eaf0">Latency Monitor : latence réelle Rx vs limite</text>
  <rect x="360" y="40" width="240" height="180" rx="10" fill="#0f1117" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="375" y="64" font-weight="bold" fill="#e8eaf0">Event Log</text>
    <text x="375" y="88">12:01:04 SUBSCRIBE OK</text>
    <text x="375" y="108">12:01:12 CLOCK LEADER ELECTED</text>
    <text x="375" y="128">12:02:40 LATENCY RISING (warn)</text>
    <text x="375" y="148">12:03:02 FLOW ADDED (multicast)</text>
    <text x="375" y="176" font-weight="bold" fill="#e8eaf0">Autres outils</text>
    <text x="375" y="198">• Filtres d'affichage des appareils</text>
    <text x="375" y="216">• Débit et vitesse négociée des ports</text>
  </g>
  <text x="320" y="252" text-anchor="middle" font-size="12.7" fill="#38bdf8">Diagnostic : Clock Status (dérive PTP), Network Status (bande passante), Events (historique)</text>
  <text x="320" y="276" text-anchor="middle" font-size="12" fill="#9aa2b5">Renommer les appareils et canaux (Device Config) pour des souscriptions lisibles</text>
</svg>`
  },

  "d2-flows": {
    caption: "Calcul de bande passante : canaux, flux et capacité des liens",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="200" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="70" font-weight="bold" fill="#e8eaf0">Débits de référence</text>
    <text x="60" y="98">• 1 canal 48 kHz/24 bits ≈ 1,5 Mbps</text>
    <text x="60" y="124">• Flux unicast 4 canaux ≈ 6 Mbps</text>
    <text x="60" y="150">• Flux multicast 8 canaux ≈ 12 Mbps</text>
    <text x="60" y="180" font-weight="bold" fill="#e8eaf0">Exemple</text>
    <text x="60" y="204">32 canaux en 8 flux unicast</text>
    <text x="60" y="224" fill="#22c55e">≈ 48 Mbps → trivial pour un lien 1 Gbps</text>
  </g>
  <rect x="330" y="40" width="270" height="200" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="350" y="70" font-weight="bold" fill="#e8eaf0">Capacité des liens</text>
    <text x="350" y="96">• Lien 1 Gbps ≈ des centaines de canaux</text>
    <text x="350" y="118">• Un switch non bloquant traite la somme</text>
    <text x="350" y="138">  de tous ses ports simultanément</text>
    <text x="350" y="164" font-weight="bold" fill="#e8eaf0">Optimiser</text>
    <text x="350" y="190">• Regrouper en multicast si fan-out</text>
    <text x="350" y="212">• Limiter les re-copies inutiles</text>
    <text x="350" y="234">• QoS + IGMP sur les liens partagés</text>
  </g>
  <text x="320" y="278" text-anchor="middle" font-size="10.8" fill="#f59e0b">La bande passante s'additionne par flux actif sur chaque lien — toujours la vérifier dans Network Status</text>
</svg>`
  }
});
