export default {
  open: "Ouvrir l’éditeur",
  start: "Redresser vos photos",
  navigation: "Navigation du site",
  privacy: "Confidentialité",
  before: "Avant",
  after: "Après",
  beforeAlt: "Diapositive photographiée de biais, entourée d’une bordure sombre",
  afterAlt: "La même diapositive au format 16:9 avec le texte et les graphiques à l’horizontale",
  caption: "Résultat du réglage des quatre coins. Pour vous exercer, ouvrez l’image d’exemple dans l’éditeur.",
  notice: "Accepter autorise les cookies de Google Analytics. Ils sont activés par défaut aux États-Unis, en Australie et en Nouvelle-Zélande. Ailleurs ou si votre position est inconnue, Google ne reçoit que des signaux de visite sans cookies avant votre choix. Refuser arrête la mesure.",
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
      "Convertir les photos HEIC de l’iPhone en PDF en local",
      "Assemblez des fichiers HEIC, HEIF et JPG dans le navigateur. Gérez les grands lots et respectez les proportions des pages en portrait.",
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
      "Redresser par lot des diapositives prises depuis la même place",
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
      "Exemples de traitement par lot",
      "Traitez des diapositives au format 16:9 puis relancez la commande avec les coordonnées des coins vérifiées à la main.",
    ],
    "docs/output-schema/": [
      "Fichiers JSON en entrée et en sortie",
      "Lisez le rapport de détection, distinguez les coordonnées de la photo de celles de l’aperçu et préparez le fichier de correction.",
    ],
  },
} as const;
