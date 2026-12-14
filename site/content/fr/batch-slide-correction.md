## Comparez plusieurs cadrages

Examinez la première photo, une photo au milieu et la dernière. Réutilisez les points uniquement si la projection occupe la même position relative. Créez un autre groupe après un changement de place, de zoom, d’orientation ou d’écran.

## Choisissez une photo de référence

1. Cliquez sur **Redresser**. Choisissez une diapositive claire dont les quatre coins sont visibles et ajustez les points avec la loupe.
2. Sélectionnez les photos dont le cadrage est identique. Choisissez **Copier les coins**, puis **Appliquer à la sélection**. Étendez le réglage aux pages suivantes uniquement si l’appareil est resté en place.
3. Vérifiez chaque contour copié, en particulier le dernier. Une fois les coins copiés, la page est marquée comme ajustée manuellement et l’alerte de vérification disparaît. Contrôlez les bords même sans alerte. Relancez la détection ou déplacez les points sur les vues décalées, puis régénérez le PDF.

## Reproduire le traitement avec Python

Suivez les [exemples de traitement par lot](/docs/examples/). Vérifiez la planche de vignettes, corrigez les coins dans `manual_review.html` et exportez le JSON. Passez ce fichier à `--manual` et choisissez un nouveau dossier de sortie.

Si un HEIC et un JPG portent le même nom, gardez les extensions dans le [fichier de coordonnées](/docs/output-schema/#manual-corner-input).
