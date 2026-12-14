# Examples

## Prepare a small test batch

[Install the CLI](cli.md#install). In the current directory, make a `photos` folder containing three 16:9 slide photos named `001.jpg`, `002.jpg` and `003.jpg`. The commands work in the same terminal on macOS, Linux and Windows. Keep outputs outside the input folder.

## Standard 16:9 deck

```bash
slides-thief photos --output-dir outputs/event-deck --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

Open `outputs/event-deck/event-deck.pdf`. Expect three pages in filename order and three 2400 × 1350 JPEGs in `corrected_images/`. Compare `corrected_contact_sheet.jpg` with `detection_contact_sheet.jpg` to spot a cropped title or a border on the wrong edge.

## Manual correction pass

Open `outputs/event-deck/manual_review.html` with `manual_review_images/` beside it. Adjust the corners, export JSON, and move the downloaded `manual_quads.json` into `outputs/event-deck/`. Keep the original filenames. After the next command, compare both versions of `event-deck.pdf` and check the `method` fields in `slide_lens_report.json` for `manual`. See the [corner format](output-schema.md#manual-corner-input).

```bash
slides-thief photos --output-dir outputs/event-deck-refined --manual outputs/event-deck/manual_quads.json --source-ratio 16:9 --output-ratio match-slide --width 2400 --pdf-name event-deck.pdf
```

## Scan a portrait handout

Put only portrait A4 photos in `handouts`. This creates `outputs/handouts/notes.pdf` with A4 proportions. For faint pencil or color, compare `--enhancement original` in a fresh folder. Choose A4 paper in the web editor for physical print dimensions.

```bash
slides-thief handouts --output-dir outputs/handouts --source-ratio A4-portrait --output-ratio A4-portrait --enhancement bw --width 1600 --pdf-name notes.pdf
```
