/* =====================================================================
   Formascène — Illustrations SVG des fiches
   Partie 1 : Électricité + Son
   ===================================================================== */

const DIAGRAMS = {};

Object.assign(DIAGRAMS, {

  /* ---------------- Électricité ---------------- */

  "elec-ohm": {
    caption: "Loi d'Ohm et circuit de base : U = R × I, P = U × I",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="30" width="230" height="230" rx="12" fill="none" stroke="#2a3040"/>
  <polygon points="155,70 105,150 205,150" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <text x="155" y="120" text-anchor="middle" font-size="26" font-weight="bold" fill="#f59e0b">U</text>
  <text x="128" y="145" text-anchor="middle" font-size="22" font-weight="bold" fill="#e8eaf0">R</text>
  <text x="182" y="145" text-anchor="middle" font-size="22" font-weight="bold" fill="#22c55e">I</text>
  <line x1="155" y1="155" x2="155" y2="190" stroke="#9aa2b5" stroke-width="2"/>
  <text x="155" y="215" text-anchor="middle" font-size="14" fill="#9aa2b5">U = R × I</text>
  <text x="155" y="238" text-anchor="middle" font-size="14" fill="#9aa2b5">P = U × I</text>
  <rect x="20" y="60" width="480" height="6" fill="#9aa2b5"/>
  <rect x="20" y="234" width="480" height="6" fill="#9aa2b5"/>
  <rect x="20" y="60" width="6" height="180" fill="#9aa2b5"/>
  <path d="M504 60 v40 h-20 v20 h40 v20 h-40 v20 h40 v20 h-20 v54" fill="none" stroke="#9aa2b5" stroke-width="6"/>
  <rect x="140" y="66" width="120" height="26" rx="4" fill="#1f2432" stroke="#f59e0b"/>
  <text x="200" y="85" text-anchor="middle" font-size="14" fill="#f59e0b">Résistance</text>
  <circle cx="330" cy="79" r="18" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <path d="M322 68 l16 22 M338 68 l-16 22" stroke="#e8eaf0" stroke-width="2"/>
  <text x="330" y="118" text-anchor="middle" font-size="13" fill="#9aa2b5">Charge (lampe)</text>
  <path d="M200 240 h230" stroke="#f59e0b" stroke-width="2" marker-end="none"/>
  <polygon points="430,240 418,234 418,246" fill="#f59e0b"/>
  <text x="315" y="264" text-anchor="middle" font-size="13" fill="#f59e0b">Sens du courant I</text>
  <line x1="100" y1="60" x2="100" y2="20" stroke="#f59e0b" stroke-width="2"/>
  <text x="105" y="24" font-size="13" fill="#f59e0b">Exemple : 1000 W / 230 V ≈ 4,35 A</text>
</svg>`
  },

  "elec-triphase": {
    caption: "Trois phases décalées de 120° : 230 V phase-neutre, 400 V entre phases",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <line x1="20" y1="130" x2="620" y2="130" stroke="#2a3040" stroke-width="2"/>
  <polyline points="20,130 40,113 60,100 80,95 100,100 120,113 140,130 160,147 180,160 200,165 220,160 240,147 260,130 280,113 300,100 320,95 340,100 360,113 380,130 400,147 420,160 440,165 460,160 480,147 500,130 520,113 540,100 560,95 580,100 600,113 620,130" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <polyline points="20,100 40,95 60,100 80,113 100,130 120,147 140,160 160,165 180,160 200,147 220,130 240,113 260,100 280,95 300,100 320,113 340,130 360,147 380,160 400,165 420,160 440,147 460,130 480,113 500,100 520,95 540,100 560,113 580,130 600,147 620,160" fill="none" stroke="#22c55e" stroke-width="3"/>
  <polyline points="20,160 40,165 60,160 80,147 100,130 120,113 140,100 160,95 180,100 200,113 220,130 240,147 260,160 280,165 300,160 320,147 340,130 360,113 380,100 400,95 420,100 440,113 460,130 480,147 500,160 520,165 540,160 560,147 580,130 600,113 620,100" fill="none" stroke="#3b82f6" stroke-width="3"/>
  <text x="26" y="86" font-size="14" font-weight="bold" fill="#f59e0b">L1</text>
  <text x="26" y="196" font-size="14" font-weight="bold" fill="#22c55e">L2</text>
  <text x="26" y="216" font-size="14" font-weight="bold" fill="#3b82f6">L3</text>
  <text x="620" y="86" text-anchor="end" font-size="12" fill="#9aa2b5">décalage 120°</text>
  <rect x="40" y="220" width="560" height="80" rx="10" fill="#181c26" stroke="#2a3040"/>
  <line x1="220" y1="230" x2="220" y2="290" stroke="#2a3040"/>
  <line x1="420" y1="230" x2="420" y2="290" stroke="#2a3040"/>
  <text x="130" y="255" text-anchor="middle" font-size="13" fill="#9aa2b5">Monophasé</text>
  <text x="130" y="278" text-anchor="middle" font-size="15" font-weight="bold" fill="#e8eaf0">230 V (Ph + N + T)</text>
  <text x="320" y="255" text-anchor="middle" font-size="13" fill="#9aa2b5">Entre phases</text>
  <text x="320" y="278" text-anchor="middle" font-size="15" font-weight="bold" fill="#e8eaf0">400 V</text>
  <text x="520" y="255" text-anchor="middle" font-size="13" fill="#9aa2b5">Phase / neutre</text>
  <text x="520" y="278" text-anchor="middle" font-size="15" font-weight="bold" fill="#e8eaf0">230 V</text>
</svg>`
  },

  "elec-differentiel": {
    caption: "Disjoncteur différentiel 30 mA : le courant de défaut fuit vers la terre et déclenche la coupure",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="40" width="120" height="90" rx="8" fill="#1f2432" stroke="#f59e0b"/>
  <text x="120" y="72" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">Différentiel</text>
  <text x="120" y="94" text-anchor="middle" font-size="13" fill="#e8eaf0">30 mA</text>
  <text x="120" y="114" text-anchor="middle" font-size="12" fill="#9aa2b5">surveillance Ph/N</text>
  <path d="M180 60 h120 v60 h60" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <path d="M180 110 h80 v40 h40" fill="none" stroke="#9aa2b5" stroke-width="3"/>
  <text x="300" y="50" font-size="13" fill="#f59e0b">Phase</text>
  <text x="270" y="120" font-size="13" fill="#9aa2b5">Neutre</text>
  <rect x="360" y="100" width="100" height="60" rx="8" fill="#1f2432" stroke="#2a3040"/>
  <text x="410" y="135" text-anchor="middle" font-size="13" fill="#e8eaf0">Appareil</text>
  <path d="M420 160 v40" stroke="#22c55e" stroke-width="3"/>
  <line x1="380" y1="200" x2="460" y2="200" stroke="#22c55e" stroke-width="3"/>
  <line x1="400" y1="212" x2="440" y2="212" stroke="#22c55e" stroke-width="3"/>
  <line x1="415" y1="224" x2="425" y2="224" stroke="#22c55e" stroke-width="3"/>
  <text x="470" y="204" font-size="13" fill="#22c55e">Terre</text>
  <circle cx="330" cy="200" r="22" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="330" y="205" text-anchor="middle" font-size="16">⚡</text>
  <path d="M330 178 q-14 -22 4 -34" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="300" y="248" font-size="12" fill="#ef4444">Défaut : courant de fuite → terre</text>
  <text x="300" y="266" font-size="12" fill="#ef4444">→ coupure &lt; 30 ms</text>
  <rect x="60" y="180" width="240" height="110" rx="10" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.35)"/>
  <text x="180" y="212" text-anchor="middle" font-size="13" font-weight="bold" fill="#fca5a5">Règles d'or</text>
  <text x="180" y="234" text-anchor="middle" font-size="12" fill="#fca5a5">1. Consigner (séparer + condamner)</text>
  <text x="180" y="252" text-anchor="middle" font-size="12" fill="#fca5a5">2. VAT : vérifier l'absence de tension</text>
  <text x="180" y="270" text-anchor="middle" font-size="12" fill="#fca5a5">3. Jamais pied nu ni milieu humide</text>
</svg>`
  },

  "elec-distribution": {
    caption: "Tableau de distribution : une arrivée de puissance, des départs protégés et étiquetés",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="560" height="240" rx="12" fill="#181c26" stroke="#2a3040"/>
  <rect x="60" y="60" width="140" height="60" rx="8" fill="#1f2432" stroke="#f59e0b"/>
  <text x="130" y="86" text-anchor="middle" font-size="13" font-weight="bold" fill="#f59e0b">Arrivée</text>
  <text x="130" y="106" text-anchor="middle" font-size="12" fill="#e8eaf0">Triphasé 63 A P19</text>
  <path d="M200 90 h60 v40" fill="none" stroke="#9aa2b5" stroke-width="3"/>
  <rect x="230" y="130" width="180" height="20" rx="4" fill="#1f2432" stroke="#2a3040"/>
  <text x="320" y="145" text-anchor="middle" font-size="11" fill="#9aa2b5">Jeu de barres</text>
  <g stroke="#9aa2b5" stroke-width="2">
    <line x1="270" y1="150" x2="270" y2="180"/>
    <line x1="320" y1="150" x2="320" y2="180"/>
    <line x1="370" y1="150" x2="370" y2="180"/>
  </g>
  <g fill="#1f2432" stroke="#3b82f6">
    <rect x="240" y="180" width="60" height="46" rx="6"/>
    <rect x="290" y="180" width="60" height="46" rx="6"/>
    <rect x="340" y="180" width="60" height="46" rx="6"/>
  </g>
  <g font-size="11" text-anchor="middle" fill="#e8eaf0">
    <text x="270" y="197" font-size="10">Disjonct.</text>
    <text x="270" y="211" font-size="10">16 A</text>
    <text x="320" y="197" font-size="10">Disjonct.</text>
    <text x="320" y="211" font-size="10">16 A</text>
    <text x="370" y="197" font-size="10">Disjonct.</text>
    <text x="370" y="211" font-size="10">32 A</text>
    <text x="270" y="225" fill="#9aa2b5">Lumière</text>
    <text x="320" y="225" fill="#9aa2b5">Son</text>
    <text x="370" y="225" fill="#9aa2b5">Automates</text>
  </g>
  <g font-size="12" fill="#9aa2b5">
    <text x="430" y="80">Charge d'un départ :</text>
    <text x="430" y="102">Σ P appareils / 230 V</text>
    <text x="430" y="124">+ marge 20 %</text>
    <text x="430" y="156">Chaque départ est</text>
    <text x="430" y="176">étiqueté : source,</text>
    <text x="430" y="196">calibre, usage.</text>
    <text x="430" y="228">Plan de distribution</text>
    <text x="430" y="248">à jour = dossier</text>
    <text x="430" y="268">technique du spectacle</text>
  </g>
  <path d="M240 260 h120" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="300" y="256" text-anchor="middle" font-size="11" fill="#f59e0b">câbles puissance séparés des signaux</text>
</svg>`
  },

  "elec-disjoncteur": {
    caption: "Disjoncteur : protection thermique (surcharges) et magnétique (courts-circuits)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="50" y="60" width="90" height="140" rx="8" fill="#1f2432" stroke="#3b82f6"/>
  <text x="95" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#3b82f6">16 A</text>
  <rect x="75" y="105" width="40" height="50" rx="3" fill="none" stroke="#e8eaf0"/>
  <path d="M95 105 v50" stroke="#e8eaf0" stroke-width="2"/>
  <text x="95" y="182" text-anchor="middle" font-size="11" fill="#9aa2b5">manette</text>
  <text x="95" y="198" text-anchor="middle" font-size="11" fill="#9aa2b5">test</text>
  <path d="M140 130 h60" stroke="#9aa2b5" stroke-width="3"/>
  <rect x="200" y="50" width="400" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <line x1="220" y1="230" x2="220" y2="60" stroke="#9aa2b5" stroke-width="1"/>
  <line x1="220" y1="230" x2="590" y2="230" stroke="#9aa2b5" stroke-width="1"/>
  <text x="196" y="70" text-anchor="end" font-size="11" fill="#9aa2b5">I (× In)</text>
  <text x="594" y="248" text-anchor="end" font-size="11" fill="#9aa2b5">temps</text>
  <path d="M225 70 q30 2 60 20 q40 24 60 60 q20 30 60 40" fill="none" stroke="#22c55e" stroke-width="3"/>
  <line x1="330" y1="70" x2="330" y2="230" stroke="#2a3040" stroke-dasharray="4 3"/>
  <text x="240" y="100" font-size="11" fill="#22c55e">Zone thermique</text>
  <text x="240" y="116" font-size="11" fill="#9aa2b5">surcharges</text>
  <text x="360" y="180" font-size="11" fill="#ef4444">Zone magnétique</text>
  <text x="360" y="196" font-size="11" fill="#9aa2b5">court-circuit (instantané)</text>
  <text x="410" y="80" font-size="12" fill="#e8eaf0">Calibre = courant max permanent</text>
  <text x="410" y="100" font-size="12" fill="#9aa2b5">16 A ≈ 3 700 W en 230 V</text>
  <text x="410" y="120" font-size="12" fill="#9aa2b5">Garder ~20 % de marge</text>
  <text x="320" y="285" text-anchor="middle" font-size="11.2" fill="#9aa2b5">Ne jamais dépasser le calibre : le câble doit toujours être protégé par le disjoncteur qui le précède</text>
</svg>`
  },

  "elec-cables": {
    caption: "Sections de câbles et calibres associés (indicatif, installation spectacle)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <text x="40" y="40" font-size="14" font-weight="bold" fill="#e8eaf0">Section</text>
  <text x="200" y="40" font-size="14" font-weight="bold" fill="#e8eaf0">Intensité admissible</text>
  <text x="470" y="40" font-size="14" font-weight="bold" fill="#e8eaf0">Usage typique</text>
  <line x1="40" y1="52" x2="600" y2="52" stroke="#2a3040"/>
  <g font-size="13">
    <text x="40" y="90" fill="#e8eaf0">1,5 mm²</text>
    <rect x="200" y="76" width="120" height="20" rx="4" fill="#22c55e" opacity="0.7"/>
    <text x="330" y="91" fill="#9aa2b5">10 A</text>
    <text x="470" y="90" fill="#9aa2b5">petits circuits,</text>
  <text x="470" y="106" fill="#9aa2b5">éclairage léger</text>
    <text x="40" y="135" fill="#e8eaf0">2,5 mm²</text>
    <rect x="200" y="121" width="192" height="20" rx="4" fill="#f59e0b" opacity="0.7"/>
    <text x="402" y="136" fill="#9aa2b5">16 A</text>
    <text x="470" y="135" fill="#9aa2b5">prises standards,</text>
  <text x="470" y="151" fill="#9aa2b5">projecteurs</text>
    <text x="40" y="180" fill="#e8eaf0">4 mm²</text>
    <rect x="200" y="166" width="300" height="20" rx="4" fill="#3b82f6" opacity="0.7"/>
    <text x="510" y="181" fill="#9aa2b5">25 A</text>
    <text x="470" y="212" fill="#9aa2b5" font-size="13">départs scène,</text>
  <text x="470" y="230" fill="#9aa2b5" font-size="13">gradateurs</text>
    <text x="40" y="245" fill="#e8eaf0">6 mm²</text>
    <rect x="200" y="231" width="384" height="20" rx="4" fill="#8b5cf6" opacity="0.7"/>
    <text x="594" y="246" fill="#9aa2b5">32 A</text>
    <text x="40" y="290" fill="#e8eaf0">10 mm² et +</text>
    <text x="200" y="290" fill="#9aa2b5">arrivées de puissance triphasées (63 A, 125 A)</text>
  </g>
  <text x="40" y="310" font-size="12" fill="#fca5a5">⚠ Un prolongateur 10 A ne supporte pas 16 A, même si la prise « rentre ».</text>
</svg>`
  },

  "elec-connecteurs": {
    caption: "Connecteurs de puissance : Schuko, Powercon, P17/P19 (CEE)",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g>
    <circle cx="120" cy="110" r="55" fill="#1f2432" stroke="#2a3040" stroke-width="2"/>
    <circle cx="120" cy="88" r="9" fill="#9aa2b5"/>
    <circle cx="100" cy="118" r="11" fill="#9aa2b5"/>
    <circle cx="140" cy="118" r="11" fill="#9aa2b5"/>
    <circle cx="120" cy="146" r="9" fill="#22c55e"/>
    <text x="120" y="196" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">Schuko</text>
    <text x="120" y="216" text-anchor="middle" font-size="12" fill="#9aa2b5">16 A — 230 V</text>
  </g>
  <g>
    <circle cx="320" cy="110" r="55" fill="#1f2432" stroke="#2a3040" stroke-width="2"/>
    <circle cx="320" cy="86" r="10" fill="#3b82f6"/>
    <circle cx="300" cy="120" r="10" fill="#9aa2b5"/>
    <circle cx="340" cy="120" r="10" fill="#9aa2b5"/>
    <rect x="300" y="146" width="40" height="10" rx="3" fill="#9aa2b5"/>
    <text x="320" y="196" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">Powercon</text>
    <text x="320" y="216" text-anchor="middle" font-size="12" fill="#9aa2b5">16/20 A — verrouillable</text>
  </g>
  <g>
    <circle cx="520" cy="110" r="62" fill="#1f2432" stroke="#2a3040" stroke-width="2"/>
    <circle cx="520" cy="74" r="9" fill="#f59e0b"/>
    <circle cx="492" cy="94" r="9" fill="#9aa2b5"/>
    <circle cx="548" cy="94" r="9" fill="#9aa2b5"/>
    <circle cx="482" cy="126" r="9" fill="#9aa2b5"/>
    <circle cx="558" cy="126" r="9" fill="#9aa2b5"/>
    <circle cx="506" cy="150" r="8" fill="#22c55e"/>
    <circle cx="534" cy="150" r="8" fill="#22c55e"/>
    <text x="520" y="200" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">P17 / P19 (CEE)</text>
    <text x="520" y="220" text-anchor="middle" font-size="12" fill="#9aa2b5">16 A à 125 A — triphasé</text>
  </g>
  <text x="320" y="270" text-anchor="middle" font-size="11.2" fill="#fca5a5">⚠ Chaque connecteur a un calibre maximal à respecter — jamais de prise P19 sur une ligne de 125 A.</text>
  <text x="320" y="294" text-anchor="middle" font-size="12" fill="#9aa2b5">Powercon bleu = entrée, gris = sortie : ne jamais relier deux sources entre elles.</text>
</svg>`
  },

  /* ---------------- Son ---------------- */

  "son-chaine": {
    caption: "La chaîne du son live, du micro à l'enceinte",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="13" text-anchor="middle">
    <rect x="30" y="60" width="90" height="56" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="75" y="93" fill="#e8eaf0">🎤 Micro</text>
    <rect x="150" y="60" width="100" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="200" y="84" fill="#e8eaf0">Préampli</text>
    <text x="200" y="103" font-size="11" fill="#9aa2b5">gain</text>
    <rect x="280" y="60" width="100" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="330" y="84" fill="#e8eaf0">Console</text>
    <text x="330" y="103" font-size="11" fill="#9aa2b5">mix, faders</text>
    <rect x="410" y="60" width="90" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="455" y="84" fill="#e8eaf0">EQ + Comp</text>
    <text x="455" y="103" font-size="11" fill="#9aa2b5">traitement</text>
    <rect x="530" y="60" width="80" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="570" y="84" fill="#e8eaf0">Ampli</text>
    <text x="570" y="103" font-size="11" fill="#9aa2b5">puissance</text>
    <rect x="470" y="180" width="120" height="56" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="530" y="204" fill="#e8eaf0">🔊 Enceintes</text>
    <text x="530" y="224" font-size="11" fill="#9aa2b5">FOH + retours</text>
  </g>
  <g stroke="#22c55e" stroke-width="2" fill="#22c55e">
    <line x1="120" y1="88" x2="146" y2="88"/><polygon points="150,88 142,84 142,92"/>
    <line x1="250" y1="88" x2="276" y2="88"/><polygon points="280,88 272,84 272,92"/>
    <line x1="380" y1="88" x2="406" y2="88"/><polygon points="410,88 402,84 402,92"/>
    <line x1="500" y1="88" x2="526" y2="88"/><polygon points="530,88 522,84 522,92"/>
    <path d="M570 116 v94 h-124" fill="none"/><polygon points="442,210 450,206 450,214"/>
  </g>
  <rect x="30" y="180" width="360" height="100" rx="10" fill="#181c26" stroke="#2a3040"/>
  <text x="50" y="208" font-size="13" font-weight="bold" fill="#e8eaf0">Niveaux de signal</text>
  <text x="50" y="232" font-size="12" fill="#9aa2b5">• Micro : quelques millivolts</text>
  <text x="50" y="252" font-size="12" fill="#9aa2b5">• Ligne pro : +4 dBu — grand public : −10 dBV</text>
  <text x="50" y="272" font-size="12" fill="#22c55e">• Gain staging : signal fort sans saturer, dès le préamp</text>
</svg>`
  },

  "son-micros": {
    caption: "Directivités des micros : où le micro « écoute »",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g text-anchor="middle">
    <circle cx="140" cy="130" r="70" fill="rgba(34,197,94,0.15)" stroke="#22c55e" stroke-width="2"/>
    <text x="140" y="110" font-size="12" fill="#e8eaf0"> Cardioïde</text>
    <path d="M140 60 q-34 40 0 70 q34 -30 0 -70" fill="#22c55e" opacity="0.6"/>
    <text x="140" y="228" font-size="13" font-weight="bold" fill="#e8eaf0">Cardioïde</text>
    <text x="140" y="248" font-size="12" fill="#9aa2b5">voix, isolant — le + courant</text>
    <circle cx="340" cy="130" r="70" fill="rgba(34,197,94,0.15)" stroke="#22c55e" stroke-width="2"/>
    <circle cx="340" cy="130" r="42" fill="#22c55e" opacity="0.6"/>
    <text x="340" y="228" font-size="13" font-weight="bold" fill="#e8eaf0">Omnidirectionnel</text>
    <text x="340" y="248" font-size="12" fill="#9aa2b5">cravate, ambiance</text>
    <circle cx="540" cy="130" r="70" fill="rgba(34,197,94,0.15)" stroke="#22c55e" stroke-width="2"/>
    <path d="M540 60 q-26 46 0 70 q26 -24 0 -70" fill="#22c55e" opacity="0.6"/>
    <path d="M540 200 q-26 -46 0 -70 q26 24 0 70" fill="#22c55e" opacity="0.6"/>
    <text x="540" y="228" font-size="9.7" font-weight="bold" fill="#e8eaf0">Bidirectionnel (8)</text>
    <text x="540" y="248" font-size="12" fill="#9aa2b5">interviews</text>
  <text x="540" y="264" font-size="12" fill="#9aa2b5">face à face</text>
  </g>
  <text x="320" y="292" text-anchor="middle" font-size="13" fill="#f59e0b">Dynamique : robuste, sans alim — Statique : sensible, +48 V phantom</text>
  <text x="320" y="312" text-anchor="middle" font-size="12" fill="#9aa2b5">Règle des 3 pour 1 : distance entre micros ≥ 3 × distance micro-source</text>
</svg>`
  },

  "son-diffusion": {
    caption: "Façade (FOH — front of house) vers le public, retours (wedges) vers les artistes",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="560" height="240" rx="10" fill="none" stroke="#2a3040"/>
  <rect x="60" y="60" width="220" height="90" fill="#1f2432" stroke="#2a3040"/>
  <text x="170" y="78" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">SCÈNE</text>
  <circle cx="170" cy="102" r="14" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <circle cx="170" cy="98" r="4" fill="#e8eaf0"/>
  <path d="M158 115 q12 10 24 0" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <text x="192" y="98" font-size="11" fill="#9aa2b5">interprète</text>
  <g fill="#1f2432" stroke="#22c55e">
    <path d="M100 150 l24 -18 l6 18 z"/>
    <path d="M216 150 l24 -18 l6 18 z"/>
  </g>
  <text x="170" y="166" text-anchor="middle" font-size="11" fill="#22c55e">retours (wedges)</text>
  <g fill="#1f2432" stroke="#3b82f6">
    <rect x="60" y="170" width="36" height="60" rx="4"/>
    <rect x="204" y="170" width="36" height="60" rx="4"/>
  </g>
  <path d="M78 170 q30 -50 100 -55" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="150" y="252" font-size="11" fill="#3b82f6">diffusion principale FOH</text>
  <rect x="300" y="60" width="280" height="200" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="320" y="90" font-weight="bold" fill="#e8eaf0">Réflexes anti-larsen</text>
    <text x="320" y="116">• Micro jamais face à un wedge</text>
    <text x="320" y="138">• EQ ciblé : couper la fréquence qui accroche</text>
    <text x="320" y="160">• Réduire le gain, rapprocher le micro</text>
    <text x="320" y="190" font-weight="bold" fill="#e8eaf0">Balance</text>
    <text x="320" y="216">• Trop de retours = façade polluée</text>
    <text x="320" y="238">• In-ear : scène silencieuse, meilleur mix</text>
  </g>
</svg>`
  },

  "son-cables": {
    caption: "XLR symétrique : 1 = terre (blindage), 2 = chaud, 3 = froid",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <circle cx="170" cy="120" r="70" fill="#1f2432" stroke="#2a3040" stroke-width="2"/>
  <text x="170" y="70" text-anchor="middle" font-size="11" fill="#9aa2b5">vue face</text>
  <circle cx="170" cy="95" r="12" fill="none" stroke="#22c55e" stroke-width="2"/>
  <text x="170" y="100" text-anchor="middle" font-size="11" font-weight="bold" fill="#22c55e">1</text>
  <circle cx="150" cy="135" r="12" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <text x="150" y="140" text-anchor="middle" font-size="11" font-weight="bold" fill="#f59e0b">2</text>
  <circle cx="190" cy="135" r="12" fill="none" stroke="#3b82f6" stroke-width="2"/>
  <text x="190" y="140" text-anchor="middle" font-size="11" font-weight="bold" fill="#3b82f6">3</text>
  <text x="170" y="220" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">XLR</text>
  <rect x="300" y="40" width="300" height="220" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="13">
    <text x="320" y="72" font-weight="bold" fill="#e8eaf0">Connecteurs</text>
    <text x="320" y="98" fill="#22c55e" font-size="11.5">• XLR : micro + ligne, symétrique, longue distance</text>
    <text x="320" y="122" fill="#9aa2b5" font-size="11">• Jack 6,35 mono (asymétrique) / TRS (symétrique)</text>
    <text x="320" y="146" fill="#9aa2b5">• RCA : grand public, courtes distances</text>
    <text x="320" y="176" font-weight="bold" fill="#e8eaf0">Pièges classiques</text>
    <text x="320" y="202" fill="#fca5a5">• Câble HP ≠ câble micro (ronflette, pertes)</text>
    <text x="320" y="226" fill="#fca5a5">• Câble DMX ≠ câble micro (120 Ω requis)</text>
  </g>
  <text x="320" y="292" text-anchor="middle" font-size="13" fill="#f59e0b">Symétrique : le bruit capté sur les 2 conducteurs s'annule à la réception</text>
</svg>`
  },

  "son-niveaux": {
    caption: "Échelle de niveaux : garder du headroom, éviter le clipping",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="40" width="60" height="220" rx="6" fill="#1f2432" stroke="#2a3040"/>
  <rect x="60" y="40" width="60" height="26" fill="#ef4444" opacity="0.8"/>
  <rect x="60" y="66" width="60" height="50" fill="#f59e0b" opacity="0.7"/>
  <rect x="60" y="116" width="60" height="144" fill="#22c55e" opacity="0.6"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="130" y="46" fill="#ef4444">0 dBFS — clipping (distorsion)</text>
    <text x="130" y="100" fill="#f59e0b">−12 à −6 dBFS : crêtes utiles</text>
    <text x="130" y="170" fill="#22c55e">−18 dBFS ≈ 0 VU : niveau nominal</text>
    <text x="130" y="240">fond de bruit</text>
  </g>
  <path d="M70 150 q20 -70 30 -30 q10 50 20 -60 q10 90 10 -20" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="380" y="40" width="220" height="220" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="13">
    <text x="400" y="72" font-weight="bold" fill="#e8eaf0">Références</text>
    <text x="400" y="100" fill="#9aa2b5">Ligne pro : +4 dBu</text>
    <text x="400" y="124" fill="#9aa2b5">Grand public : −10 dBV</text>
    <text x="400" y="152" font-weight="bold" fill="#e8eaf0">Gain staging</text>
    <text x="400" y="180" fill="#9aa2b5">1. Régler le préamp sur les</text>
    <text x="400" y="200" fill="#9aa2b5">   crêtes réelles de la source</text>
    <text x="400" y="224" fill="#9aa2b5">2. Mélanger ensuite avec les</text>
    <text x="400" y="244" fill="#9aa2b5">   faders, sans re-saturer</text>
  </g>
</svg>`
  },

  "son-hf": {
    caption: "Chaîne HF sans fil : émetteur → antennes → récepteur → console",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="120" width="110" height="70" rx="8" fill="#1f2432" stroke="#22c55e"/>
  <text x="95" y="150" text-anchor="middle" font-size="12" fill="#e8eaf0">🎤 Émetteur</text>
  <text x="95" y="170" text-anchor="middle" font-size="11" fill="#9aa2b5">sangle / cravate</text>
  <line x1="150" y1="155" x2="240" y2="155" stroke="#9aa2b5" stroke-width="2" stroke-dasharray="2 6"/>
  <path d="M250 155 q20 -40 40 0 q20 40 40 0 q20 -40 40 0" fill="none" stroke="#f59e0b" stroke-width="2"/>
  <text x="320" y="110" text-anchor="middle" font-size="12" fill="#f59e0b">liaison radio (UHF)</text>
  <rect x="410" y="120" width="110" height="70" rx="8" fill="#1f2432" stroke="#22c55e"/>
  <text x="465" y="150" text-anchor="middle" font-size="12" fill="#e8eaf0">Récepteur</text>
  <text x="465" y="170" text-anchor="middle" font-size="11" fill="#9aa2b5">diversité 2 antennes</text>
  <line x1="520" y1="155" x2="590" y2="155" stroke="#22c55e" stroke-width="2"/>
  <text x="590" y="145" text-anchor="end" font-size="11" fill="#9aa2b5">→ console</text>
  <rect x="40" y="230" width="560" height="70" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="258" font-weight="bold" fill="#e8eaf0">Réflexes HF</text>
    <text x="60" y="280">• Pile neuve à chaque représentation</text>
    <text x="300" y="258">• Gérer les fréquences (anti-intermodulation)</text>
    <text x="300" y="280">• Squelch + antennes visibles depuis la scène</text>
  </g>
</svg>`
  },

  "son-eq": {
    caption: "Égalisation : couper ce qui gêne ; Compression : lisser la dynamique",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <line x1="60" y1="140" x2="290" y2="140" stroke="#2a3040" stroke-dasharray="4 3"/>
  <path d="M60 130 q60 -4 90 -8 q15 60 30 0 q20 12 110 8" fill="none" stroke="#f59e0b" stroke-width="3"/>
  <text x="150" y="182" font-size="11" fill="#f59e0b">creux : on atténue</text>
  <text x="60" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">EQ : creuser la fréquence fautive</text>
  <text x="60" y="250" font-size="12" fill="#9aa2b5">• Graves : 20–250 Hz</text>
  <text x="60" y="268" font-size="12" fill="#9aa2b5">• Médiums : 250 Hz–4 kHz</text>
  <text x="60" y="286" font-size="12" fill="#9aa2b5">• Aigus : 4–20 kHz</text>
  <rect x="330" y="40" width="270" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <path d="M350 220 h80 q20 -90 60 -120 h90" fill="none" stroke="#22c55e" stroke-width="3"/>
  <line x1="410" y1="60" x2="410" y2="230" stroke="#2a3040" stroke-dasharray="4 3"/>
  <text x="350" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">Compresseur : seuil et réduction</text>
  <text x="410" y="52" text-anchor="middle" font-size="11" fill="#9aa2b5">seuil</text>
  <text x="528" y="90" font-size="11" fill="#22c55e">signal réduit</text>
  <text x="360" y="262" font-size="9.8" fill="#9aa2b5">Ratio 3:1 à 4:1, attaque moyenne : voix et batterie</text>
  <text x="320" y="300" text-anchor="middle" font-size="13" fill="#f59e0b">Règle : EQ pour corriger, compression pour stabiliser — toujours dans cet ordre</text>
</svg>`
  }
});

