import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canonicalConfigKey, isSecretConfigKey } from "../src/shared/configKeys.mjs";

describe("single-segment config aliases", () => {
  it("canonicalizes typo and case-only secret keys", () => {
    assert.equal(canonicalConfigKey("apikey"), "api_key");
    assert.equal(canonicalConfigKey("API_KEY"), "api_key");
    assert.equal(canonicalConfigKey("AuthToken"), "auth_token");
  });

  it("treats those aliases as secret fields", () => {
    assert.equal(isSecretConfigKey("apikey"), true);
    assert.equal(isSecretConfigKey("API_KEY"), true);
    assert.equal(isSecretConfigKey("model"), false);
  });
});
