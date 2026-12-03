import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { languageConfigValue, languageSelectValue } from "../src/shared/configKeys.mjs";

describe("language locale aliases", () => {
  it("maps underscore and regional codes to the CLI language values", () => {
    assert.equal(languageConfigValue("zh_CN"), "Chinese");
    assert.equal(languageConfigValue("zh-Hans"), "Chinese");
    assert.equal(languageConfigValue("en_US"), "English");
    assert.equal(languageConfigValue("en-GB"), "English");
  });

  it("round-trips those values into the settings select", () => {
    assert.equal(languageSelectValue("zh_CN"), "zh");
    assert.equal(languageSelectValue("en_US"), "en");
  });
});
