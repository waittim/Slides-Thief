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

`manual_review.html` embeds the review records and loads JPEGs from the adjacent `manual_review_images/` folder. `manual_review_data.json` is a separate snapshot for scripts. Editing it will not change the page. `origWidth`, `origHeight` and `sourceQuad` describe the original. `assetWidth`, `assetHeight` and `assetQuad` describe the preview. Drag points on the preview and export `manual_quads.json` to get source pixels for `--manual`.

## Manual corner input

The `--manual` option accepts a JSON object keyed by source filename or filename stem. Each value is four `[x, y]` points ordered top-left, top-right, bottom-right, bottom-left.

For a 1000 × 600 original named `001.jpg`, save the following as `manual_quads.json`. Measure from the top left, with X increasing to the right and Y down. Use your own corners for other photos. [Run a second pass](examples.md#manual-correction-pass) with this file.

```json
{
  "001.jpg": [[80, 60], [920, 90], [880, 520], [100, 540]]
}
```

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
