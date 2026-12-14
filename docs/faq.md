# Frequently asked questions

## Is there a fee, sign-in or watermark?

The editor is free to use without an account. It adds no watermark to exported PDFs or JPEGs.

## Are photos uploaded?

No. The web application processes them locally in the browser.
Usage analytics depend on your location and choice. [Privacy](privacy.md) explains
which events are collected and how to turn analytics off.

## Which formats are supported?

<!-- BEGIN GENERATED: formats-en -->
| Format | Web app | CLI |
| --- | --- | --- |
| JPEG / JPG | Yes | Yes |
| PNG | Yes | Yes |
| WebP | Yes | No |
| TIFF | No | Yes |
| HEIC / HEIF | Yes | Yes |
<!-- END GENERATED: formats-en -->

The web app converts HEIC and HEIF files in your browser. The CLI uses `sips` on macOS.

## Why does the text look stretched?

If a circle becomes an oval, check the proportions of the projected slide. Try 16:9, 4:3 or 16:10 using the same corners. Changing the PDF paper only changes the layout.

## Can I mix portrait and landscape photos?

Camera orientation can vary if the originals have the same shape. One source ratio applies to the entire batch. Export wide slides and portrait sheets separately. For one file, merge the finished PDFs with a local PDF tool.

## Can I fix an incorrect detection?

Yes. Drag the four handles in the web app. For the CLI, use the generated `manual_review.html`, export the JSON, and pass it to a second run with `--manual`.

In the web editor, if one corner is missing, align the other three and select ✨ beside the missing corner’s coordinates. Check the result against the adjoining edges. [See the four-corner example](https://slidesthief.com/perspective-correction/).

## Why does my phone slow down?

Decoded photos use more memory than the compressed files. Start with a few, close unused tabs and try a device with more memory for a long presentation. A smaller output width helps during export. See [HEIC import](https://slidesthief.com/heic-to-pdf/).

## Can I search or copy text in the PDF?

The PDF contains images. For selectable text, run OCR separately and check formulas and small print.

## Can I resume after closing the tab?

Photos and edits are not restored on reload. Download the PDF first. To continue later, export the corners as JSON, keep the original files and names, then import the photos before the JSON. Save the order and ratio separately.

## Which output ratios are available?

<!-- BEGIN GENERATED: web-summary-en -->
The web app can match the selected source ratio (including 16:10 or a custom ratio), use physical A4, A3, Letter paper in either orientation, or set custom pixel dimensions. Page margins use the selected fill color; Auto samples slide content and falls back to white.
<!-- END GENERATED: web-summary-en -->

<!-- BEGIN GENERATED: cli-summary-en -->
The CLI adds A5 paper-ratio presets and accepts numeric custom source and output ratios. Its paper names do not set physical PDF page dimensions.
<!-- END GENERATED: cli-summary-en -->

## What is the corner order?

Top-left, top-right, bottom-right, bottom-left.

## Which languages does the web app support?

Simplified Chinese, Traditional Chinese, English, Spanish, French, German, Japanese, Korean, and Brazilian Portuguese.

## What does `--enhancement` do?

It applies an optional readability pass after perspective correction:

- `original`: no extra processing
- `clean`: mild sharpening and contrast cleanup
- `high-contrast`: stronger contrast for low-light photos
- `bw`: black-and-white document scan style with local background illumination normalization to remove cast shadows and uneven lighting while preserving sharp, dark text strokes (`--grayscale` is a deprecated alias)

The web app exposes the same enhancement modes in its settings panel.