/* ---------------- Fiche : la boîte de direct (DI) ---------------- */

Object.assign(DIAGRAMS, {

  "son-di": {
    caption: "La boîte de direct : adaptation d'impédance, sortie XLR vers la console, sortie link vers l'ampli",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="13" text-anchor="middle">
    <rect x="30" y="60" width="100" height="56" rx="8" fill="#1f2432" stroke="#38bdf8"/>
    <text x="80" y="84" fill="#e8eaf0">🎸 Guitare</text>
    <text x="80" y="103" font-size="11" fill="#9aa2b5">sortie Hi-Z</text>
    <rect x="160" y="40" width="180" height="96" rx="8" fill="#1f2432" stroke="#f59e0b" stroke-width="2"/>
    <text x="250" y="63" font-weight="bold" fill="#f59e0b">BOÎTIER DI</text>
    <text x="250" y="84" font-size="11" fill="#9aa2b5">adaptation d'impédance</text>
    <text x="250" y="102" font-size="11" fill="#9aa2b5">asymétrique → symétrique</text>
    <text x="250" y="122" font-size="11" fill="#f59e0b">ground lift anti-ronflette</text>
    <rect x="370" y="40" width="150" height="60" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="445" y="63" fill="#e8eaf0">Console</text>
    <text x="445" y="82" font-size="11" fill="#9aa2b5">entrée micro XLR</text>
    <rect x="170" y="190" width="160" height="56" rx="8" fill="#1f2432" stroke="#22c55e"/>
    <text x="250" y="213" fill="#e8eaf0">Ampli guitare</text>
    <text x="250" y="232" font-size="11" fill="#9aa2b5">le musicien garde son son</text>
  </g>
  <g stroke="#22c55e" stroke-width="2" fill="#22c55e">
    <line x1="130" y1="88" x2="156" y2="88"/><polygon points="160,88 152,84 152,92"/>
  </g>
  <g stroke="#f59e0b" stroke-width="2" fill="#f59e0b">
    <line x1="340" y1="70" x2="366" y2="70"/><polygon points="370,70 362,66 362,74"/>
    <line x1="250" y1="136" x2="250" y2="186"/><polygon points="250,190 246,182 254,182"/>
  </g>
  <text x="262" y="170" font-size="11" fill="#f59e0b">link (thru)</text>
  <text x="445" y="118" font-size="11" fill="#9aa2b5">signal propre</text>
  <text x="445" y="133" font-size="11" fill="#9aa2b5">sur 20–30 m</text>
  <text x="80" y="134" font-size="10.5" fill="#9aa2b5">signal faible, fragile</text>
  <text x="320" y="278" text-anchor="middle" font-size="12" fill="#9aa2b5">Entrée DI : très haute impédance (~1 MΩ) • Sortie XLR : basse impédance symétrique</text>
  <text x="320" y="300" text-anchor="middle" font-size="12.5" fill="#e8eaf0">La DI rend le signal instrument compatible avec une entrée micro de console</text>
</svg>`
  }

});
