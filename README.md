# Formascène 🎭

Application web de formation pour **techniciens de scène** — électricité, son, lumière, vidéo et audiovisuel.

## Contenu

| Module | Sujets couverts |
|---|---|
| ⚡ Électricité | Grandeurs fondamentales, mono/triphasé, sécurité (différentiels 30 mA, consignation), distributions, disjoncteurs et fusibles, câbles et sections, connecteurs de puissance |
| 🎚️ Son | Chaîne audio, microphonie et directivités, retours et façade, niveaux (dBu/dBFS/headroom), systèmes HF, EQ et compression, câblage (XLR, jack, Dante) |
| 💡 Lumière | Projecteurs (PAR, PC, découpe…), DMX512, gradateurs, préheat et tungstène, couleur et gels, LED et courbes de gradation, conduite et plan de feu, accroche et sécurité mécanique |
| 🎥 Vidéo & Audiovisuel | Chaîne de captation, exposition (ouverture/obturation/ISO), switch et diffusion, étalonnage, écrans et projection, enregistrement et streaming, sécurité plateau |

Chaque module contient des **fiches de cours illustrées** (schémas techniques vectoriels intégrés, consultables hors ligne) et un **quiz de validation noté** (seuil conseillé : 75 %).

## Fonctionnalités

- Navigation par fiches avec suivi de complétion
- Quiz à choix multiples avec corrigé détaillé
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
