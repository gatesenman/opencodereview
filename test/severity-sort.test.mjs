import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { filterAndSortComments, groupByFile } from "../src/shared/resultsModel.mjs";

describe("severity sort is case-insensitive", () => {
  it("orders HIGH before low and groups uppercase severities correctly", () => {
    const comments = [
      { path: "a.js", start_line: 2, severity: "low", content: "style" },
      { path: "a.js", start_line: 1, severity: "HIGH", content: "bug" },
      { path: "b.js", start_line: 1, severity: "Critical", content: "inj" }
    ];
    const sorted = filterAndSortComments(comments);
    assert.equal(sorted[0].content, "inj");
    assert.equal(sorted[1].content, "bug");
    assert.equal(sorted[2].content, "style");
    const grouped = groupByFile(comments);
    assert.equal(grouped["a.js"][0].content, "bug");
  });
});
