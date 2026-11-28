# Formascène 🎭

Application web de formation pour **techniciens de scène** — électricité, son, lumière, vidéo et audiovisuel.

## Contenu

| Module | Sujets couverts |
|---|---|
| ⚡ Électricité | Grandeurs fondamentales, mono/triphasé, sécurité (différentiels 30 mA, consignation), distributions de scène |
| 🎚️ Son | Chaîne audio, microphonie, retours et façade, câblage (XLR, jack, Dante) |
| 💡 Lumière | Projecteurs (PAR, PC, découpe…), DMX512, gradation, conduite et plan de feu |
| 🎥 Vidéo & Audiovisuel | Chaîne de captation, switch et diffusion, enregistrement et streaming, sécurité plateau |

Chaque module contient **4 fiches de cours** et un **quiz de validation noté** (seuil conseillé : 75 %).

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
├── index.html    # Page principale
├── styles.css    # Styles (thème sombre, responsive)
├── app.js        # Logique SPA : navigation, quiz, progression
└── data.js       # Contenu pédagogique : fiches + quiz (modifiable)
```

## Personnaliser le contenu

Tout le contenu pédagogique se trouve dans `data.js`. Pour ajouter une fiche,
ajouter un objet au tableau `lessons` du module concerné ; pour ajouter une question,
un objet au tableau `quiz` (`q`, `choices`, `answer` = index de la bonne réponse).

## Avertissement

Support pédagogique : ne remplace pas les habilitations électriques, la réglementation
en vigueur ni les consignes de sécurité de l'établissement.
