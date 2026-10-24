import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../docs/download/latest/version.json", import.meta.url), "utf8"));
const requiredPages = {
  windows: "https://www.tensugo.com/download/latest/windows-x64/",
  macos: "https://www.tensugo.com/download/latest/macos-apple-silicon/",
};

if (typeof manifest.enabled !== "boolean") throw new Error("Update notice: enabled must be boolean");
if (!/^\d+\.\d+\.\d+$/.test(manifest.version)) throw new Error("Update notice: version must be major.minor.patch");
if (!manifest.enabled && manifest.version !== "0.0.0") throw new Error("Update notice: disabled manifest must use version 0.0.0 for older clients");
if (manifest.enabled && manifest.version === "0.0.0") throw new Error("Update notice: set the published version before enabling");
for (const [platform, url] of Object.entries(requiredPages)) {
  if (manifest.pages?.[platform] !== url) throw new Error(`Update notice: unexpected ${platform} download URL`);
}
if (typeof manifest.mandatory !== "boolean") throw new Error("Update notice: mandatory must be boolean");
for (const language of ["zh", "en", "ja", "ko"]) {
  if (typeof manifest.notes?.[language] !== "string") throw new Error(`Update notice: missing ${language} note`);
}
console.log(`Update notice valid: ${manifest.enabled ? "on" : "off"} (${manifest.version})`);
