export default {
  open: "Open editor",
  start: "Straighten your photos",
  navigation: "Site navigation",
  privacy: "Privacy",
  before: "Before",
  after: "After",
  beforeAlt: "An angled projection with a dark border around the slide",
  afterAlt: "The same slide straightened to 16:9 with level text and charts",
  caption: "The sample shows how adjusting the four corners straightens a slide. Select “Try a sample photo” in the editor to practice.",
  notice: "In the EEA, the UK and Switzerland, or if your location is unknown, Google Analytics receives limited visit data without cookies until you choose. Analytics cookies are on by default elsewhere. Accept to allow analytics cookies. Reject to stop analytics.",
  samplePdf: "Open sample PDF",
  examples: {
    "slide-photos-to-pdf/": [
      "Three angled lecture slides with green, blue and red waves",
      "Three corrected slides numbered 01 to 03 in reading order",
      "These simulated slides form a three-page PDF. Check that 01 comes first and the red curve on 03 is complete.",
    ],
    "perspective-correction/": [
      "Three visible slide corners and a fourth point marked below the photo",
      "Level graph with a white wedge at the lower left",
      "In this diagram the dark strip is outside the photo. The dashed edges meet at point 4. The white wedge shows what the camera missed.",
    ],
    "batch-slide-correction/": [
      "Three numbered outlines with a change in camera angle on the last slide",
      "Three aligned graphs with level axes after correction",
      "In this example, slides 01 and 02 share the same corners. The top edge slopes the other way on 03, which needs its own outline.",
    ],
    "heic-to-pdf/": [
      "An angled HEIC photo of a lunar phases slide",
      "Seven moons in a horizontal row on a corrected 16:9 slide",
      "Compare the moon shapes in the exported PDF. If they look oval, check the source ratio before moving the corners. The source photo is AI-generated. Slides Thief processed it in the browser.",
    ],
    "whiteboard-to-pdf/": [
      "A board with colored light rays and a reflection near the top right",
      "Straightened 2:1 diagram with colored arrows and the reflection still visible",
      "The tray is outside the crop. The reflection remains above the arrows. If glare obscures the writing in your photo, take another shot. The source photo is AI-generated. Slides Thief processed it in the browser.",
    ],
    "document-scanner/": [
      "A geometry worksheet with a shadow across the lower exercise",
      "Black-and-white A4 scan with the triangle and numbers visible",
      "Compare the small 12 and 13 under the shadow. Keep the color version if thin lines disappear. The source photo is AI-generated. Slides Thief processed it in the browser.",
    ],
  },
  pages: {
    "guides/": [
      "Photo correction and PDF guides",
      "Choose a workflow for your photos, from a single sheet of paper to an entire lecture or a series of whiteboard notes.",
    ],
    "slide-photos-to-pdf/": [
      "Turn lecture slide photos into one PDF",
      "Straighten all the slides from a lecture, keep slides in order and choose the right page size for a screen or printed handout.",
    ],
    "perspective-correction/": [
      "Correct perspective with four corners",
      "Fix a trapezoid-shaped photo using four handles. Check the aspect ratio, estimate a missing corner and avoid stretching the text.",
    ],
    "heic-to-pdf/": [
      "Convert iPhone HEIC slide photos to PDF",
      "Import HEIC lecture photos locally, straighten the projected slides and check the PDF for cropped edges and stretched diagrams.",
    ],
    "document-scanner/": [
      "Scan a paper document in your browser",
      "Flatten a photographed page, reduce shadows and choose between color and black and white for a printable A4 or Letter PDF.",
    ],
    "whiteboard-to-pdf/": [
      "Save whiteboard notes as a PDF",
      "Capture a board without glare, keep colored markers legible and set a custom width-to-height ratio for wide boards.",
    ],
    "batch-slide-correction/": [
      "Straighten multiple slides taken from the same seat",
      "Reuse corners safely for a series of slides. Learn when to split a batch and how to review changed camera angles with the app or Python CLI.",
    ],
    "docs/": [
      "Documentation",
      "Find guides to slide correction, browser input formats, Python batch processing, manual review and JSON reports.",
    ],
    "docs/faq/": [
      "Frequently asked questions",
      "Answers about photo privacy, supported formats, page sizes, languages, manual correction and enhancement settings.",
    ],
    "docs/cli/": [
      "Python CLI for slide correction",
      "Process a folder of slide photos with the Slides Thief command line. See supported inputs, output files, page ratios and all options.",
    ],
    "docs/examples/": [
      "Python CLI examples for slides and handouts",
      "Run a small batch, review corners, compare two exports and scan a portrait A4 handout with the Python CLI.",
    ],
    "docs/output-schema/": [
      "JSON inputs and outputs",
      "Understand detection reports, review data, coordinate units and the file format for manual corner corrections.",
    ],
  },
} as const;
