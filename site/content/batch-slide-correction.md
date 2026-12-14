## Decide which photos share a camera position

Compare the screen corners in the first, middle and last photo. Reuse corner positions only if the screen lines up with the same points in each photo. Split the group whenever the presenter changes screens or you move, zoom or rotate the phone.

## Copy one good outline

1. Run **Auto straighten**. Choose a frame with a bright slide and four clearly visible corners. Adjust it with the magnifier.
2. Select the matching photos. Open **Apply corners** and choose **Apply to selected slides**. Use the option for all following pages only if the camera stayed still for the rest of the session.
3. Inspect every copied outline, especially the last one. Applying corners marks the page as manually adjusted and clears its review flag. A missing warning does not confirm alignment. If an outline is off, choose **Re-detect** or drag the corners into place. Then generate the PDF again.

## Repeat a job from the command line

For a folder you plan to revisit, start with a [batch command](/docs/examples/). Review the contact sheet, then open `manual_review.html` and export the corrected corners. Pass that JSON to the next run with `--manual` and a fresh output directory.

If you have both HEIC and JPG files with the same base name, keep the full names in the [corner file](/docs/output-schema/#manual-corner-input) so each correction goes to the intended frame.
