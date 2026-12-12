import assert from "node:assert/strict";
import test from "node:test";

const {
  shouldWarnOnUnload,
  hasFreshExport,
  handleBeforeUnloadEvent,
} = await import(new URL("../app/lib/before-unload.ts", import.meta.url).href);

test("shouldWarnOnUnload never warns when there are no slides loaded", () => {
  // Empty state should never block reload or navigation
  assert.equal(
    shouldWarnOnUnload({ slideCount: 0, isBusy: false, hasExported: false }),
    false,
  );
  assert.equal(
    shouldWarnOnUnload({ slideCount: 0, isBusy: true, hasExported: false }),
    false,
  );
  assert.equal(
    shouldWarnOnUnload({ slideCount: 0, isBusy: false, hasExported: true }),
    false,
  );
  assert.equal(
    shouldWarnOnUnload({ slideCount: -1, isBusy: false, hasExported: false }),
    false,
  );
});

test("shouldWarnOnUnload warns when application is busy processing slides", () => {
  assert.equal(
    shouldWarnOnUnload({ slideCount: 1, isBusy: true, hasExported: false }),
    true,
  );
  assert.equal(
    shouldWarnOnUnload({ slideCount: 10, isBusy: true, hasExported: true }),
    true,
  );
});

test("shouldWarnOnUnload warns when slides exist and have not been exported", () => {
  assert.equal(
    shouldWarnOnUnload({ slideCount: 1, isBusy: false, hasExported: false }),
    true,
  );
  assert.equal(
    shouldWarnOnUnload({ slideCount: 50, isBusy: false, hasExported: false }),
    true,
  );
});

test("shouldWarnOnUnload does not warn when all slides have been exported and are not busy", () => {
  assert.equal(
    shouldWarnOnUnload({ slideCount: 1, isBusy: false, hasExported: true }),
    false,
  );
  assert.equal(
    shouldWarnOnUnload({ slideCount: 25, isBusy: false, hasExported: true }),
    false,
  );
});

test("only a complete, current PDF or JPG covers the deck on unload", () => {
  const complete = { pageCount: 2, isStale: false };
  const stale = { pageCount: 2, isStale: true };
  const partial = { pageCount: 1, isStale: false };
  assert.equal(hasFreshExport(undefined, 2), false);
  assert.equal(hasFreshExport({}, 2), false);
  for (const format of ["pdf", "jpg"]) {
    assert.equal(hasFreshExport({ [format]: complete }, 2), true);
    assert.equal(hasFreshExport({ [format]: stale }, 2), false);
    assert.equal(hasFreshExport({ [format]: partial }, 2), false);
  }
  assert.equal(hasFreshExport({ pdf: stale, jpg: complete }, 2), true);
  assert.equal(hasFreshExport({ pdf: complete, jpg: stale }, 2), true);
  assert.equal(hasFreshExport({ pdf: stale, jpg: stale }, 2), false);
  assert.equal(hasFreshExport({ pdf: stale, jpg: partial }, 2), false);
  assert.equal(hasFreshExport({ pdf: partial, jpg: partial }, 2), false);
});

test("handleBeforeUnloadEvent prevents default, sets returnValue, and returns empty string", () => {
  let preventDefaultCalled = false;
  const mockEvent = {
    returnValue: "initial",
    preventDefault() {
      preventDefaultCalled = true;
    },
  };

  const result = handleBeforeUnloadEvent(mockEvent);

  assert.equal(preventDefaultCalled, true);
  assert.equal(mockEvent.returnValue, "");
  assert.equal(result, "");
});
