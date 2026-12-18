import assert from "node:assert/strict";
import fs from "node:fs";

const manifest = JSON.parse(fs.readFileSync(new URL("../../manifest.json", import.meta.url), "utf8"));
const allowed = new Set(["read", "write", "delete", "rename", "mkdir"]);
const providers = (manifest.contributions || []).filter((item) => item.type === "filesystem-provider");

for (const provider of providers) {
  for (const capability of provider.capabilities || []) {
    assert.equal(allowed.has(capability), true, `unsupported filesystem capability: ${capability}`);
  }
}

console.log("OK — filesystem-provider capabilities use DBX manifest enum");
