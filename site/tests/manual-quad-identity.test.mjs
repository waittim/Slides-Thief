import assert from "node:assert/strict";
import test from "node:test";
import { exportManualQuads, matchManualQuads } from "../app/lib/export-utils.ts";

const first = [[-1, 5], [90, 5], [90, 90], [10, 90]];
const second = [[10, 10], [85, 10], [85, 85], [10, 85]];
const heic = { id: "1", name: "IMG_001.HEIC", file: { name: "IMG_001.jpg" }, width: 100, height: 100, quad: first };
const jpeg = { ...heic, id: "2", name: "IMG_001.jpg", quad: second };

test("corner JSON preserves the original names and coordinates of a HEIC and a JPEG sharing a stem", () => {
  const saved = exportManualQuads([heic, jpeg]);
  assert.deepEqual(saved, { "IMG_001.HEIC": first, "IMG_001.jpg": second });
  assert.deepEqual(matchManualQuads([jpeg, heic], saved), new Map([["1", first], ["2", second]]));
  assert.throws(() => exportManualQuads([heic, heic]), { code: "corners-import-duplicate" });
});

test("unique stems and old JPEG names resolve only when they identify one photo", () => {
  for (const key of ["IMG_001", "IMG_001.jpg"]) {
    assert.deepEqual(matchManualQuads([heic], { [key]: first }), new Map([["1", first]]));
  }
  const heif = { ...heic, id: "3", name: "IMG_001.heif" };
  const failed = { ...heif, file: { name: heif.name }, width: 0, height: 0 };
  for (const other of [heif, failed]) {
    for (const key of ["IMG_001", "IMG_001.jpg"]) {
      assert.throws(() => matchManualQuads([heic, other], { [key]: first }), { code: "corners-import-ambiguous" });
    }
  }
  assert.throws(
    () => matchManualQuads([heic], { "IMG_001.HEIC": first, IMG_001: second }),
    { code: "corners-import-duplicate" },
  );
});
