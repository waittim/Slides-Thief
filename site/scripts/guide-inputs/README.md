# Guide fixtures

These three simulated photographs were created with OpenAI ImageGen for the tutorials. They contain no user photos. The paper and board inputs are JPEGs. The lecture image was encoded as HEIC with macOS `sips` to exercise the browser's HEIC import path. It was not taken with an iPhone.

From `site/`, run `node scripts/export-guide-images.mjs` with the site dependencies and Chrome or Playwright Chromium installed. The script uses the app's built-in sample for the index and draws the sine slides for the batch, perspective and PDF guides. It specifies the corner coordinates for repeatability. Numbered outlines and the shaded out-of-frame area are instructional overlays on the inputs. The comparisons illustrate correction with known corners, not automatic detection accuracy.

The script runs the browser decoder, perspective renderer and PDF export worker locally. It saves the WebP previews and the one- and three-page PDFs in [public/examples](../../public/examples/). Review the results after regenerating them.

## Image generation prompts

### board.jpg

Photorealistic everyday smartphone photo, 3:2 landscape. A complete 2:1 wide, rectangular whiteboard on a light gray conference-room wall, shot very noticeably off axis from the left, so the left edge is taller and right edge shorter, top edge slopes down to the right. All four inner corners and the slim aluminum frame fully visible inside the photo, about 7% wall around board, pen tray and two markers below it. On the whiteboard a beautifully hand-drawn but practical physics class ray optics diagram in dark blue, red, teal marker. Simple large convex lens at center, horizontal dashed optical axis, focal points marked F, a teal upright arrow at left, red convergent rays and inverted small teal arrow on right. Handwritten equation at top left '1/f = 1/u + 1/v'. No other words, no headings, no logos, no people. Natural gloss and subtle past eraser strokes, small reflected light in blank area near a corner, no glare obscuring writing. Realistic classroom lighting, single photograph, no overlays or collage.

### paper.jpg

Photorealistic smartphone photograph from above at a slightly oblique angle, vertical composition. One single flat white A4 sheet of real printed paper on a dark walnut desk, mildly skewed in perspective, all four corners fully visible with desk margin. A broad soft diagonal window shadow darkens the lower third of the page, but ink remains readable through the shadow. A cropped graphite pencil lies on the desk outside the paper. The page is an elegant black ink geometry handout with bold title 'Geometry' at top left, number '01' top right, a thin rule, a large outlined right triangle with a small square marking its right angle, labeled a, b, c and the equation 'a² + b² = c²' below. Lower half has two simple numbered practice problems with small diagrams and ruled answer lines, only numerals and math symbols. Professional textbook layout, simple clean margins. No gibberish filler, no paragraphs, no human, no watermark. Paper should fill 80 percent of photo, shot from bottom left so top-right is receding, strong illumination gradient.

### lecture.heic

Landscape 3:2 photorealistic classroom photograph from an off-center seat in a dark university lecture hall. Show one full bright 16:9 widescreen slide being projected at an angle, visibly trapezoid with left edge taller, dark wall surrounding it. All 4 corners well inside the photo. Fill 80 percent of image width with the slide. On this clean ivory white slide is a minimalist astronomy presentation: heading 'Lunar phases' centered above a single horizontal sequence of 7 small navy blue and gold moon phase illustrations across the middle on white. No other text, no lines, no logos. Keep at least 20% of slide area on EVERY side as blank light ivory margin around the heading and the row of moons. Dark oak wall, top of empty lecture theatre seats along bottom, no people, no screens within screens, no hands. The result is a single smartphone photo.
