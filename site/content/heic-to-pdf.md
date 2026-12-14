## Use the original iPhone files

Select HEIC or HEIF photos directly, including any JPG or PNG pages from the same session. Slides Thief decodes the images and converts HEIC to JPEG in your browser. The original files stay on your device and are unchanged.

1. Give the thumbnails time to appear. If the browser cannot decode HEIC directly, it loads a local converter on first use.
2. Choose the aspect ratio of the original slide or document. For a portrait sheet use its paper size and orientation. A wide slide inside a portrait photo still needs its slide ratio. One source ratio covers the whole batch. Export portrait handouts separately from wide slides.
3. Run **Auto straighten** and check all four edges, especially on dark slides. To approximate the camera frame, use the photo’s ratio and move the handles to its corners. Correction trims the edges slightly and JPEG conversion is lossy. Keep the HEIC original.
4. Put the pages in order and generate the PDF. Open it to check that every photo is present before you close the tab.

## What if my phone stalls on a large batch?

Try a few files together, then isolate any photo that fails. A small compressed file can occupy much more memory once decoded. For one large PDF, try the same files on a device with more memory. Lowering export width can reduce work at export time but does not change the input decoding step.

The [Python CLI](/docs/cli/) handles HEIC through macOS `sips`. The browser workflow does not require that utility.
