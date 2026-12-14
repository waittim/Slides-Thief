export default {
  open: "Ouvrir l’éditeur",
  start: "Redresser vos photos",
  navigation: "Navigation du site",
  privacy: "Confidentialité",
  before: "Avant",
  after: "Après",
  beforeAlt: "Diapositive photographiée de biais, entourée d’une bordure sombre",
  afterAlt: "La même diapositive au format 16:9 avec le texte et les graphiques à l’horizontale",
  caption: "Voici la diapositive après le réglage des quatre coins. Pour vous exercer, choisissez « Essayer avec un exemple » dans l’éditeur.",
  notice: "Les cookies de Google Analytics sont activés par défaut aux États-Unis, en Australie et en Nouvelle-Zélande. Ailleurs ou si votre position est inconnue, Google reçoit uniquement des données de visite sans cookies en attendant votre choix. Acceptez pour autoriser ces cookies ou refusez pour arrêter la mesure.",
  samplePdf: "Ouvrir le PDF d’exemple",
  examples: {
    "slide-photos-to-pdf/": [
      "Trois diapositives de biais avec des courbes verte, bleue et rouge",
      "Trois diapositives redressées dans l’ordre de 01 à 03",
      "Ces diapositives simulées donnent un PDF de trois pages. Vérifiez que la première diapositive porte le numéro 01 et que la courbe rouge de la diapositive 03 est entière.",
    ],
    "perspective-correction/": [
      "Trois coins visibles et un quatrième point sous la photo",
      "Graphique redressé avec un triangle blanc en bas à gauche",
      "Sur ce schéma, la bande sombre est hors cadre. Les pointillés se rejoignent au point 4. Le blanc correspond à la partie manquante de la photo.",
    ],
    "batch-slide-correction/": [
      "Trois contours numérotés avec un changement d’angle sur la dernière vue",
      "Trois graphiques redressés avec des axes horizontaux",
      "Dans cet exemple, les coins des diapositives 01 et 02 sont au même endroit. Sur la diapositive 03, le bord supérieur penche de l’autre côté. Ajustez son contour séparément.",
    ],
    "heic-to-pdf/": [
      "Photo HEIC prise de biais montrant les phases de la Lune",
      "Sept lunes alignées après correction au format 16:9",
      "Observez la pleine lune dans le PDF. Si elle paraît ovale, vérifiez les proportions de la source avant de déplacer les coins. La photo a été générée par IA puis traitée par Slides Thief dans le navigateur.",
    ],
    "whiteboard-to-pdf/": [
      "Tableau avec des rayons colorés et un reflet en haut à droite",
      "Schéma redressé au format 2:1 avec des flèches colorées et le reflet visible",
      "Le porte-feutres est hors du cadre corrigé. Le reflet reste au-dessus des flèches. S’il masque le texte, reprenez la photo. La photo a été générée par IA puis traitée par Slides Thief dans le navigateur.",
    ],
    "document-scanner/": [
      "Feuille de géométrie avec une ombre sur le dernier exercice",
      "Page A4 en noir et blanc où le triangle et les chiffres restent lisibles",
      "Comparez les petits nombres 12 et 13 dans la zone d’ombre. Si des traits fins disparaissent, gardez la version couleur. La photo a été générée par IA puis traitée par Slides Thief dans le navigateur.",
    ],
  },
  pages: {
    "guides/": [
      "Guides de correction des photos et de création de PDF",
      "Choisissez la méthode adaptée à vos photos, qu’il s’agisse d’une feuille, d’un cours entier ou de notes au tableau.",
    ],
    "slide-photos-to-pdf/": [
      "Réunir les photos d’un cours dans un seul PDF",
      "Redressez les diapositives, remettez-les dans l’ordre et choisissez un format de page pour la lecture à l’écran ou l’impression.",
    ],
    "perspective-correction/": [
      "Corriger la perspective à l’aide des quatre coins",
      "Rectifiez une image en trapèze, situez un coin hors cadre et vérifiez les proportions pour éviter de déformer le texte.",
    ],
    "heic-to-pdf/": [
      "Convertir en PDF les photos HEIC prises avec un iPhone",
      "Importez les photos HEIC sur votre appareil, redressez les diapositives et repérez les bords coupés ou les schémas déformés dans le PDF.",
    ],
    "document-scanner/": [
      "Numériser un document papier dans le navigateur",
      "Redressez la feuille, atténuez les ombres et choisissez la couleur ou le noir et blanc pour imprimer un PDF au format A4 ou Lettre.",
    ],
    "whiteboard-to-pdf/": [
      "Conserver les notes d’un tableau blanc en PDF",
      "Évitez les reflets, préservez les traits de couleur et réglez les proportions d’un tableau très large.",
    ],
    "batch-slide-correction/": [
      "Redresser un lot de photos de diapositives prises du même endroit",
      "Réutilisez les coins quand le cadrage reste stable et vérifiez les prises de vue décalées dans l’éditeur ou en ligne de commande.",
    ],
    "docs/": [
      "Documentation en français",
      "Retrouvez les formats acceptés, le traitement par lot avec Python, la vérification manuelle et les rapports JSON.",
    ],
    "docs/faq/": [
      "Questions fréquentes",
      "Consultez les réponses sur la confidentialité, les formats, les dimensions du PDF, les langues et la correction des photos.",
    ],
    "docs/cli/": [
      "Corriger des diapositives en ligne de commande avec Python",
      "Traitez un dossier de photos avec Slides Thief. Consultez les fichiers produits, les rapports d’aspect et la liste des options.",
    ],
    "docs/examples/": [
      "Exemples en ligne de commande pour diapositives et feuilles A4",
      "Traitez trois photos avec Python, vérifiez les coins, comparez deux exports et numérisez une feuille A4 en portrait.",
    ],
    "docs/output-schema/": [
      "Fichiers JSON en entrée et en sortie",
      "Lisez le rapport de détection, distinguez les coordonnées de la photo de celles de l’aperçu et préparez le fichier de correction.",
    ],
  },
} as const;
