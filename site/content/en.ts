export default {
  open: "Open editor",
  start: "Straighten your photos",
  navigation: "Site navigation",
  privacy: "Privacy",
  before: "Before",
  after: "After",
  beforeAlt: "An angled projection with a dark border around the slide",
  afterAlt: "The same slide straightened to 16:9 with level text and charts",
  caption: "The built-in sample after four-corner correction. Choose Try Sample Image in the editor to practice.",
  notice: "Accept to allow Google Analytics cookies. They are on by default in the US, Australia and New Zealand. Elsewhere, including unknown locations, Google receives only cookieless visit signals until you choose. Reject to stop analytics.",
  pages: {
    "guides/": [
      "Photo correction and PDF guides",
      "Choose a workflow for your photos, from a single paper page to an entire lecture or a series of whiteboard notes.",
    ],
    "slide-photos-to-pdf/": [
      "Turn lecture slide photos into one PDF",
      "Straighten a whole lecture, keep slides in order and choose the right page size for a screen or printed handout.",
    ],
    "perspective-correction/": [
      "Correct perspective with four corners",
      "Fix a trapezoid-shaped photo using four handles. Check the aspect ratio, estimate a missing corner and avoid stretching the text.",
    ],
    "heic-to-pdf/": [
      "Convert iPhone HEIC photos to PDF locally",
      "Combine HEIC, HEIF and JPG photos in your browser. Learn how to handle large batches and keep portrait pages in proportion.",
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
      "Batch straighten slides from a fixed seat",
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
      "Batch processing examples",
      "Run a 16:9 slide batch and repeat it with manually reviewed corner coordinates using the Slides Thief Python CLI.",
    ],
    "docs/output-schema/": [
      "JSON inputs and outputs",
      "Understand detection reports, review data, coordinate units and the file format for manual corner corrections.",
    ],
  },
} as const;
