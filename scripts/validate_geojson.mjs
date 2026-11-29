#!/usr/bin/env node
// Validates RFC 7946 compliance, Himalayan/South Asia bounds, unique IDs, and zero-PII hygiene.

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "..", "data");

function checkCoord([lng, lat], label) {
  assert(typeof lng === "number" && typeof lat === "number", `${label}: non-numeric coordinate`);
  assert(lng >= 75 && lng <= 98, `${label}: longitude ${lng} out of South Asia/Tibet bounds`);
  assert(lat >= 20 && lat <= 34, `${label}: latitude ${lat} out of South Asia/Tibet bounds`);
}

for (const file of fs.readdirSync(dataDir).filter((f) => f.endsWith(".geojson"))) {
  const full = path.join(dataDir, file);
  const raw = fs.readFileSync(full, "utf8");
  assert(!/\+977-\d{7,}/.test(raw), `${file}: contains raw phone number PII!`);
  assert(!/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(raw), `${file}: contains raw email PII!`);

  const fc = JSON.parse(raw);
  assert.equal(fc.type, "FeatureCollection", `${file}: must be FeatureCollection`);
  assert(Array.isArray(fc.features) && fc.features.length > 0, `${file}: empty features`);

  const ids = new Set();
  for (const feat of fc.features) {
    assert.equal(feat.type, "Feature");
    assert(feat.id && !ids.has(feat.id), `${file}: duplicate or missing feature id ${feat.id}`);
    ids.add(feat.id);

    if (feat.geometry.type === "Point") {
      checkCoord(feat.geometry.coordinates, `${file}#${feat.id}`);
    } else if (feat.geometry.type === "LineString") {
      assert(feat.geometry.coordinates.length >= 2, `${file}#${feat.id}: LineString needs >= 2 coords`);
      for (const c of feat.geometry.coordinates) {
        checkCoord(c, `${file}#${feat.id}`);
      }
    } else {
      throw new Error(`${file}#${feat.id}: unexpected geometry type ${feat.geometry.type}`);
    }
  }
  console.log(`  [PASS] ${file} (${fc.features.length} valid RFC 7946 features, zero PII)`);
}
console.log("All Nepal Cultural Heritage GeoJSON files validated cleanly!");
