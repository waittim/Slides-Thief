## Rapport de détection {#detection-report}

`slide_lens_report.json` contient le dossier d’entrée, le chemin du PDF, `source_slide_ratio`, `output_page_ratio` et les dimensions de sortie. `batch_summary` compte les résultats préliminaires et fiables. Chaque position estimée de l’appareil comprend l’orientation, un quadrilatère normalisé, le nombre de photos, l’écart quadratique moyen et un score de cohérence. Chaque diapositive indique les chemins source et destination, la méthode de détection, l’indice de confiance, l’état de vérification et les quatre coins de la photo.

## Données de vérification manuelle {#manual-review-data}

`manual_review.html` intègre les données et charge les JPEG du dossier voisin `manual_review_images/`. `manual_review_data.json` en est une copie destinée aux scripts. La modifier ne change pas la page. `origWidth`, `origHeight` et `sourceQuad` décrivent l’original. `assetWidth`, `assetHeight` et `assetQuad` décrivent l’aperçu. Déplacez les points et exportez `manual_quads.json` pour obtenir les coordonnées en pixels de l’original attendues par `--manual`.

## Saisie manuelle des coins {#manual-corner-input}

`--manual` accepte un objet JSON dont chaque clé est un nom de fichier avec ou sans extension. Chaque valeur contient quatre paires `[x, y]` en pixels de l’original. Indiquez les coins dans cet ordre : en haut à gauche, en haut à droite, en bas à droite, puis en bas à gauche.

Pour une image `001.jpg` de 1000 × 600, enregistrez ces données dans `manual_quads.json`. Depuis le coin supérieur gauche, X augmente vers la droite et Y vers le bas. Mesurez les coins de vos propres photos et [relancez le traitement](/docs/examples/#manual-correction-pass) avec ce fichier.

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

Le navigateur et la CLI cherchent le nom complet, puis un nom unique sans extension, puis un nom JPEG unique issu d’un ancien export HEIC ou HEIF. Si `IMG_001.HEIC` et `IMG_001.jpg` coexistent, indiquez les deux noms complets. `IMG_001` est ambigu et `IMG_001.jpg` désigne le JPEG. Deux clés ne peuvent pas désigner la même photo.

Les coordonnées doivent être finies et former un quadrilatère convexe. Le dépassement permis sur chaque bord vaut 30 % de la largeur ou de la hauteur, arrondi au pixel le plus proche, les demi-pixels étant arrondis à l’entier supérieur. Pour 1000 × 600, X va de −300 à 1300 et Y de −180 à 780, bornes comprises.

- [`slide-lens-report.schema.json`](/schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](/schemas/manual-quads.schema.json)
