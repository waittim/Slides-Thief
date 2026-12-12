# JSON inputs and outputs

## Detection report

The CLI writes `slide_lens_report.json`, containing the input directory, PDF
path, separate `source_slide_ratio` and `output_page_ratio` values, output
dimensions, batch-detection summary, and one detection record per slide. The
`batch_summary` records preliminary and reliable result counts plus any camera
position priors. Each prior includes its orientation, normalized four-corner
quadrilateral, member count, RMS deviation, and consistency score. Each slide
record includes its source and output path, detection method, confidence, review
state, and four source-image corner coordinates.

## Manual review data

The CLI also writes `manual_review_data.json`, which backs the generated `manual_review.html` page. Each item records `origWidth`/`origHeight` for the source photo, `assetWidth`/`assetHeight` for the review JPEG, `sourceQuad` in source-photo coordinates, and `assetQuad` in review-asset coordinates. The page edits `assetQuad` and converts it back to source coordinates when exporting `manual_quads.json`. Export that file for a second pass with `--manual`.

## Manual corner input

The `--manual` option accepts a JSON object keyed by source filename or filename stem. Each value is four `[x, y]` points ordered top-left, top-right, bottom-right, bottom-left.

The web app and CLI first match the original filename, then a unique filename
stem, then a unique JPEG name from older HEIC or HEIF exports. For example,
if both `IMG_001.HEIC` and `IMG_001.jpg` are loaded, use both full names.
`IMG_001` is ambiguous and `IMG_001.jpg` selects the JPEG. Two different keys
cannot refer to the same image.

Use finite source-image coordinates that form a convex quadrilateral. Corners
may extend beyond each edge by 30% of the corresponding image dimension,
rounded to the nearest whole pixel with half pixels rounded up. For a
1000 × 600 photo, valid X coordinates run from −300 to 1300 and valid Y
coordinates run from −180 to 780, inclusive.

Formal contracts:

- [`slide-lens-report.schema.json`](../schemas/slide-lens-report.schema.json)
- [`manual-quads.schema.json`](../schemas/manual-quads.schema.json)
