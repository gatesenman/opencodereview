import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { redactSecrets } from "../src/shared/runErrors.mjs";

describe("redact env-style secrets and bearer tokens", () => {
  it("redacts OPENAI_API_KEY assignments that are not sk- prefixed", () => {
    const env = redactSecrets("OPENAI_API_KEY=plain_secret_value leaked");
    assert.match(env, /OPENAI_API_KEY=\*\*\*/);
    assert.equal(env.includes("plain_secret_value"), false);
  });

  it("redacts Bearer tokens", () => {
    const bearer = redactSecrets("Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.aaa");
    assert.match(bearer, /Bearer \*\*\*/);
    assert.equal(bearer.includes("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"), false);
  });
});
