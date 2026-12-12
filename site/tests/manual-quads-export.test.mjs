import test from "node:test";
import assert from "node:assert/strict";

const { exportManualQuads, matchManualQuads } = await import(
  new URL("../app/lib/export-utils.ts", import.meta.url).href
);
const {
  parseManualQuadsJson,
  validateManualQuadForImage,
} = await import(new URL("../app/schemas/validators.ts", import.meta.url).href);

test("exportManualQuads formats slides into valid ManualQuads object", () => {
  const dummyFile = { name: "slide_001.jpg" };
  const mockQuad = [
    [10, 20],
    [100, 20],
    [100, 80],
    [10, 80],
  ];

  const slides = [
    {
      id: "1",
      name: dummyFile.name,
      file: dummyFile,
      width: 120,
      height: 100,
      quad: mockQuad,
      autoDetection: {
        quad: mockQuad,
        method: "contrast-lines",
        confidence: 0.9,
        needsReview: false,
        reviewReasons: [],
        sourceRatio: 16 / 9,
      },
      needsReview: false,
      reviewReasons: [],
      confidence: 0.9,
    },
  ];

  const exported = exportManualQuads(slides);
  assert.deepEqual(exported, {
    "slide_001.jpg": [
      [10, 20],
      [100, 20],
      [100, 80],
      [10, 80],
    ],
  });
});

test("manual-quads parser rejects malformed corners with a useful path", () => {
  assert.throws(
    () => parseManualQuadsJson('{"slide.jpg": [[10, 20], [100, 20], [100, 80]]}'),
    /slide\.jpg.*4 corner points/,
  );
});

test("export and re-import retain all four rounded editor margins and fractional coordinates", () => {
  const slide = {
    id: "1",
    name: "slide.jpg",
    file: { name: "slide.jpg" },
    width: 95,
    height: 55,
    quad: [[-29, -0.25], [85, -17], [124, 50], [-1, 72]],
  };
  const parsed = parseManualQuadsJson(JSON.stringify(exportManualQuads([slide])));
  assert.deepEqual(parsed[slide.name], slide.quad);
  assert.deepEqual(matchManualQuads([slide], parsed).get(slide.id), slide.quad);
});

test("manual-quads image validator rejects corners beyond the editor margin", () => {
  assert.throws(
    () => validateManualQuadForImage(
      [[-30.01, 10], [90, 10], [90, 90], [10, 90]],
      "slide.jpg",
      100,
      100,
    ),
    /slide\.jpg.*outside.*image bounds/,
  );
});

test("exportManualQuads rejects coordinates beyond the vertical margin", () => {
  const slide = {
    id: "1",
    name: "slide.jpg",
    file: { name: "slide.jpg" },
    width: 100,
    height: 80,
    quad: [[-1, 10], [90, 10], [90, 105], [10, 90]],
  };
  assert.throws(() => exportManualQuads([slide]), /outside.*image bounds/);
});
