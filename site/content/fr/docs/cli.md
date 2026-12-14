## Installation {#install}

Installez Git et Python 3.9 ou une version ultérieure. Choisissez le bloc correspondant à votre système. Si vous avez déjà le dépôt, ouvrez le terminal à sa racine et sautez les deux premières lignes.

**macOS / Linux**

```bash
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
python3 -m venv .venv
. .venv/bin/activate
python -m pip install .
slides-thief --help
```

**Windows PowerShell**

```powershell
git clone https://github.com/waittim/Slides-Thief.git
cd Slides-Thief
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install .
slides-thief --help
```

Poursuivez avec les [exemples](/docs/examples/) dans le même terminal. Si un nouveau terminal ne reconnaît pas la commande, réactivez l’environnement ou exécutez directement `.venv/bin/slides-thief` ou `.\.venv\Scripts\slides-thief.exe`.

## Objectif {#goal}

Redresser les images compatibles d’un dossier, enregistrer chaque page en JPEG et créer un seul PDF. Remplacez les chemins d’entrée et de sortie de cet exemple.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY \
  --source-ratio 16:9 \
  --output-ratio match-slide \
  --width 2400 \
  --pdf-name flattened_slides.pdf
```

Utilisez un nouveau dossier de sortie à chaque exécution. Vérifiez la présence du PDF, d’au moins une image dans `corrected_images/` et d’un fichier `slide_lens_report.json` valide.

Seuls les fichiers du dossier indiqué sont lus, sans parcourir les sous-dossiers. Le tri alphabétique donne `1.jpg`, `10.jpg`, puis `2.jpg`. Préférez `001.jpg`, `002.jpg` et `010.jpg`. Regroupez les originaux de mêmes proportions.

## Formats acceptés {#supported-input-formats}

JPEG / JPG, PNG, TIFF et HEIC / HEIF. Ces deux derniers nécessitent `sips` sous macOS. Le cache tient compte du chemin et du contenu des originaux. Plusieurs dossiers peuvent donc partager un répertoire de travail. Les anciennes conversions identifiées par le seul nom sont ignorées. Le navigateur accepte WebP et exclut TIFF. Voir le [tableau des formats](/docs/faq/).

## Fichiers produits {#outputs}

- `flattened_slides.pdf` — PDF regroupant les pages, renommable avec `--pdf-name`
- `corrected_images/` — Un JPEG redressé par diapositive
- `detection_overlays/` — Photos originales avec les quadrilatères détectés
- `corrected_contact_sheet.jpg` — Planche des pages corrigées
- `detection_contact_sheet.jpg` — Planche des coins détectés
- `manual_review.html` — Page de réglage manuel des points
- `manual_review_images/` — Aperçus JPEG. Gardez ce dossier à côté de `manual_review.html` si vous déplacez la page.
- `manual_review_data.json` — Copie des données destinée aux scripts. La modifier ne change pas la page HTML.
- `slide_lens_report.json` — [Rapport de détection](/docs/output-schema/) avec coordonnées et indice de confiance

## Proportions {#ratios}

`--source-ratio` définit les proportions de l’original pour la détection et la correction. `--output-ratio` agit uniquement sur la page PDF sans déplacer les coins. Les deux acceptent un rapport ou un nombre décimal.

- `--source-ratio` · `16:9`, `4:3`, `16:10`, `1.777`
- `--output-ratio` · `match-slide`, `16:9`, `4:3`, `16:10`, `1.777`
- ISO · `A4` / `A4-landscape`, `A4-portrait`, `A3` / `A3-landscape`, `A3-portrait`, `A5` / `A5-landscape`, `A5-portrait`
- US Letter · `letter-landscape`, `Letter` / `letter-portrait`

L’image conserve ses proportions. Les formats de papier prédéfinis ajoutent des marges blanches. La largeur du PDF en points reprend la valeur de `--width`. La hauteur est calculée selon le rapport ou fixée par `--height`. Ainsi, `--output-ratio A4-landscape --width 2200` produit une page de 2200 points de large aux proportions d’une feuille A4 en paysage.

L’éditeur web accepte les formats 16:9, 4:3, 16:10, A4 et Lettre, ainsi que des proportions personnalisées. Pour le PDF, vous pouvez conserver les proportions de l’original, préciser les dimensions en pixels ou choisir le format réel A4, A3 ou Lettre en portrait ou en paysage. Le rapport A5 est réservé à la CLI.

## Options {#options}

| Option | Par défaut | Description |
| --- | --- | --- |
| `input` | — | Dossier des photos |
| `--output-dir` | `outputs/slide_lens_example` | Dossier de sortie |
| `--work-dir` | `work/slide_lens_runtime` | Répertoire de travail intermédiaire |
| `--source-ratio` | `16:9` | Proportions de l’original pour la détection et la correction |
| `--output-ratio` | `match-slide` | Proportions de la page PDF |
| `--ratio` | — | Option obsolète qui fixe les deux rapports |
| `--width` | `2200` | Largeur de sortie en pixels |
| `--height` | — | Hauteur facultative en pixels |
| `--pdf-name` | `flattened_slides.pdf` | Nom du PDF |
| `--manual` | — | JSON associant chaque nom à quatre points de l’original |
| `--image-cache-pixels` | `32000000` | Nombre maximal de pixels RVB décodés conservés entre deux passages. `0` désactive le cache des images entières |
| `--jpeg-quality` | `92` | Qualité JPEG des images corrigées |
| `--enhancement` | `original` | Mode parmi `original`, `clean`, `high-contrast` et `bw` |
| `--grayscale` | — | Alias obsolète de `--enhancement bw` |
| `--clean-converted` | off | Supprime uniquement les JPEG convertis pour ce lot |

## Deuxième passage après correction manuelle {#manual-correction-pass}

Ajustez les points dans `manual_review.html`, exportez `manual_quads.json` et fournissez-le avec `--manual`. Si plusieurs fichiers ont le même nom, précisez leur extension. Les coordonnées doivent être des nombres finis. Les quatre points doivent former un quadrilatère convexe dans les [limites admises](/docs/output-schema/#manual-corner-input). Indiquez les coins dans cet ordre : en haut à gauche, en haut à droite, en bas à droite, puis en bas à gauche.

```bash
slides-thief INPUT_DIRECTORY \
  --output-dir OUTPUT_DIRECTORY_REFINED \
  --manual OUTPUT_DIRECTORY/manual_quads.json \
  --source-ratio 16:9 \
  --width 2400
```

Lancez `slides-thief --help` pour afficher l’aide complète.
