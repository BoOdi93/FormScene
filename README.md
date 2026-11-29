# Formascène 🎭

Application web de formation pour **techniciens de scène** — électricité, son, lumière, vidéo, audiovisuel, sécurité et organisation d'événement.

> 🎧 **DantePrep** — un deuxième site, frère de Formascène, est inclus dans [`dante/`](dante/) :
> préparation à la **certification Dante (Audinate)** — accessible depuis le module **Son**.
>
> ⚡ **FormaElec** — un troisième site, inclus dans [`formaelec/`](formaelec/) :
> préparation à la **formation théorique aux habilitations électriques (NF C 18-510)** — accessible depuis le module **Électricité**.
>
> 🏗️ **FormaCaces** — un quatrième site, inclus dans [`formacaces/`](formacaces/) :
> préparation aux **CACES engins et levage (R486, R489, R483/R490)** — accessible depuis le module **Sécurité & organisation**.
>
> 🦺 **FormaHab** — un cinquième site, inclus dans [`formahab/`](formahab/) :
> préparation aux **habilitations B0 / B0V / BS (NF C 18-510)** — accessible depuis le module **Électricité** —
> et aux **autorisations ATEX et AIPR** — accessibles depuis le module **Sécurité & organisation**.
>
> 📡 **FormaWorkbench** — un sixième site, inclus dans [`formaworkbench/`](formaworkbench/) :
> maîtriser **Wireless Workbench (Shure)** — inventaire, scan RF, intermodulation, coordination des
> fréquences, monitoring — accessible depuis le module **Son**.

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
- **Sous-fiches de glossaire** : les notions clés de chaque fiche sont cliquables (soulignées) et ouvrent une fenêtre dédiée avec définition claire et schéma explicatif (280 sous-fiches au total, bouton retour)
- **Schémas interactifs** : dans chaque fiche, les éléments du schéma sont cliquables (528 points d'explication) — chaque élément ouvre une sous-fiche avec définition et explication scientifique
- Quiz à choix multiples : aucune indication pendant le quiz — au récapitulatif final, chaque réponse (✔ verte ou ✘ rouge) est un lien cliquable qui ouvre une fenêtre « Corrigé » rappelant la bonne réponse et l'expliquant (93 questions expliquées sur les 9 modules)
- **Liens croisés** : DantePrep et FormaWorkbench (Wireless Workbench) s'ouvrent depuis le module Son, FormaElec et FormaHab (B0/B0V/BS) depuis le module Électricité, FormaCaces et FormaHab (ATEX/AIPR) depuis le module Sécurité (et les cinq renvoient vers Formascène)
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

---

# FormaElec ⚡ — Habilitation électrique

Un troisième site, même modèle, pour préparer la **formation théorique aux habilitations électriques**
(norme **NF C 18-510**, art. R. 4544-9 et suivants du Code du travail) — le domaine qui mène aux
habilitations B0, B1V, B2V, BR, BC, BE.

Ouvrir [`formaelec/index.html`](formaelec/index.html) dans un navigateur (ou en GitHub Pages : `…/FormScene/formaelec/`).

## Contenu FormaElec

| Module | Sujets couverts |
|---|---|
| ⚡ Dangers de l'électricité | Courant et corps humain (seuils 10/30/75 mA), électrisation et électrocution, arc électrique, contact direct / indirect, incendie d'origine électrique |
| 📜 Les habilitations | Cadre légal (Code du travail + NF C 18-510), zones d'environnement et ZVR, indices B0/H0/B1V/B2V/BR/BC/BE, titre d'habilitation et recyclage (MAC) |
| 🔒 La consignation | Pourquoi consigner, les 5 étapes (séparation, condamnation, identification, VAT, MALT/CC), VAT homologuée et permis de consignation, déconsignation |
| 🧤 EPI et bonnes pratiques | Gants isolants (classes 00 à 2) et EPI, outillage isolé 1000 V et mesure CAT III, distances de sécurité et balisage, conduite à tenir en cas d'accident |

**16 fiches illustrées**, **40 questions de quiz** (toutes expliquées) et **36 sous-fiches de glossaire** en français.

> ⚠️ **Important :** contrairement à la certification Dante (délivrée par Audinate), l'habilitation
> électrique n'est **pas un certificat en ligne** : elle est délivrée par l'employeur après une
> formation théorique **et pratique**. FormaElec prépare à la partie théorique — il ne remplace
> ni la formation, ni le titre.

La progression FormaElec est sauvegardée séparément (clé `formaelec-progress-v1` du localStorage).

# FormaCaces 🏗️ — Engins & levage

Un quatrième site, même modèle, pour préparer les **CACES engins et manutention** :
nacelles **R486**, chariots **R489**, grues mobiles **R483** et grues auxiliaires **R490**.

Ouvrir [`formacaces/index.html`](formacaces/index.html) dans un navigateur (ou en GitHub Pages : `…/FormScene/formacaces/`).

## Contenu FormaCaces

| Module | Sujets couverts |
|---|---|
| 🪢 Bases du levage et élingage | CMU (marquage, maillon le plus faible), élingues et règle des angles (60° = 100 %, max 120°), manille / crochet / palan, organisation d'un levage (chef de manœuvre, essai à faible hauteur) |
| 🚧 Nacelles PEMP — R486 | Catégories A (mât) / B (bras articulé), vérifications journalières et périodiques, sol et vent, harnais / longe / ancrage au point constructeur |
| 🚜 Chariots élévateurs — R489 | Catégories 1A/1B/2A/2B/3/4/5/7, triangle de stabilité et porte-à-faux, circulation et piétons, fin de service |
| 🏗️ Grues mobiles et auxiliaires — R483/R490 | Référentiels A treillis / B télescopique / R490, stabilisateurs et plaques, tables de charges, élingage et signaux, zone de danger |

**16 fiches illustrées**, **40 questions de quiz** (toutes expliquées) et **28 sous-fiches de glossaire** en français.

> ⚠️ **Important :** le CACES est un **certificat délivré par le Cnam** (test théorique + pratique,
> validité 5 ans). Il **atteste d'une capacité** mais n'autorise pas la conduite à lui seul :
> c'est l'**employeur** qui autorise, par l'autorisation de conduite. FormaCaces est un support
> de préparation — il ne remplace ni la formation, ni le test.

La progression FormaCaces est sauvegardée séparément (clé `formacaces-progress-v1` du localStorage).

# FormaHab 🦺 — Habilitations & autorisations de travail

Un cinquième site, même modèle, pour préparer les **habilitations et autorisations** du technicien de scène :
**B0 / B0V** (exécutant non électricien), **BS** (proximité des lignes aériennes), **ATEX** (atmosphères
explosives) et **AIPR** (intervention à proximité des réseaux).

Ouvrir [`formahab/index.html`](formahab/index.html) dans un navigateur (ou en GitHub Pages : `…/FormScene/formahab/`).

## Contenu FormaHab

| Module | Sujets couverts |
|---|---|
| 🔌 B0 / B0V — Exécutant non électricien | Tâches élémentaires (brancher, alimenter), interdits (tableaux, armoires), consignation et VAT, travail au voisinage et ZVR (0,50 m) |
| ⚡ BS — Proximité des lignes aériennes | Limite de proximité et distance de sécurité, amorçage à distance, écran rigide protecteur / filets, guidage et signaleur, conduite en cas de contact |
| 💥 ATEX — Zones explosives | Atmosphère explosive et triangle du feu, zonage 0/1/2 (gaz) et 20/21/22 (poussières), marquage Ex et catégories, DRPCE et comportement en zone |
| 🚧 AIPR — Réseaux enterrés et aériens | Catégories A/B/C, DT-DICT et guichet unique, détection et dégagements mécaniques (0,50 m), conduite en cas d'endommagement |

**16 fiches illustrées**, **40 questions de quiz** (toutes expliquées) et **27 sous-fiches de glossaire** en français.

> ⚠️ **Important :** contrairement au CACES (certificat du Cnam), l'**habilitation est délivrée par
> l'employeur** (NF C 18-510), tout comme les autorisations **ATEX** et **AIPR**. FormaHab prépare
> à la partie théorique : la formation ne vaut pas habilitation.

La progression FormaHab est sauvegardée séparément (clé `formahab-progress-v1` du localStorage).

---

# FormaWorkbench 📡 — Maîtriser Wireless Workbench (Shure)

Un site de formation au logiciel **Wireless Workbench** de Shure (gratuit) : gestion des systèmes HF
sans fil — inventaire du parc, scan RF, intermodulation, coordination des fréquences, déploiement,
monitoring temps réel et Show Mode.

Ouvrir [`formaworkbench/index.html`](formaworkbench/index.html) dans un navigateur (ou en GitHub Pages : `…/FormScene/formaworkbench/`).

## Contenu FormaWorkbench

| Module | Fiches |
|---|---|
| 📡 Prise en main de WWB | Présentation (gratuit, réseau), installation et connexion Ethernet/PoE, inventaire du parc, espaces de travail (Inventory, Coordination, Monitor, Show Modes) |
| 📶 Coordination RF et show | Scan RF (canaux TV, plateau monté), intermodulation (2f₁−f₂…), Calculate Compatibility et Deploy, monitoring / walk test / Show Mode |
| 📻 Parc HF : gammes et antennes | Gammes Shure (SLX-D, QLX-D, ULX-D, Axient Digital), in-ear PSM1000+, antennes (log-périodique, hélice, omni) et placement, coupleurs, rack HF |

**12 fiches illustrées**, **30 questions de quiz** (toutes expliquées) et **24 sous-fiches de glossaire** en français.

> ⚠️ **Support indépendant :** Wireless Workbench est édité par **Shure** — pour les téléchargements
> et la documentation officielle : shure.com. Ce site est un support pédagogique de préparation.

La progression FormaWorkbench est sauvegardée séparément (clé `formaworkbench-progress-v1` du localStorage).
