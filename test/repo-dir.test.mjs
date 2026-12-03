import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateRunOptions } from "../src/shared/runOptions.mjs";

describe("repoDir validation", () => {
  it("rejects a whitespace-only repository folder", () => {
    const r = validateRunOptions("scan", { repoDir: "   " });
    assert.equal(r.ok, false);
    assert.match(r.errors.join(" "), /repository/);
  });
});
