export default {
  heading: "Avis de confidentialité",
  description: "Slides Thief traite vos photos et PDF dans votre navigateur. Découvrez la mesure d’audience, les durées de conservation et les moyens d’exercer vos droits.",
  sections: [
    [
      "Responsable du site et coordonnées",
      "Slides Thief est un projet indépendant de Zekun Wang. Pour toute question ou demande relative à la confidentialité, écrivez à {email}. Ne publiez pas d’informations personnelles dans les tickets publics sur GitHub.",
    ],
    [
      "Photos et PDF",
      "L’application web traite les photos sélectionnées et crée les PDF dans votre navigateur. Elle n’envoie ni les photos originales ni les PDF produits à nos serveurs. L’outil en ligne de commande Python traite également les fichiers sur votre appareil.",
    ],
    [
      "Mesure d’audience",
      "Nous utilisons Google Analytics 4 dans l’éditeur, les guides et la documentation. La page de confidentialité autonome ne charge aucun script de mesure d’audience. Nous vérifions d’abord votre choix enregistré. En l’absence de choix, un service en périphérie du réseau indique uniquement si les cookies de mesure d’audience doivent être activés par défaut. L’application ne conserve ni votre pays ni votre adresse IP. Dans l’Espace économique européen (EEE), au Royaume-Uni et en Suisse, nous vous demandons votre accord avant d’activer ces cookies. Nous le faisons aussi si votre localisation est inconnue ou si le service est indisponible. Dans ces cas, tant que vous n’avez pas choisi, Google reçoit seulement des informations limitées sur la visite, sans lire ni écrire de cookies de mesure d’audience. Dans les autres régions identifiées, notamment à Singapour et à Hong Kong, ces cookies et la mesure complète sont activés par défaut. Même sans cookies, les requêtes adressées à Google peuvent contenir des informations sur le réseau et le navigateur. Accepter autorise ces cookies et la mesure complète. Refuser arrête la mesure. Le stockage publicitaire, l’utilisation de données utilisateur à des fins publicitaires et la personnalisation des annonces restent désactivés.",
      "Avec la mesure complète, nous transmettons les pages vues et des événements de l’éditeur indiquant le nombre d’images importées, la présence de fichiers HEIC/HEIF, le nombre de pages exportées, les débuts de téléchargement, les ajustements des coins et des codes d’erreur de traitement prédéfinis. Les paramètres des événements ne contiennent ni noms ni tailles de fichiers, ni messages d’erreur bruts, ni pixels des photos, ni PDF. Un début de téléchargement indique une tentative de téléchargement ou d’ouverture, sans confirmer l’enregistrement du fichier.",
      "Google Analytics peut aussi traiter des informations sur le navigateur, l’appareil et le réseau, et déposer des cookies de mesure d’audience. Les {policy} décrivent ce traitement. Dans le flux de données du site, la mesure améliorée de Google Analytics se limite aux pages vues. La collecte automatique des téléchargements, recherches internes, interactions avec les formulaires, clics sortants, défilements et interactions vidéo est désactivée.",
    ],
    [
      "Votre choix et la conservation des données",
      "Vous pouvez modifier votre choix dans la boîte de dialogue « {about} » de l’éditeur ou sous « {analytics} » dans les guides et la documentation. Votre navigateur conserve ce choix et sa date en local. Au bout de 180 jours, un accord doit être renouvelé. Seuls des signaux sans cookies sont alors envoyés jusqu’à votre décision. Un refus reste valable jusqu’à ce que vous activiez la mesure ou effaciez les données du site. Refuser arrête la mesure et supprime les cookies Google Analytics accessibles. Une balise déjà chargée reste sur la page jusqu’à son rechargement. Elle ne se charge pas lors des visites suivantes si votre refus est enregistré.",
      "Notre propriété Google Analytics conserve les données des événements pendant 2 mois et celles des utilisateurs pendant 14 mois. Toute nouvelle activité relance la période de conservation des données de l’utilisateur. Ces réglages n’affectent pas la plupart des rapports agrégés. Les règles citées plus haut décrivent le traitement propre à Google. Écrivez à l’adresse indiquée pour toute question sur la conservation ou pour demander, le cas échéant, l’accès à vos données ou leur suppression.",
    ],
    [
      "Vos droits",
      "Selon votre lieu de résidence, vous pouvez disposer de droits d’accès, de rectification et d’effacement de vos données personnelles, de limitation du traitement ou d’opposition à celui-ci, ainsi que du droit de retirer votre consentement lorsqu’il s’applique. Adressez vos demandes en privé à l’adresse ci-dessus. Le cas échéant, vous pouvez également saisir l’autorité locale de protection des données.",
    ],
  ],
} as const;
