# Formascène 🎭

Application web de formation pour **techniciens de scène** — électricité, son, lumière, vidéo, audiovisuel, sécurité et organisation d'événement.

> 🎧 **DantePrep** — un deuxième site, frère de Formascène, est inclus dans [`dante/`](dante/) :
> préparation à la **certification Dante (Audinate)** — voir [la section DantePrep](#danteprep--certification-dante) plus bas.

## Contenu

| Module | Sujets couverts |
|---|---|
| ⚡ Électricité | Grandeurs fondamentales, mono/triphasé, sécurité (différentiels 30 mA, consignation), distributions, disjoncteurs et fusibles, câbles et sections, connecteurs de puissance |
| 🎚️ Son | Chaîne audio, microphonie et directivités, retours et façade, niveaux (dBu/dBFS/headroom), systèmes HF, EQ et compression, câblage (XLR, jack, Dante) |
| 💡 Lumière | Projecteurs (PAR, PC, découpe…), DMX512, gradateurs, préheat et tungstène, couleur et gels, LED et courbes de gradation, conduite et plan de feu, accroche et sécurité mécanique |
| 🎥 Vidéo & Audiovisuel | Chaîne de captation, exposition (ouverture/obturation/ISO), switch et diffusion, étalonnage, écrans et projection, enregistrement et streaming, sécurité plateau |
| 🦺 Sécurité & organisation | Cadre réglementaire et responsabilités, DUERP et évaluation des risques, travail en hauteur et manutention, jauge et gestion des foules, plan d'urgence et secours, flamme et pyrotechnie, feuille de route et communication radio, santé au travail (fatigue, TMS, audition) |

Chaque module contient des **fiches de cours illustrées** (schémas techniques vectoriels intégrés, consultables hors ligne) et un **quiz de validation noté** (seuil conseillé : 75 %).

## Fonctionnalités

- Navigation par fiches avec suivi de complétion
- **Sous-fiches de glossaire** : les notions clés de chaque fiche sont cliquables (soulignées) et ouvrent une fenêtre dédiée avec définition claire et schéma explicatif (163 sous-fiches au total, bouton retour)
- **Schémas interactifs** : dans chaque fiche, les éléments du schéma sont cliquables (272 points d'explication) — chaque élément ouvre une sous-fiche avec définition et explication scientifique
- Quiz à choix multiples : aucune indication pendant le quiz — au récapitulatif final, chaque réponse (✔ verte ou ✘ rouge) est un lien cliquable qui ouvre une fenêtre « Corrigé » rappelant la bonne réponse et l'expliquant (93 questions expliquées sur les 9 modules)
- Progression sauvegardée localement (localStorage) — aucun compte, aucun serveur
- Interface responsive (ordinateur, tablette, mobile)
- 100 % hors ligne : aucun framework, aucune dépendance

## Utilisation

Ouvrir simplement `index.html` dans un navigateur, ou servir le dossier :

```bash
# Optionnel — servir localement
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
formascene/
├── index.html      # Page principale
├── styles.css      # Styles (thème sombre, responsive)
├── app.js          # Logique SPA : navigation, quiz, progression
├── diagrams.js     # Illustrations SVG : électricité + son
├── diagrams2.js    # Illustrations SVG : lumière + vidéo
└── data.js         # Contenu pédagogique : fiches + quiz (modifiable)
```

## Personnaliser le contenu

Tout le contenu pédagogique se trouve dans `data.js`. Pour ajouter une fiche,
ajouter un objet au tableau `lessons` du module concerné ; pour ajouter une question,
un objet au tableau `quiz` (`q`, `choices`, `answer` = index de la bonne réponse).

## Avertissement

Support pédagogique : ne remplace pas les habilitations électriques, la réglementation
en vigueur ni les consignes de sécurité de l'établissement.

---

# DantePrep 🎧🎓 — Certification Dante

Un site indépendant, modelé sur Formascène, pour préparer la **certification Dante délivrée par Audinate**
(inscription gratuite en ligne sur [audinate.com/certify](https://www.audinate.com/certify) — informations
publiiques issues de [getdante.com](https://www.getdante.com)).

Ouvrir [`dante/index.html`](dante/index.html) dans un navigateur (ou en GitHub Pages : `…/FormScene/dante/`).

## Contenu DantePrep

| Module | Sujets couverts |
|---|---|
| 🔵 Niveau 1 | Qu'est-ce que Dante, audio numérique (48 kHz / 24 bits, ~1,5 Mbit/s par canal), réseaux IP de base (DHCP / Auto-IP, mDNS), Dante Controller, horloge PTP (élection, Preferred Master), latence (1 ms par défaut, Latency Monitor), flux et bande passante (unicast 4 canaux ≈ 6 Mbit/s, multicast 8 canaux, fan-out 5 récepteurs) |
| 🟣 Niveau 2 | Adressage IP (DHCP → statique → Auto-IP 169.254.x.x), switchs gérés / VLAN / STP / EEE à désactiver, QoS et valeurs DSCP (PTP 56, audio 46, réservé 34, autre 0), multicast et IGMP (snooping + querier), redondance primaire/secondaire (réseaux séparés, jamais reliés), outils avancés (DVS 64×64, Via, Latency Monitor), dimensionnement de bande passante |
| 🟠 Niveau 3 | PTP avancé (v1 Brooklyn / v2 Ultimo & Brooklyn3), multi-sous-réseaux et routage unicast, Dante Domain Manager (domaines, rôles, journalisation), Dante Director (cloud) et Managed API (automatisation), AES67 et SMPTE ST 2110, sécurité réseau (VLAN, ports mDNS 5353 / PTP 319–320 / audio 14336–14591) |
| 🎓 Examen | Le parcours officiel : inscription gratuite, ordre des niveaux (L1 → L2 → L3 → DDM Administrator), examen QCM en ligne, crédits RU AVIXA / CEU CEDIA (L1 ≈ 5,5 RU, L2 ≈ 8 RU, L3 ≈ 6,25 RU, DDM ≈ 2,75 RU) + **quiz blanc de 12 questions** |

**21 fiches illustrées** (schémas SVG intégrés) et **40 questions de quiz** en français.

## Structure DantePrep

```
dante/
├── index.html      # Page principale DantePrep
├── styles.css      # Styles (même thème sombre, responsive)
├── app.js          # Logique SPA : navigation, quiz, progression
├── diagrams.js     # Illustrations SVG : Niveaux 1 + 2
├── diagrams2.js    # Illustrations SVG : Niveau 3 + examen
└── data.js         # Contenu pédagogique : fiches + quiz (modifiable)
```

La progression DantePrep est sauvegardée séparément de Formascène (clé `danteprep-progress-v1` du localStorage).

> ℹ️ Le contenu est un support de préparation indépendant, basé sur des informations publiques
> (getdante.com, audinate.com). Les valeurs de crédits RU/CEU sont indicatives — vérifiez les
> montants à jour sur le portail officiel de certification Audinate.
