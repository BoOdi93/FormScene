/* =====================================================================
   Formascène — Illustrations SVG des fiches
   Partie 2 : Lumière + Vidéo
   ===================================================================== */

Object.assign(DIAGRAMS, {

  /* ---------------- Lumière ---------------- */

  "lumi-projecteurs": {
    caption: "Symboles des plans de feu (style plandefeu.fr) : projecteurs pointés vers le bas",
    svg: `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img">
  <g text-anchor="middle">
    <path d="M60 82 Q60 54 85 54 Q110 54 110 82" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="60" y1="82" x2="110" y2="82" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="60" y1="82" x2="60" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="110" y1="82" x2="110" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <text x="85" y="140" font-size="13" font-weight="bold" fill="#e8eaf0">PAR</text>
    <text x="85" y="160" font-size="12" fill="#9aa2b5">faisceau intense, couleur</text>
    <rect x="185" y="56" width="40" height="56" rx="2" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="185" y1="96" x2="225" y2="96" stroke="#8b5cf6" stroke-width="1.5"/>
    <rect x="255" y="56" width="40" height="56" rx="2" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
    <path d="M255 92 q5 -6 10 0 q5 6 10 0 q5 -6 10 0 q5 6 10 0" fill="none" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="240" y="140" font-size="13" font-weight="bold" fill="#e8eaf0">PC / Fresnel</text>
    <text x="240" y="160" font-size="12" fill="#9aa2b5">doux, homogène, théâtre</text>
    <rect x="382" y="50" width="36" height="80" rx="2" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="382" y1="84" x2="390" y2="84" stroke="#8b5cf6" stroke-width="1.5"/>
    <line x1="410" y1="84" x2="418" y2="84" stroke="#8b5cf6" stroke-width="1.5"/>
    <line x1="382" y1="122" x2="390" y2="122" stroke="#8b5cf6" stroke-width="1.5"/>
    <line x1="410" y1="122" x2="418" y2="122" stroke="#8b5cf6" stroke-width="1.5"/>
    <text x="400" y="140" font-size="13" font-weight="bold" fill="#e8eaf0">Découpe (profile)</text>
    <text x="400" y="160" font-size="12" fill="#9aa2b5">volets, gobos, image nette</text>
    <line x1="555" y1="48" x2="555" y2="60" stroke="#8b5cf6" stroke-width="2"/>
    <rect x="529" y="60" width="52" height="22" rx="6" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="541" y1="71" x2="569" y2="71" stroke="#8b5cf6" stroke-width="1.5"/>
    <line x1="555" y1="82" x2="555" y2="92" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="555" y1="92" x2="538" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="555" y1="92" x2="572" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="555" y1="92" x2="555" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="534" y1="112" x2="542" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="568" y1="112" x2="576" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <line x1="551" y1="112" x2="559" y2="112" stroke="#8b5cf6" stroke-width="2"/>
    <text x="555" y="140" font-size="13" font-weight="bold" fill="#e8eaf0">Poursuite</text>
    <text x="555" y="160" font-size="12" fill="#9aa2b5">piloté à la main</text>
  </g>
  <text x="320" y="244" text-anchor="middle" font-size="11" fill="#9aa2b5">cyclorama (fond de scène)</text>
  <line x1="50" y1="252" x2="590" y2="252" stroke="#9aa2b5" stroke-width="4"/>
  <g stroke="#8b5cf6" stroke-width="1.5" opacity="0.7">
    <line x1="170" y1="270" x2="150" y2="252"/>
    <line x1="220" y1="270" x2="240" y2="252"/>
    <line x1="250" y1="270" x2="225" y2="252"/>
    <line x1="300" y1="270" x2="325" y2="252"/>
    <line x1="330" y1="270" x2="300" y2="252"/>
    <line x1="380" y1="270" x2="410" y2="252"/>
  </g>
  <rect x="150" y="270" width="300" height="18" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
  <line x1="225" y1="270" x2="225" y2="288" stroke="#8b5cf6" stroke-width="1.5"/>
  <line x1="300" y1="270" x2="300" y2="288" stroke="#8b5cf6" stroke-width="1.5"/>
  <line x1="375" y1="270" x2="375" y2="288" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="465" y="284" font-size="12.5" font-weight="bold" fill="#e8eaf0">Horiziode (rampe au sol)</text>
  <rect x="40" y="310" width="560" height="96" rx="8" fill="#181c26" stroke="#2a3040"/>
  <text x="60" y="334" font-size="12.5" font-weight="bold" fill="#e8eaf0">Température de couleur :</text>
  <text x="60" y="356" font-size="12" fill="#9aa2b5">• tungstène ≈ 3200 K — lumière du jour ≈ 5600 K</text>
  <text x="60" y="376" font-size="12" fill="#9aa2b5">• Horiziode : éclaire le fond de scène — DEC : découpe elliptique</text>
  <text x="60" y="396" font-size="12" fill="#9aa2b5">• toujours une élingue en hauteur</text>
</svg>`
  },

  "lumi-dmx": {
    caption: "Ligne DMX512 en bus : adresses de départ et terminaison 120 Ω sur le dernier appareil",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="30" y="120" width="110" height="70" rx="8" fill="#1f2432" stroke="#8b5cf6"/>
  <text x="85" y="150" text-anchor="middle" font-size="13" font-weight="bold" fill="#8b5cf6">Console</text>
  <text x="85" y="170" text-anchor="middle" font-size="11" fill="#9aa2b5">univers 512 canaux</text>
  <line x1="140" y1="155" x2="190" y2="155" stroke="#9aa2b5" stroke-width="3"/>
  <g>
    <rect x="190" y="110" width="90" height="90" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="235" y="145" text-anchor="middle" font-size="13" fill="#e8eaf0">PAR LED</text>
    <text x="235" y="168" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">A001</text>
    <text x="235" y="186" text-anchor="middle" font-size="11" fill="#9aa2b5">7 canaux</text>
    <line x1="280" y1="155" x2="330" y2="155" stroke="#9aa2b5" stroke-width="3"/>
    <rect x="330" y="110" width="90" height="90" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="375" y="145" text-anchor="middle" font-size="13" fill="#e8eaf0">Découpe</text>
    <text x="375" y="168" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">A009</text>
    <text x="375" y="186" text-anchor="middle" font-size="11" fill="#9aa2b5">8 canaux</text>
    <line x1="420" y1="155" x2="470" y2="155" stroke="#9aa2b5" stroke-width="3"/>
    <rect x="470" y="110" width="90" height="90" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="515" y="145" text-anchor="middle" font-size="13" fill="#e8eaf0">Découpe</text>
    <text x="515" y="168" text-anchor="middle" font-size="12" font-weight="bold" fill="#f59e0b">A017</text>
    <text x="515" y="186" text-anchor="middle" font-size="11" fill="#9aa2b5">8 canaux</text>
    <line x1="560" y1="155" x2="600" y2="155" stroke="#9aa2b5" stroke-width="3"/>
    <rect x="600" y="140" width="18" height="30" rx="3" fill="#ef4444"/>
    <text x="596" y="196" text-anchor="end" font-size="11" fill="#ef4444">120 Ω</text>
  </g>
  <rect x="30" y="230" width="580" height="70" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="50" y="258" font-weight="bold" fill="#e8eaf0">À retenir</text>
    <text x="50" y="280">• Même adresse = même comportement (symétries)</text>
    <text x="360" y="258" font-size="8.8">• 90 % des « appareils HS » : erreur d'adresse ou de mode</text>
    <text x="360" y="280" font-size="9.5">• Gros systèmes : Art-Net / sACN, nodes et splitteurs</text>
  </g>
</svg>`
  },

  "lumi-gradateur": {
    caption: "Gradateur : découpage de phase, charge max par circuit, préheat du filament",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="50" width="250" height="160" rx="10" fill="none" stroke="#2a3040"/>
  <line x1="60" y1="130" x2="270" y2="130" stroke="#2a3040"/>
  <path d="M60 130 h40 q10 -45 20 0 q10 45 20 0 h30 q10 -30 20 0 q10 30 20 0 h30 q10 -18 20 0 q10 18 20 0 h20" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
  <text x="60" y="42" font-size="13" font-weight="bold" fill="#e8eaf0">Découpage de phase</text>
  <text x="60" y="183" font-size="12" fill="#9aa2b5">le triac retarde l'allumage :</text>
  <text x="60" y="203" font-size="12" fill="#9aa2b5">moins de tension = moins d'intensité</text>
  <rect x="340" y="50" width="260" height="160" rx="10" fill="none" stroke="#2a3040"/>
  <text x="360" y="42" font-size="13" font-weight="bold" fill="#e8eaf0">Circuit gradé</text>
  <g font-size="12" fill="#9aa2b5">
    <text x="360" y="70">• Disjoncteur par circuit : 10 A ≈ 2300 W</text>
    <text x="360" y="94">• Respecter la charge max par circuit</text>
    <text x="360" y="118">• Gradation tungstène = rouge qui ressort</text>
    <text x="360" y="142">• (température de couleur qui baisse)</text>
  </g>
  <rect x="40" y="230" width="560" height="70" rx="10" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.4)"/>
  <g font-size="12" fill="#fbbf24">
    <text x="60" y="258" font-weight="bold" fill="#e8eaf0">Préheat</text>
    <text x="130" y="258">tension résiduelle à 0 % pour garder le filament tiède</text>
    <text x="130" y="280">→ évite l'apparition de filament et prolonge la vie des lampes tungstène</text>
  </g>
</svg>`
  },

  "lumi-kelvin": {
    caption: "Température de couleur : de la bougie à la lumière du jour",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <defs>
    <linearGradient id="kelvinbar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ff9a3c"/>
      <stop offset="0.35" stop-color="#ffd9a0"/>
      <stop offset="0.65" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#cfe4ff"/>
    </linearGradient>
  </defs>
  <rect x="60" y="90" width="520" height="50" rx="8" fill="url(#kelvinbar)"/>
  <g font-size="12" fill="#9aa2b5" text-anchor="middle">
    <text x="90" y="165">Bougie</text><text x="90" y="182" fill="#e8eaf0">~1900 K</text>
    <text x="240" y="165">Tungstène</text><text x="240" y="182" fill="#e8eaf0">3200 K</text>
    <text x="400" y="165">Fluorescent</text><text x="400" y="182" fill="#e8eaf0">~4000 K</text>
    <text x="560" y="165">Jour</text><text x="560" y="182" fill="#e8eaf0">5600 K</text>
  </g>
  <g stroke="#e8eaf0" stroke-width="2">
    <line x1="90" y1="140" x2="90" y2="148"/>
    <line x1="240" y1="140" x2="240" y2="148"/>
    <line x1="400" y1="140" x2="400" y2="148"/>
    <line x1="560" y1="140" x2="560" y2="148"/>
  </g>
  <rect x="40" y="215" width="560" height="80" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="243" font-weight="bold" fill="#e8eaf0">Sur scène</text>
    <text x="60" y="266">• Mélanger tungstène et LED = couleurs hétérogènes → ajuster les LED vers 3200 K</text>
    <text x="60" y="286">• Gels (filtres) : convertir ou colorer — congé, saturés, CTB/CTO</text>
  </g>
</svg>`
  },

  "lumi-led": {
    caption: "Gradation LED : 16 bits évite les sauts d'intensité à bas régime",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="270" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <text x="55" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">8 bits : paliers visibles</text>
  <path d="M60 220 h30 v-30 h30 v-34 h30 v-38 h30 v-40 h30 v-36 h30 v-30 h30 v-8 h30" fill="none" stroke="#ef4444" stroke-width="2.5"/>
  <line x1="60" y1="220" x2="300" y2="220" stroke="#2a3040"/>
  <text x="180" y="234" text-anchor="middle" font-size="12" fill="#9aa2b5">intensité croissante →</text>
  <rect x="330" y="40" width="270" height="200" rx="10" fill="none" stroke="#2a3040"/>
  <text x="345" y="34" font-size="13" font-weight="bold" fill="#e8eaf0">16 bits : courbe lisse</text>
  <path d="M350 220 q60 -10 100 -50 q60 -70 130 -120" fill="none" stroke="#22c55e" stroke-width="2.5"/>
  <line x1="350" y1="220" x2="590" y2="220" stroke="#2a3040"/>
  <text x="460" y="234" text-anchor="middle" font-size="12" fill="#9aa2b5">intensité croissante →</text>
  <rect x="40" y="240" width="560" height="60" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="266" font-weight="bold" fill="#e8eaf0">LED</text>
    <text x="110" y="266">la gradation se fait dans l'appareil (mode et courbe de dimming à configurer)</text>
    <text x="110" y="288">consommation faible, mais adresses DMX plus longues (RGBW = 4+ canaux)</text>
  </g>
</svg>`
  },

  "lumi-patch": {
    caption: "Plan de feu (patch) : chaque projecteur ↔ circuit ↔ canal de commande",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g font-size="12">
    <rect x="40" y="40" width="560" height="34" rx="6" fill="#1f2432" stroke="#2a3040"/>
    <text x="60" y="62" font-weight="bold" fill="#e8eaf0">Projecteur</text>
    <text x="240" y="62" font-weight="bold" fill="#e8eaf0">Circuit</text>
    <text x="360" y="62" font-weight="bold" fill="#e8eaf0">Canal DMX</text>
    <text x="480" y="62" font-weight="bold" fill="#e8eaf0">Usage</text>
    <rect x="40" y="80" width="560" height="30" rx="6" fill="#181c26"/>
    <text x="60" y="100" fill="#e8eaf0">Découpe n°1 (perche 1)</text><text x="240" y="100" fill="#f59e0b">21</text><text x="360" y="100" fill="#8b5cf6">A001</text><text x="480" y="100" fill="#9aa2b5">comédien principal</text>
    <rect x="40" y="114" width="560" height="30" rx="6" fill="#1f2432"/>
    <text x="60" y="134" fill="#e8eaf0">Découpe n°2 (perche 1)</text><text x="240" y="134" fill="#f59e0b">22</text><text x="360" y="134" fill="#8b5cf6">A009</text><text x="480" y="134" fill="#9aa2b5">comédien principal</text>
    <rect x="40" y="148" width="560" height="30" rx="6" fill="#181c26"/>
    <text x="60" y="168" fill="#e8eaf0">PAR LED haut. gauche</text><text x="240" y="168" fill="#f59e0b">31</text><text x="360" y="168" fill="#8b5cf6">A017</text><text x="480" y="168" fill="#9aa2b5">ambiance</text>
    <rect x="40" y="182" width="560" height="30" rx="6" fill="#1f2432"/>
    <text x="60" y="202" fill="#e8eaf0">Horiziode</text><text x="240" y="202" fill="#f59e0b">40–42</text><text x="360" y="202" fill="#8b5cf6">A033</text><text x="480" y="202" fill="#9aa2b5">fond de scène</text>
    <rect x="40" y="216" width="560" height="30" rx="6" fill="#181c26"/>
    <text x="60" y="236" fill="#e8eaf0">Poursuite</text><text x="240" y="236" fill="#f59e0b">50</text><text x="360" y="236" fill="#8b5cf6">A045</text><text x="480" y="236" fill="#9aa2b5">chase « Go » régisseur</text>
  </g>
  <text x="320" y="285" text-anchor="middle" font-size="11.4" fill="#f59e0b">Le plan de feu est le document de référence de toute l'équipe lumière — tenu à jour, imprimé en régie</text>
  <text x="320" y="306" text-anchor="middle" font-size="12" fill="#9aa2b5">Conduire = enchaîner les cues (états mémorisés) sur le « Go » du régisseur</text>
</svg>`
  },

  "lumi-truss": {
    caption: "Accroche en hauteur : collier de fixation + élingue de sécurité obligatoires",
    svg: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="50" width="560" height="26" rx="4" fill="#1f2432" stroke="#9aa2b5"/>
  <path d="M60 63 h520 M60 53 v20 M520 53 v20" stroke="#2a3040"/>
  <text x="560" y="42" font-size="12" fill="#9aa2b5">tube / truss</text>
  <path d="M200 76 v20" stroke="#9aa2b5" stroke-width="3"/>
  <circle cx="200" cy="100" r="6" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <rect x="165" y="106" width="70" height="46" rx="6" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
  <path d="M235 120 l26 9 l-26 9 z" fill="#f59e0b"/>
  <path d="M170 106 q-20 -18 6 -30" fill="none" stroke="#ef4444" stroke-width="3"/>
  <circle cx="178" cy="74" r="5" fill="none" stroke="#ef4444" stroke-width="2"/>
  <text x="120" y="66" font-size="12" font-weight="bold" fill="#ef4444">élingue</text>
  <path d="M260 76 v20" stroke="#9aa2b5" stroke-width="3"/>
  <rect x="225" y="106" width="70" height="46" rx="6" fill="#1f2432" stroke="#8b5cf6" stroke-width="2"/>
  <path d="M295 120 l26 9 l-26 9 z" fill="#f59e0b"/>
  <path d="M232 106 q-20 -18 6 -30" fill="none" stroke="#ef4444" stroke-width="3"/>
  <rect x="60" y="200" width="520" height="150" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="80" y="226" font-weight="bold" fill="#e8eaf0">Pré-rig : checklist</text>
    <text x="80" y="250">• Plan d'accroche respecté</text>
    <text x="80" y="270">• élingues vérifiées</text>
    <text x="80" y="290">• grilles de protection en place</text>
    <text x="80" y="310">• Gants pour les projecteurs chauds</text>
    <text x="80" y="330">• circuits et adresses testés avant la répétition</text>
  </g>
</svg>`
  },

  /* ---------------- Vidéo ---------------- */

  "video-captation": {
    caption: "Chaîne de captation : des caméras au diffuseur final",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g text-anchor="middle" font-size="13">
    <rect x="30" y="50" width="100" height="60" rx="8" fill="#1f2432" stroke="#3b82f6"/>
    <text x="80" y="86" fill="#e8eaf0">🎥 Cam 1</text>
    <rect x="30" y="130" width="100" height="60" rx="8" fill="#1f2432" stroke="#3b82f6"/>
    <text x="80" y="166" fill="#e8eaf0">🎥 Cam 2</text>
    <rect x="30" y="210" width="100" height="60" rx="8" fill="#1f2432" stroke="#3b82f6"/>
    <text x="80" y="238" fill="#e8eaf0">▶ Playback</text>
    <text x="80" y="258" font-size="11" fill="#9aa2b5">bandes, videos</text>
  </g>
  <g stroke="#3b82f6" stroke-width="2" fill="#3b82f6">
    <line x1="130" y1="80" x2="216" y2="145"/><polygon points="220,148 210,148 215,140"/>
    <line x1="130" y1="160" x2="216" y2="160"/><polygon points="220,160 212,156 212,164"/>
    <line x1="130" y1="240" x2="216" y2="175"/><polygon points="220,172 210,171 214,180"/>
  </g>
  <rect x="220" y="120" width="130" height="80" rx="10" fill="#1f2432" stroke="#3b82f6"/>
  <text x="285" y="155" text-anchor="middle" font-size="14" font-weight="bold" fill="#3b82f6">Switch</text>
  <text x="285" y="178" text-anchor="middle" font-size="11" fill="#9aa2b5">mélangeur + keys</text>
  <g stroke="#3b82f6" stroke-width="2" fill="#3b82f6">
    <line x1="350" y1="145" x2="430" y2="95"/><polygon points="434,92 425,92 429,101"/>
    <line x1="350" y1="160" x2="430" y2="160"/><polygon points="434,160 426,156 426,164"/>
    <line x1="350" y1="175" x2="430" y2="225"/><polygon points="434,228 426,222 425,231"/>
  </g>
  <g text-anchor="middle" font-size="13">
    <rect x="435" y="60" width="150" height="64" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="510" y="84" fill="#e8eaf0">🖥 Diffusion</text>
    <text x="510" y="104" font-size="11" fill="#9aa2b5">écrans LED,</text>
  <text x="510" y="119" font-size="11" fill="#9aa2b5">projection</text>
    <rect x="435" y="132" width="150" height="56" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="510" y="156" fill="#e8eaf0">⏺ Enregistrement</text>
    <text x="510" y="176" font-size="11" fill="#9aa2b5">PGM + iso caméras</text>
    <rect x="435" y="204" width="150" height="64" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="510" y="228" fill="#e8eaf0">📡 Streaming</text>
    <text x="510" y="248" font-size="11" fill="#9aa2b5">encodeur +</text>
  <text x="510" y="263" font-size="11" fill="#9aa2b5">liaison dédiée</text>
  </g>
  <text x="320" y="278" text-anchor="middle" font-size="12" fill="#9aa2b5">HD : 1920×1080</text>
  <text x="320" y="296" text-anchor="middle" font-size="12" fill="#9aa2b5">UHD : 3840×2160</text>
  <text x="320" y="314" text-anchor="middle" font-size="12" fill="#9aa2b5">cadences 25p / 50i / 50p en Europe</text>
</svg>`
  },

  "video-exposition": {
    caption: "Triangle d'exposition : ouverture, obturation, ISO",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <polygon points="320,50 470,250 170,250" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" stroke-width="2"/>
  <g text-anchor="middle">
    <text x="320" y="110" font-size="15" font-weight="bold" fill="#3b82f6">Ouverture</text>
    <text x="320" y="130" font-size="12" fill="#9aa2b5">f/2.8 ⇄ f/11 — profondeur de champ</text>
    <text x="200" y="235" font-size="15" font-weight="bold" fill="#22c55e">Obturation</text>
    <text x="200" y="255" font-size="12" fill="#9aa2b5">≈ 2× la cadence (1/50 s en 25p)</text>
    <text x="445" y="235" font-size="15" font-weight="bold" fill="#f59e0b">Gain / ISO</text>
    <text x="445" y="255" font-size="12" fill="#9aa2b5">monter = + lumineux</text>
  <text x="445" y="271" font-size="12" fill="#9aa2b5">mais + bruit</text>
  </g>
  <rect x="40" y="270" width="560" height="36" rx="8" fill="#181c26" stroke="#2a3040"/>
  <text x="320" y="293" text-anchor="middle" font-size="11.2" fill="#e8eaf0">Surveiller le zébra (sur-exposition) et le scopes — en spectacle, la lumière change à chaque scène</text>
</svg>`
  },

  "video-switch": {
    caption: "En régie : PGM (diffusé), PVW (prévisualisation) et sources au cut",
    svg: `<svg viewBox="0 0 640 352" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="260" height="150" rx="10" fill="#1f2432" stroke="#ef4444" stroke-width="2"/>
  <text x="60" y="66" font-size="13" font-weight="bold" fill="#ef4444">PGM — programme</text>
  <rect x="60" y="80" width="220" height="90" fill="#0f1117" stroke="#2a3040"/>
  <circle cx="120" cy="125" r="20" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <text x="120" y="131" text-anchor="middle" font-size="14">🎥</text>
  <text x="220" y="128" text-anchor="middle" font-size="12" fill="#9aa2b5">ce qui est diffusé</text>
  <rect x="340" y="40" width="260" height="150" rx="10" fill="#1f2432" stroke="#22c55e" stroke-width="2"/>
  <text x="360" y="66" font-size="13" font-weight="bold" fill="#22c55e">PVW — prévisualisation</text>
  <rect x="360" y="80" width="220" height="90" fill="#0f1117" stroke="#2a3040"/>
  <circle cx="420" cy="125" r="20" fill="none" stroke="#e8eaf0" stroke-width="2"/>
  <text x="420" y="131" text-anchor="middle" font-size="14">🎥</text>
  <text x="520" y="128" text-anchor="middle" font-size="12" fill="#9aa2b5">la prochaine source</text>
  <rect x="40" y="210" width="560" height="138" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="234" font-weight="bold" fill="#e8eaf0">Transitions et sources</text>
    <text x="60" y="256">• Cut (net)</text>
    <text x="60" y="274">• Mix (fondu)</text>
    <text x="60" y="292">• Wipe (balayage)</text>
    <text x="60" y="310">• Key (incrustation : cartons, sous-titres)</text>
    <text x="60" y="334">Genlock : toutes les sources synchronisées pour éviter les sauts d'image</text>
  </g>
</svg>`
  },

  "video-scopes": {
    caption: "Waveform monitor et balance des blancs : mesurer plutôt que deviner",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="40" y="40" width="290" height="190" rx="10" fill="#0f1117" stroke="#2a3040"/>
  <g font-size="11" fill="#9aa2b5">
    <text x="52" y="60">100 IRE</text><text x="52" y="126">50</text><text x="52" y="212">0</text>
  </g>
  <line x1="100" y1="56" x2="320" y2="56" stroke="#2a3040" stroke-dasharray="4 3"/>
  <line x1="100" y1="122" x2="320" y2="122" stroke="#2a3040" stroke-dasharray="4 3"/>
  <line x1="100" y1="208" x2="320" y2="208" stroke="#2a3040" stroke-dasharray="4 3"/>
  <path d="M110 190 q30 -60 60 -40 q30 20 50 -50 q20 80 40 -20 q20 60 50 10 q10 -20 10 60" fill="none" stroke="#22c55e" stroke-width="2"/>
  <text x="185" y="232" text-anchor="middle" font-size="12" fill="#e8eaf0">Waveform : luminance de l'image</text>
  <rect x="360" y="40" width="240" height="190" rx="10" fill="#0f1117" stroke="#2a3040"/>
  <g text-anchor="middle" font-size="11">
    <rect x="390" y="120" width="50" height="50" fill="#ffb380"/>
    <rect x="455" y="120" width="50" height="50" fill="#8a8a8a"/>
    <rect x="520" y="120" width="50" height="50" fill="#80b3ff"/>
    <text x="415" y="112" fill="#9aa2b5">3200 K</text>
    <text x="480" y="112" fill="#9aa2b5">gris neutre</text>
    <text x="545" y="112" fill="#9aa2b5">5600 K</text>
    <text x="480" y="196" fill="#e8eaf0">Étalonner sur carte grise</text>
    <text x="480" y="214" fill="#9aa2b5">sous la lumière</text>
  <text x="480" y="230" fill="#9aa2b5">de la scène</text>
  </g>
  <text x="320" y="270" text-anchor="middle" font-size="13" fill="#3b82f6">La scène mélange tungstène (3200 K) et LED variables : équilibrer chaque caméra</text>
  <text x="320" y="294" text-anchor="middle" font-size="12" fill="#9aa2b5">Talkback entre régie vidéo et caméramans : indispensable en multi-caméras</text>
</svg>`
  },

  "video-ecran": {
    caption: "Projection : calculer la distance ; écran LED : harmoniser les fréquences",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="60" width="60" height="46" rx="6" fill="#1f2432" stroke="#3b82f6" stroke-width="2"/>
  <text x="90" y="128" text-anchor="middle" font-size="12" fill="#e8eaf0">Vidéoprojecteur</text>
  <polygon points="130,83 300,55 300,111" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="300" y="45" width="90" height="76" rx="4" fill="#1f2432" stroke="#e8eaf0"/>
  <text x="345" y="140" text-anchor="middle" font-size="12" fill="#e8eaf0">Écran</text>
  <line x1="90" y1="160" x2="345" y2="160" stroke="#9aa2b5" stroke-width="2"/>
  <polygon points="345,160 336,156 336,164" fill="#9aa2b5"/>
  <text x="215" y="182" text-anchor="middle" font-size="12" fill="#f59e0b">distance de projection = largeur image × facteur de lentille</text>
  <rect x="430" y="40" width="180" height="140" rx="8" fill="#181c26" stroke="#2a3040"/>
  <g stroke="#ef4444" stroke-width="1.5" fill="none">
    <path d="M450 70 q20 -12 40 0 q20 12 40 0 q20 -12 40 0"/>
    <path d="M450 95 q20 12 40 0 q20 -12 40 0 q20 12 40 0"/>
    <path d="M450 120 q20 -12 40 0 q20 12 40 0 q20 -12 40 0"/>
  </g>
  <text x="520" y="165" text-anchor="middle" font-size="12" fill="#ef4444">muaré (fréquences LED)</text>
  <rect x="40" y="210" width="560" height="100" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="238" font-weight="bold" fill="#e8eaf0">Câblage vidéo</text>
    <text x="60" y="260">• SDI : professionnel, longue distance</text>
    <text x="60" y="280">• 12G-SDI pour la 4K</text>
    <text x="60" y="300">• HDMI : courte distance — au-delà, utiliser des extender HDBaseT ou fibre</text>
  </g>
</svg>`
  },

  "video-workflow": {
    caption: "Enregistrement : iso caméras, codecs adaptés et sauvegarde 3-2-1",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <g text-anchor="middle" font-size="12">
    <rect x="40" y="60" width="110" height="60" rx="8" fill="#1f2432" stroke="#3b82f6"/>
    <text x="95" y="86" fill="#e8eaf0">💾 Cartes SD</text>
    <text x="95" y="106" font-size="11" fill="#9aa2b5">PGM + iso</text>
    <line x1="150" y1="90" x2="200" y2="90" stroke="#3b82f6" stroke-width="2"/><polygon points="204,90 196,86 196,94" fill="#3b82f6"/>
    <rect x="205" y="60" width="120" height="60" rx="8" fill="#1f2432" stroke="#2a3040"/>
    <text x="265" y="86" fill="#e8eaf0">Vérification</text>
    <text x="265" y="106" font-size="11" fill="#9aa2b5">lecture + copies</text>
    <line x1="325" y1="90" x2="375" y2="90" stroke="#3b82f6" stroke-width="2"/><polygon points="379,90 371,86 371,94" fill="#3b82f6"/>
    <rect x="380" y="60" width="220" height="84" rx="8" fill="rgba(34,197,94,0.1)" stroke="#22c55e"/>
    <text x="490" y="82" font-weight="bold" fill="#22c55e">Règle 3-2-1</text>
  <text x="490" y="102" font-size="11" fill="#9aa2b5">• 3 copies</text>
  <text x="490" y="120" font-size="11" fill="#9aa2b5">• 2 supports</text>
  <text x="490" y="138" font-size="11" fill="#9aa2b5">• 1 hors site</text>
  </g>
  <rect x="40" y="150" width="270" height="130" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="60" y="178" font-weight="bold" fill="#e8eaf0">Codecs</text>
    <text x="60" y="202">• ProRes / DNxHD : montage</text>
    <text x="60" y="224">• H.264 / H.265 : diffusion, web</text>
    <text x="60" y="246">• Dimensionner débit + espace disque</text>
    <text x="60" y="268">   avant le tournage</text>
  </g>
  <rect x="330" y="150" width="270" height="130" rx="10" fill="#181c26" stroke="#2a3040"/>
  <g font-size="12" fill="#9aa2b5">
    <text x="350" y="178" font-weight="bold" fill="#e8eaf0">Streaming</text>
    <text x="350" y="202">• 6–10 Mbps montant pour du 1080p</text>
    <text x="350" y="224">• Connexion filaire dédiée</text>
    <text x="350" y="246">• Encodage temps réel (OBS, boîtier)</text>
    <text x="350" y="268">• Son : mix console + ambiance</text>
  </g>
</svg>`
  },

  "video-talkback": {
    caption: "Communication plateau : canaux talkback par métier et vocabulaire standard",
    svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="60" y="50" width="200" height="220" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="160" y="82" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">RÉGIE VIDÉO</text>
  <g font-size="12" fill="#9aa2b5">
    <text x="80" y="116">• Conduite des cuts</text>
    <text x="80" y="140">• Feuille de conduite :</text>
    <text x="80" y="160">   séquences, sources, cartons</text>
    <text x="80" y="188">• Envoi des rushes :</text>
    <text x="80" y="208">   sauvegarde, vérification,</text>
    <text x="80" y="228">   rendu matériel</text>
  </g>
  <rect x="380" y="50" width="200" height="220" rx="10" fill="#1f2432" stroke="#2a3040"/>
  <text x="480" y="82" text-anchor="middle" font-size="14" font-weight="bold" fill="#e8eaf0">PLATEAU</text>
  <g font-size="12" fill="#9aa2b5">
    <text x="400" y="116">• Caméramans (pieds lestés)</text>
    <text x="400" y="140">• Câbles gainés / rampes</text>
    <text x="400" y="164">• Écrans suspendus : étude</text>
    <text x="400" y="184">   de charge + élingues + surettes</text>
  </g>
  <g stroke="#3b82f6" stroke-width="2">
    <line x1="260" y1="110" x2="380" y2="110"/><polygon points="384,110 376,106 376,114" fill="#3b82f6"/>
    <line x1="380" y1="150" x2="260" y2="150"/><polygon points="256,150 264,146 264,154" fill="#3b82f6"/>
    <line x1="260" y1="190" x2="380" y2="190"/><polygon points="384,190 376,186 376,194" fill="#3b82f6"/>
  </g>
  <g font-size="11" fill="#3b82f6">
    <text x="292" y="102">Canal A : vidéo</text>
    <text x="292" y="142">Canal B : son</text>
    <text x="288" y="182">Canal C : plateau</text>
  </g>
  <text x="320" y="300" text-anchor="middle" font-size="13" fill="#e8eaf0">Vocabulaire : « Caméra 1, cadre large… » → « Cut 1 »</text>
</svg>`
  }
});
