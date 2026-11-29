/* =====================================================================
   FormaElec — Contenu pédagogique
   Préparation à la formation aux habilitations électriques (NF C 18-510)
   Support d'entraînement : la délivrance du titre relève de l'employeur.
   ===================================================================== */

const MODULES = [
  {
    id: "danger",
    icon: "⚡",
    title: "Dangers de l'électricité",
    subtitle: "Courant et corps humain, électrisation, arc électrique, incendie",
    color: "#f59e0b",
    lessons: [
      {
        title: "Le courant et le corps humain",
        figure: "ef-corps",
        body: [
          "Le danger, c'est le <b>courant</b> qui traverse le corps, pas la <b>tension</b> en soi. La tension impose le courant selon la <b>résistance</b> du corps (loi d'Ohm) : sous 230 V avec un corps à 1 000 Ω, le courant atteint 230 mA — bien au-delà du seuil mortel.",
          "Les seuils à connaître : <b>0,5 mA</b> perception, <b>10 mA</b> tétanisation (impossible de lâcher), <b>30 mA</b> paralysie respiratoire, <b>75 mA</b> et plus : <b>fibrillation</b> ventriculaire.",
          "L'<b>électrisation</b> provoque aussi des brûlures internes le long du trajet du courant (entrée et sortie de la peau sous-estiment toujours la gravité).",
          "Le <b>différentiel</b> 30 mA des distributions de spectacle coupe en moins de 0,3 s : c'est la dernière barrière, pas une excuse pour négliger les autres protections.",
          "À retenir : ce sont des <b>ampère</b> millièmes qui tuent. Aucune intervention ne se fait « juste une seconde » sur un circuit sous tension."
        ]
      },
      {
        title: "Électrisation, électrocution et arc électrique",
        figure: "ef-arc",
        body: [
          "<b>Électrisation</b> = passage du courant dans le corps. <b>Électrocution</b> = électrisation mortelle. Les deux mots ne sont pas interchangeables dans les questions d'examen.",
          "L'<b>arc électrique</b> est le second grand danger : un court-circuit transforme l'air en plasma à environ 20 000 °C. Il brûle la peau et les yeux, projette du métal fondu et produit une surpression (arc blast) qui peut déchiqueter un coffret.",
          "Les arcs surviennent lors des manœuvres sous charge, des connexions défectueuses ou des travaux près de parties actives nues : d'où l'écran facial anti-arc et les vêtements adaptés pour les interventions de dépannage (BR).",
          "Un arc de quelques centaines de millisecondes suffit pour des brûlures au 3ᵉ degré : la distance et les EPI sont les seules protections, le réflexe « je cligne des yeux » ne sauve pas la vue.",
          "En cas d'arc ou d'électrisation, la victime doit toujours être examinée par un médecin : les troubles cardiaques peuvent être différés de plusieurs heures."
        ]
      },
      {
        title: "Contact direct et contact indirect",
        figure: "ef-contacts",
        body: [
          "Le <b>contact direct</b> touche une partie active sous tension : conducteur nu, borne, rail de tableau ouvert. Le <b>contact indirect</b> touche une masse métallique devenue sous tension par défaut d'isolement.",
          "Contre le contact direct : isolation, barrières, enveloppes, distances de sécurité. Contre le contact indirect : mise à la terre des masses + dispositif <b>différentiel</b> qui détecte la fuite et coupe.",
          "Exemple plateau : un gradateur dont l'isolement interne est défaillant rend son châssis métallique dangereux. S'il est correctement relié à la terre, le différentiel coupe immédiatement ; si la terre a été retirée « pour enlever un parasite son », la carcasse reste sous tension en permanence.",
          "Règle absolue : on ne coupe jamais la broche de terre d'une rallonge ou d'une multiprise, même pour supprimer un ronflement — c'est un problème de masse audio à traiter autrement.",
          "Les deux types de contact sont mortels : la différence porte sur la protection qui doit les empêcher, pas sur la gravité."
        ]
      },
      {
        title: "Incendie et environnement de travail",
        figure: "ef-incendie",
        body: [
          "La majorité des feux d'origine électrique naissent d'un <b>échauffement</b> : mauvais serrage, contact oxydé, surcharge prolongée d'une rallonge ou d'un multiprises.",
          "Signes à ne jamais ignorer : odeur de plastique chaud, prise noircie, disjoncteur qui réenclenche. Couper, isoler, faire vérifier — ne jamais « booster » un disjoncteur qui déclenche.",
          "Extinction : extincteur <b>CO₂</b> ou poudre (feux de classe B/C). Jamais d'<b>eau</b> sur une installation sous tension : l'eau est conductrice.",
          "En environnement spectacle, ajoutez les risques annexes : bois et tissus proches des racks, poussière de scène dans les coffrets, câbles sous tapis qui chauffent enroulés.",
          "Après extinction, l'installation reste dangereuse : on la consigne avant toute reprise du câblage."
        ]
      }
    ],
    quiz: [
      { q: "Quel courant provoque la tétanisation (impossible de lâcher le conducteur) ?", choices: ["0,5 mA", "10 mA", "75 mA", "1 A"], answer: 1, expl: "À partir de 10 mA, le courant provoque une contraction musculaire involontaire : la main se referme sur le conducteur et la victime ne peut plus lâcher. 0,5 mA est le seuil de perception, 30 mA la paralysie respiratoire, 75 mA la fibrillation cardiaque." },
      { q: "Que signifie « électrocution » ?", choices: ["Un choc électrique léger", "Une électrisation mortelle", "Un arc électrique sans contact", "Une brûlure de surface"], answer: 1, expl: "Électrisation = passage du courant dans le corps. Électrocution = électrisation qui entraîne la mort. Les deux termes sont systématiquement distingués en examen et dans les rapports d'accident." },
      { q: "Quelle est la température approximative d'un arc électrique ?", choices: ["500 °C", "2 000 °C", "20 000 °C", "100 000 °C"], answer: 2, expl: "Un arc électrique transforme l'air en plasma à environ 20 000 °C (plus chaud que la surface du Soleil). Il provoque brûlures profondes, cécité possible et projections de métal fondu : d'où l'écran facial anti-arc obligatoire pour les interventions au voisinage de parties actives." },
      { q: "Le contact indirect, c'est le contact avec…", choices: ["Un conducteur nu sous tension", "Une masse devenue sous tension par défaut d'isolement", "Un objet en bois", "Le neutre du réseau"], answer: 1, expl: "Contact direct = partie active sous tension (conducteur, borne). Contact indirect = masse métallique normalement sans tension, devenue dangereuse à cause d'un défaut d'isolement. La protection : mise à la terre des masses + différentiel qui détecte la fuite et coupe." },
      { q: "Comment éteindre un feu d'origine électrique sur un tableau BT ?", choices: ["Avec de l'eau en jet pulvérisé", "Avec un extincteur CO₂ ou poudre", "En soufflant dessus", "Avec un chiffon mouillé"], answer: 1, expl: "L'eau est conductrice : elle propage le courant vers la personne qui éteint. On utilise un extincteur CO₂ ou poudre adapté aux feux électriques (classes B/C), et on coupe l'alimentation dès que possible." },
      { q: "Le différentiel 30 mA d'une distribution de spectacle sert à…", choices: ["Stabiliser la tension", "Couper en cas de fuite de courant vers la terre", "Augmenter la puissance disponible", "Protéger contre les surtensions d'orage"], answer: 1, expl: "Le différentiel compare le courant qui part (phase) et celui qui revient (neutre). Un écart de 30 mA signifie une fuite — possiblement à travers un corps humain — et il coupe en moins de 0,3 s, bien avant la fibrillation cardiaque." },
      { q: "Un collègue reçoit une décharge électrique et se sent bien. Que fait-on ?", choices: ["Il continue de travailler", "On lui donne un café et on surveille 5 minutes", "Il doit être examiné par un médecin, obligatoirement", "On attend de voir si ça va mieux ce soir"], answer: 2, expl: "Toute électrisation impose un avis médical : le courant peut provoquer des troubles cardiaques différés de plusieurs heures, invisibles sur le moment. C'est une règle d'or de la conduite à tenir en cas d'accident électrique." },
      { q: "La résistance du corps humain est d'environ…", choices: ["10 Ω", "1 000 Ω", "100 000 Ω", "1 MΩ"], answer: 1, expl: "Le corps présente une résistance de l'ordre de 1 000 à 2 000 Ω (peau sèche). Sous 230 V, la loi d'Ohm donne I = U/R = 230 mA : un courant largement mortel. Peau mouillée = résistance divisée = courant multiplié." },
      { q: "Un disjoncteur déclenche trois fois de suite pendant le montage. Que fait-on ?", choices: ["On le maintient armé pour finir le montage", "On le remplace par du 32 A", "On coupe, on identifie la cause, on fait vérifier le circuit", "On contourne le disjoncteur"], answer: 2, expl: "Un disjoncteur qui déclenche répétitivement signale une surcharge ou un défaut : le réarmer (ou l'agrandir, ou le contourner) supprime le signal d'alerte et expose à un incendie. On coupe, on identifie la cause, on fait vérifier par un électricien habilité." },
      { q: "Pourquoi ne coupe-t-on jamais la broche de terre d'une rallonge ?", choices: ["Pour gagner du poids", "Parce qu'elle fait ronfler le son", "Parce qu'elle assure la protection contre le contact indirect", "Parce qu'elle consomme du courant"], answer: 2, expl: "La terre évacue le courant de défaut vers le sol, ce qui fait déclencher le différentiel en cas de défaut d'isolement. Sans elle, une carcasse métallique défaillante reste sous tension en permanence : risque de contact indirect mortel. Les ronflements se traitent au niveau des masses audio, jamais en supprimant la terre." }
    ]
  },

  {
    id: "habilitation",
    icon: "📜",
    title: "Les habilitations électriques",
    subtitle: "NF C 18-510 : cadre légal, zones d'environnement, indices B0 à BE",
    color: "#38bdf8",
    lessons: [
      {
        title: "Cadre légal : qui fait quoi ?",
        figure: "hb-cadre",
        body: [
          "Le <b>Code du travail</b> (art. R. 4544-9 et suivants) impose la formation du personnel qui effectue des opérations sur des installations électriques ou à leur voisinage.",
          "La <b>NF C 18-510</b> est la norme technique de référence : zones d'environnement, indices d'habilitation, règles de consignation, EPI. Elle est révisée régulièrement (édition 2012, amendements 2020 et 2023).",
          "L'<b>employeur</b> forme, évalue et <b>délivre le titre d'habilitation</b> après avis du formateur. Le travailleur suit la formation et applique les règles : l'habilitation ne s'achète pas, elle se reconnaît.",
          "Attention au piège classique : passer une formation ne donne PAS l'habilitation. Seul le titre délivré par l'employeur fait foi — une attestation de formation n'est qu'un prérequis.",
          "Ce cadre s'applique aussi aux installations provisoires de spectacle : distribution festival, tableaux de régie, fonds de scène."
        ]
      },
      {
        title: "Zones d'environnement et distances",
        figure: "hb-zones",
        body: [
          "La NF C 18-510 classe l'espace autour des parties actives : plus on s'approche, plus l'accès est réglementé.",
          "En basse tension, la zone clé est la <b>zone de voisinage renforcé</b> (ZVR, zone 4) : tableau ouvert, armoire décapotée, travail le long de parties nues sous tension. Y pénétrer exige une habilitation avec l'indice V.",
          "Hors ZVR, le personnel non électricien (B0, H0) peut travailler : monter un décor, tirer des câbles à distance, peindre un mur près d'un tableau fermé.",
          "Les <b>distances de sécurité</b> s'appliquent au corps ET aux objets conducteurs : échelle aluminium, échafaudage, tuyau. En BT, on retient l'ordre de grandeur de 0,3 m.",
          "En pratique festival : ouvrir le tableau de distribution pour raccorder une rallonge = entrer en ZVR = habilitation B1V minimum + EPI, même « juste deux minutes »."
        ]
      },
      {
        title: "Les indices d'habilitation BT",
        figure: "hb-indices",
        body: [
          "<b>B0 / H0</b> : personnel non électricien, travail hors zone de voisinage renforcé. Aucune intervention sur des parties actives.",
          "<b>B1V</b> : exécutant électricien, travaux hors tension en ZVR, sur installation consignée, sous les instructions d'un B2V.",
          "<b>B2V</b> : chargé de travaux — prépare l'intervention, fait consigner par un BC, balise, encadre l'équipe. Le B2V dirige, il ne consigne pas lui-même (sauf s'il est aussi BC).",
          "<b>BR</b> : chargé d'intervention générale BT — dépannages et connexions pour rétablir l'alimentation, avec EPI complets. Il peut consigner pour son propre compte dans certains cas.",
          "<b>BC</b> : chargé de consignation — le seul à séparer, condamner, vérifier et déconsigner. <b>BE</b> : essais, mesurages, vérifications (par indice : Essai, Mesurage, Vérification)."
        ]
      },
      {
        title: "Le titre d'habilitation et le recyclage",
        figure: "hb-titre",
        body: [
          "Le <b>titre d'habilitation</b> est un document nominatif délivré par l'employeur : nom, fonction, indices, domaines (BT/HT), limites, formations suivies, date et visa.",
          "Il reste la propriété de l'entreprise : en cas de changement d'employeur, un nouveau titre est délivré après vérification des acquis.",
          "L'habilitation se <b>recycle</b> : le maintien et l'actualisation des compétences (MAC) se fait en général tous les 3 ans. Sans recyclage, le titre n'est plus valable.",
          "L'employeur peut retirer le titre (comportement dangereux, travail hors périmètre) : c'est une décision de management, pas une sanction disciplinaire classique.",
          "À l'examen, retenez : formation + avis formateur → titre délivré par l'employeur → recyclage périodique. Trois acteurs, une chaîne."
        ]
      }
    ],
    quiz: [
      { q: "Qui délivre le titre d'habilitation électrique ?", choices: ["Le formateur", "L'employeur", "L'INRS", "Le salarié lui-même"], answer: 1, expl: "L'employeur délivre le titre d'habilitation après la formation et l'avis du formateur (art. R. 4544-9 et suivants du Code du travail). Une attestation de formation n'est qu'un prérequis : sans titre délivré par l'employeur, on n'est pas habilité." },
      { q: "Que signifie le sigle NF C 18-510 ?", choices: ["Un arrêté ministériel", "La norme française des opérations sur les installations électriques", "Un type de disjoncteur", "Une classification des extincteurs"], answer: 1, expl: "La NF C 18-510 est la norme française de référence pour toutes les opérations sur les ouvrages et installations électriques : zones d'environnement, indices d'habilitation, consignation, EPI. Le Code du travail en impose les principes." },
      { q: "Qu'est-ce que la zone de voisinage renforcé (ZVR) ?", choices: ["L'espace au-delà de 3 m d'un tableau", "La zone proche de parties actives non protégées (ex. tableau ouvert)", "La régie lumière", "Une zone réservée au public"], answer: 1, expl: "La ZVR (zone 4 en BT) est l'espace proche de parties actives nues non protégées : tableau ouvert, armoire décapotée, ligne aérienne. Y pénétrer exige une habilitation avec l'indice V (B1V, B2V, BR, BC, BE) et les EPI associés." },
      { q: "Un technicien non électricien qui monte un décor loin des tableaux possède quel minimum ?", choices: ["BR", "B0", "BC", "Aucun titre nécessaire"], answer: 1, expl: "B0 (BT) et H0 (HT) sont les habilitations du personnel non électricien travaillant hors zone de voisinage renforcé : montage, câblage à distance, peinture. Aucune ouverture de tableau ni intervention sur des parties actives ne leur est autorisée." },
      { q: "L'habilitation B1V correspond à…", choices: ["Chargé de consignation", "Exécutant électricien, travaux hors tension en ZVR", "Chargé d'intervention générale", "Chargé de travaux"], answer: 1, expl: "B1V = exécutant électricien : il réalise des travaux hors tension sur une installation consignée, en zone de voisinage renforcé, sous les instructions d'un chargé de travaux B2V. L'indice V autorise le travail au voisinage de parties actives." },
      { q: "Qui peut séparer et condamner un circuit pour le mettre hors tension ?", choices: ["Tout B1V", "Le chargé de travaux B2V", "Le chargé de consignation BC (ou BR pour son propre compte)", "Toute personne majeure"], answer: 2, expl: "La consignation est réservée au chargé de consignation (BC). Le BR peut consigner pour son propre compte dans certains cas définis. Le B2V fait consigner par un BC : il ne consigne pas lui-même s'il n'a pas l'indice BC." },
      { q: "Tous les combien d'années se fait en général le recyclage (MAC) des habilitations BT ?", choices: ["1 an", "3 ans", "10 ans", "Jamais, le titre est définitif"], answer: 1, expl: "Le maintien et l'actualisation des compétences (MAC) se fait en général tous les 3 ans en BT (usage courant, recommandation INRS). Sans recyclage dans les délais, le titre n'est plus valable : l'employeur doit le renouveler après nouvelle formation." },
      { q: "Une attestation de formation reçue la semaine dernière permet-elle d'ouvrir un tableau de distribution ?", choices: ["Oui, si la formation datait de moins de 6 mois", "Oui, si le formateur est certifié Qualiopi", "Non : il faut le titre d'habilitation délivré par l'employeur", "Oui, avec accord verbal du régi"], answer: 2, expl: "L'habilitation électrique n'est ni un diplôme ni une attestation : c'est le titre délivré par l'employeur après formation ET avis du formateur. Sans titre nominatif mentionnant l'indice (B1V…), l'ouverture d'un tableau est interdite, même après une formation très récente." },
      { q: "Qu'est-ce qu'un chargé de travaux B2V ne peut PAS faire (sans autre indice) ?", choices: ["Balisser la zone", "Faire consigner par un BC", "Consigner lui-même le circuit", "Encadrer les exécutants B1V"], answer: 2, expl: "Le B2V prépare, balise, encadre et fait consigner par un BC. La consignation elle-même relève du chargé de consignation (BC). C'est une distinction d'examen classique : B2V organise, BC consigne." },
      { q: "Les distances de sécurité s'appliquent-elles aux objets ?", choices: ["Non, uniquement au corps", "Oui : échelle alu, échafaudage, tuyau conducteur compris", "Uniquement en haute tension", "Uniquement la nuit"], answer: 1, expl: "Les distances de sécurité s'appliquent au corps ET aux objets conducteurs : échelle aluminium, échafaudage métallique, tuyau, règle. Un objet conducteur qui franchit la distance crée le même risque d'arc ou de contact qu'une personne. En BT, l'ordre de grandeur est de 0,3 m." }
    ]
  },

  {
    id: "consignation",
    icon: "🔒",
    title: "La consignation",
    subtitle: "Séparation, condamnation, identification, VAT, mise à la terre",
    color: "#ef4444",
    lessons: [
      {
        title: "Pourquoi consigner ?",
        figure: "cs-pourquoi",
        body: [
          "La <b>consignation</b> rend une installation inoffensive pour toute la durée des travaux : elle garantit une absence durable de tension, pas seulement une coupure passagère.",
          "La différence vitale : un circuit simplement coupé peut être réalimenté par n'importe qui à n'importe quel moment (disjoncteur réarmé, automate, groupe de secours). Un circuit consigné ne peut plus l'être : cadenas, clé détenue par les intervenants, balisage.",
          "Elle est obligatoire pour toute intervention hors tension sur un circuit qui n'est pas « rendu hors tension » par construction (débrancher une prise isolée suffit, ouvrir un tableau non).",
          "La consignation est réalisée par le <b>chargé de consignation (BC)</b> : il est le seul à ouvrir, condamner et vérifier. Les autres intervenants reçoivent l'installation consignée via le permis.",
          "À l'examen, une question classique : « une coupure avec cadenas suffit-elle ? » Non — sans VAT, la consignation est invalide."
        ]
      },
      {
        title: "Les 5 étapes de la consignation",
        figure: "cs-etapes",
        body: [
          "Étape 1 — <b>Séparation</b> : ouvrir TOUS les organes de coupure qui peuvent alimenter le circuit, y compris sources secondaires (groupe, onduleur, boucle de secours).",
          "Étape 2 — <b>Condamnation</b> : blocage mécanique en position ouverte (cadenas + béquille) et pancarte. Une clé par intervenant : personne ne peut réalimenter tant qu'une clé est dehors.",
          "Étape 3 — <b>Identification</b> : vérifier qu'on a bien consigné LE circuit sur lequel on va travailler (schéma, repérage, essai avant séparation). Erreur classique : le mauvais disjoncteur dans un tableau mal étiqueté.",
          "Étape 4 — <b>VAT</b> : vérification d'absence de tension sur chaque conducteur actif, avec un vérificateur testé avant et après.",
          "Étape 5 — <b>Mise à la terre et en court-circuit</b> (MALT/CC) : systématique en HT ; en BT elle peut ne pas être requise selon les conditions d'intervention, mais elle reste la dernière barrière. Les 5 étapes se font DANS L'ORDRE, sans en sauter aucune."
        ]
      },
      {
        title: "VAT et permis de consignation",
        figure: "cs-vat",
        body: [
          "La <b>VAT</b> (Vérification d'Absence de Tension) se fait avec un vérificateur dédié homologué (NF EN 61243-3, catégorie CAT III 1000 V) — un multimètre ou un tournevis testeur ne suffit pas.",
          "Séquence obligatoire en 3 temps : <b>tester</b> le VAT sur une source connue (il fonctionne), <b>mesurer</b> chaque conducteur actif entre eux et par rapport à la terre, <b>retester</b> le VAT sur la source connue (il fonctionnait encore).",
          "Le <b>permis de consignation</b> formalise tout : installation, organes ouverts et condamnés, résultat de VAT, noms du BC et du chargé de travaux, dates et signatures.",
          "Le permis est délivré par le BC au chargé de travaux, et restitué à la déconsignation. Sans permis écrit, l'intervention hors tension n'est pas réglementaire.",
          "En cas de plusieurs équipes sur la même installation : étrier multi-cadenas, chaque équipe appose son cadenas, l'organe ne se libère que quand tous sont retirés."
        ]
      },
      {
        title: "Déconsignation",
        figure: "cs-decon",
        body: [
          "La <b>déconsignation</b> est l'opération inverse de la consignation : elle rétablit la tension, donc elle se prépare avec le même soin.",
          "Séquence : vérifier que le chantier est terminé et propre (personnes, outillage, caches retirés), retirer la mise à la terre puis les condamnations (toutes les clés rendues), refermer les enveloppes, informer tout le monde, puis manœuvrer les organes de coupure.",
          "Elle ne se fait qu'après accord de tous les intervenants et restitution du permis de consignation.",
          "Piège de fin de festival : réalimenter un circuit encore en cours de câblage parce qu'on presse le démontage. La déconsignation bâclée est une cause classique d'accident grave.",
          "Après déconsignation, l'installation est à nouveau dangereuse : on la traite comme telle (portes fermées, balisage retiré, tableau verrouillé)."
        ]
      }
    ],
    quiz: [
      { q: "Quelle est la première étape de la consignation ?", choices: ["La VAT", "La condamnation", "La séparation", "La mise à la terre"], answer: 2, expl: "L'ordre est imposé : 1) séparation (ouvrir tous les organes de coupure), 2) condamnation (cadenas), 3) identification, 4) VAT, 5) mise à la terre et en court-circuit. On ne peut ni échanger ni sauter d'étape." },
      { q: "La VAT se mesure avec…", choices: ["Un multimètre quelconque", "Un tournevis testeur", "Un vérificateur d'absence de tension homologué (NF EN 61243-3)", "Une lampe témoin"], answer: 2, expl: "La NF C 18-510 impose un vérificateur d'absence de tension homologué (NF EN 61243-3), de catégorie adaptée (CAT III 1000 V pour les tableaux BT). Un multimètre peut donner des résultats trompeurs (fusible HS, calibre faux) : il ne certifie pas une absence de tension." },
      { q: "Pourquoi teste-t-on le VAT sur une source connue AVANT de mesurer ?", choices: ["Pour le calibrer", "Pour vérifier qu'il fonctionne (et le retester après)", "Pour recharger sa pile", "Pour l'enregistrer auprès de l'employeur"], answer: 1, expl: "La séquence obligatoire : tester le VAT sur une source connue (il détecte bien la tension), mesurer chaque conducteur du circuit consigné, puis retester sur la source connue (il fonctionnait toujours). Un VAT en panne donnerait un faux « 0 V » : consignation invalide et risque de mort." },
      { q: "Un circuit « coupé » mais non consigné reste dangereux parce que…", choices: ["La coupure use le disjoncteur", "Quelqu'un peut le réalimenter à tout moment", "Les câbles refroidissent", "Le différentiel se désamorce"], answer: 1, expl: "Sans condamnation (cadenas + clé détenue) ni permis, n'importe qui peut réarmer le disjoncteur ou brancher une source de secours pendant que vous travaillez. La consignation garantit une absence DURABLE de tension, pas seulement une coupure passagère." },
      { q: "Qui délivre et reprend le permis de consignation ?", choices: ["Le chargé de travaux", "Le chargé de consignation (BC)", "L'employeur", "Le SST"], answer: 1, expl: "Le chargé de consignation établit la consignation, délivre le permis au chargé de travaux et le reprend à la fin. Le permis formalise : installation, organes condamnés, résultat de VAT, noms, dates, signatures." },
      { q: "Plusieurs équipes travaillent sur la même installation consignée. Comment bloque-t-on l'organe de coupure ?", choices: ["Un seul cadenas pour toutes", "Un étrier multi-cadenas : un cadenas par équipe", "Une simple pancarte", "On confie la clé au premier arrivé"], answer: 1, expl: "L'étrier multi-cadenas permet à chaque chargé de consignation (ou chaque équipe) d'apposer son propre cadenas. L'organe ne peut être libéré que lorsque TOUS les cadenas ont été retirés : personne ne peut réalimenter tant qu'une équipe travaille." },
      { q: "Que fait-on juste après la VAT, avant de travailler ?", choices: ["On réarme le disjoncteur", "On retire les cadenas", "On pose la mise à la terre et en court-circuit (quand elle est requise)", "On rallume les lumières"], answer: 2, expl: "Après la vérification d'absence de tension, on met à la terre et en court-circuit les conducteurs actifs (systématique en HT, selon conditions en BT). Si quelqu'un réalimente par erreur, le court-circuit franc déclenche immédiatement la protection : c'est la dernière barrière physique." },
      { q: "La déconsignation commence par…", choices: ["Réarmer le disjoncteur", "Vérifier que le chantier est terminé et propre", "Retirer les cadenas", "Prévenir la sécurité incendie"], answer: 1, expl: "Séquence de déconsignation : vérifier le chantier propre (personnes, outillage, caches), retirer la mise à la terre puis les condamnations (toutes les clés rendues), refermer, informer, puis réalimenter. Réarmer avant d'avoir vérifié expose à électriser les intervenants restés sur le circuit." },
      { q: "L'identification (3ᵉ étape) sert à…", choices: ["Étiqueter les câbles à la fin des travaux", "Vérifier qu'on a consigné LE circuit sur lequel on va travailler", "Identifier les personnes présentes", "Nommer le chargé de consignation"], answer: 1, expl: "L'identification vérifie que l'ouvrage condamné est bien celui sur lequel on doit intervenir : suivi de schéma, repérage, essai avant séparation. Consigner le mauvais disjoncteur dans un tableau mal étiqueté laisse le vrai circuit sous tension : c'est une cause classique d'accident." },
      { q: "Une pancarte « ne pas manœuvrer » sans cadenas constitue une condamnation valide ?", choices: ["Oui, si elle est signée", "Oui, en festival", "Non : la condamnation est un blocage mécanique (cadenas, béquille)", "Oui, si le régi en a connaissance"], answer: 2, expl: "La condamnation = immobilisation mécanique en position d'ouverture : cadenas + béquille, une clé par intervenant. Une pancarte informe mais ne bloque rien : n'importe qui peut manœuvrer l'organe. Cadenas + pancarte + balisage forment l'ensemble." }
    ]
  },

  {
    id: "epi",
    icon: "🧤",
    title: "EPI, distances et conduite à tenir",
    subtitle: "Gants isolants, outillage, distances de sécurité, accident",
    color: "#22c55e",
    lessons: [
      {
        title: "Les EPI de l'électricien",
        figure: "ep-epi",
        body: [
          "Les <b>EPI</b> électriques : <b>gants isolants</b>, écran facial anti-arc, tablier isolant, tapis isolant devant le tableau, casque, vêtements anti-arc.",
          "Les gants se classent par tension maximale d'utilisation : classe 00 (500 V), 0 (1 000 V), 1 (7 500 V), 2 (17 000 V). En BT de spectacle, classe 00 ou 0.",
          "Avant chaque utilisation : test au <b>gonflage</b> (piqures, craquelures, trous). Contrôle périodique réglementaire daté obligatoire. On porte des sur-gants en cuir par-dessus pour protéger l'isolant.",
          "Les EPI sont le DERNIER rempart : ils protègent le corps mais ne rendent jamais une intervention sous tension autorisée. La priorité reste la consignation.",
          "Un EPI non vérifié (gant percé, écran rayé) est un faux sentiment de sécurité : on vérifie avant chaque usage."
        ]
      },
      {
        title: "VAT et outillage isolé",
        figure: "ep-outillage",
        body: [
          "L'<b>outillage isolé</b> (tournevis, pinces, clés) possède une isolation testée à 1 000 V, signalée par une bague colorée normalisée près de la lame.",
          "Les appareils de mesure : VAT dédié pour la vérification d'absence de tension, multimètre et pince ampèremétrique de catégorie <b>CAT III 1000 V</b> minimum pour les tableaux BT, avec fusible interne.",
          "Un multimètre mal calibré ou mal branché peut exploser entre les mains lors d'un court-circuit : catégorie, fusible et pointes protégées se vérifient avant chaque usage.",
          "Règle d'or : jamais d'outillage métallique nu près de parties actives. Un tournevis qui tombe dans un coffret sous tension crée un court-circuit et un arc instantanés.",
          "Câbles de mesure intacts, cosses propres, aucune élingue métallique portée au poignet pendant la mesure."
        ]
      },
      {
        title: "Distances de sécurité et voisinage",
        figure: "ep-distances",
        body: [
          "Les <b>distances de sécurité</b> augmentent avec la tension : ordre de grandeur 0,3 m en BT (jusqu'à 1 kV), 0,5 m en HTA, 1 m et plus en HT — valeurs précises selon la NF C 18-510.",
          "Elles s'appliquent au corps ET aux <b>objets conducteurs</b> : échelle aluminium, échafaudage métallique, tuyau, règle, palette de lampes.",
          "En dessous de la distance, sans consignation, on est en <b>zone de voisinage renforcé</b> : habilitation avec indice V et EPI obligatoires.",
          "Cas concret plateau : soulever une structure métallique près d'une ligne d'alimentation aérienne ou d'un tableau ouvert = franchissement probable de la distance. On consigne ou on dévie l'itinéraire.",
          "Le <b>balisage</b> matérialise ces limites pour toute l'équipe : il protège aussi les non-habilités qui passent à côté."
        ]
      },
      {
        title: "Accident électrique : la conduite à tenir",
        figure: "ep-urgence",
        body: [
          "1 — <b>COUPER</b> : disjoncteur, interrupteur d'ambiance, sectionneur. Ne JAMAIS toucher une victime en contact avec un conducteur : elle est devenue conductrice, vous seriez la deuxième victime.",
          "2 — <b>ALERTER</b> : 15 (SAMU) / 18 (pompiers) / 112. Préciser « accident électrique » : le courant provoque des lésions internes invisibles.",
          "3 — <b>SECOURIR</b> : bilan, position latérale de sécurité si inconscient mais respirant, RCP + <b>DAE</b> si arrêt cardiaque. Un <b>SST</b> formé dans l'équipe fait gagner des minutes décisives.",
          "Dégager une victime collée à un conducteur uniquement avec un objet isolant : manche en bois, câble sec, gants isolants — jamais les mains nues.",
          "Toute victime d'électrisation part à l'examen médical, même si elle se sent bien : les troubles cardiaques peuvent être différés de plusieurs heures."
        ]
      }
    ],
    quiz: [
      { q: "Quelle classe de gants isolants pour travailler en BT jusqu'à 1 000 V ?", choices: ["Classe 00", "Classe 0", "Classe 1", "Classe 2"], answer: 1, expl: "Classe 00 = 500 V, classe 0 = 1 000 V, classe 1 = 7 500 V, classe 2 = 17 000 V. Pour la basse tension jusqu'à 1 000 V (tableaux de distribution BT), on utilise la classe 0 (ou 00 pour 500 V)." },
      { q: "Avant chaque utilisation, on vérifie les gants isolants par…", choices: ["Le test au gonflage", "Un lavage à l'eau chaude", "Une mesure au multimètre", "Le visuel à distance"], answer: 0, expl: "Le test au gonflage : on roule le gant pour le gonfler d'air et on recherche piqures, craquelures, trous. Un gant percé laisse passer le courant. S'y ajoute le contrôle périodique réglementaire daté par un organisme." },
      { q: "Quel appareil utilise-t-on pour vérifier une absence de tension ?", choices: ["Un multimètre standard", "Un VAT homologué", "Une pince ampèremétrique", "Un détecteur de tension sans contact"], answer: 1, expl: "La VAT (Vérification d'Absence de Tension) s'effectue avec un vérificateur homologué NF EN 61243-3, testé avant et après la mesure. Le multimètre n'est pas un dispositif de sécurité (fusible, calibre), et un simple détecteur signale la présence sans certifier l'absence." },
      { q: "Un outillage isolé normalisé est testé à…", choices: ["100 V", "1 000 V", "10 000 V", "Il n'est pas testé"], answer: 1, expl: "L'outillage isolé normalisé (bague colorée) possède une isolation vérifiée à 1 000 V. Il se distingue de l'outillage ordinaire : un tournevis non isolé près de parties actives crée un pont et un arc. En BT, c'est l'outillage de référence des interventions BR." },
      { q: "En basse tension (jusqu'à 1 kV), l'ordre de grandeur de la distance de sécurité est…", choices: ["3 cm", "30 cm", "3 m", "30 m"], answer: 1, expl: "En BT, la distance de voisinage est de l'ordre de 0,3 m (30 cm). Elle augmente avec la tension : 0,5 m en HTA, 1 m et plus en HT. Elle s'applique aussi aux objets conducteurs (échelle alu, échafaudage, tuyau)." },
      { q: "Une victime est collée à un conducteur sous tension. Que fait-on ?", choices: ["On la tire par les vêtements avec les mains nues", "On coupe l'alimentation ou on la dégage avec un objet isolant", "On lui jette de l'eau pour la réveiller", "On attend qu'elle se détache seule"], answer: 1, expl: "Une personne en contact avec un conducteur est devenue conductrice : la toucher fait de vous la deuxième victime. On coupe l'alimentation (disjoncteur, sectionneur) ou on la dégage avec un objet isolant (manche bois, câble sec, gants isolants). Puis on alerte le 15/18/112 en précisant « accident électrique »." },
      { q: "Quel numéro alerter en cas d'accident électrique sur un site de spectacle ?", choices: ["15 / 18 / 112", "Le régisseur seulement", "3939", "Le 114"], answer: 0, expl: "15 (SAMU), 18 (pompiers) ou 112 (numéro européen). On précise « accident électrique » : les secours adaptent leur approche (risque pour eux-mêmes, lésions internes). Le SST de l'équipe enclenche bilan et gestes de secours en attendant." },
      { q: "Un EPI (gants, écran) autorise-t-il à travailler sous tension ?", choices: ["Oui, toujours", "Oui, si l'employeur accepte", "Non : les EPI protègent, ils n'autorisent rien", "Oui, en BT seulement"], answer: 2, expl: "Les EPI sont le dernier rempart, jamais une autorisation. Travailler sous tension exige des conditions précises (BR/BE, analyse de risques, impossibilité de consigner). La priorité reste toujours la consignation : hors tension = zéro risque d'électrisation." },
      { q: "Une échelle aluminium près d'un tableau ouvert, c'est…", choices: ["Sans risque, l'échelle n'est pas branchée", "Un objet conducteur : mêmes distances de sécurité que le corps", "Autorisé si on monte vite", "Interdit seulement en haute tension"], answer: 1, expl: "Les distances de sécurité s'appliquent aux objets conducteurs comme au corps : l'aluminium d'une échelle qui approche des parties actives crée le même risque de contact ou d'arc. On utilise une échelle isolante ou on consigne." },
      { q: "Un collègue a reçu un choc électrique il y a une heure et se sent parfaitement bien. Que fait-on ?", choices: ["Il reprend le travail", "On le rassure, il n'a rien", "Il doit être examiné par un médecin : troubles possibles différés", "On surveille son teint"], answer: 2, expl: "Toute électrisation impose un avis médical : le passage du courant peut provoquer des troubles cardiaques ou des brûlures internes différés de plusieurs heures. C'est une règle systématique de la conduite à tenir, sans exception." }
    ]
  }
];
