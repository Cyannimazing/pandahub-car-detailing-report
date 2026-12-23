import test from "node:test";
import assert from "node:assert/strict";
import { site } from "../src/content/site.mjs";
import {
  US_STATES_DATA,
  FORECAST_MODELS,
  SERVICE_SEGMENTS_TABS,
  FAQ_ITEMS,
  CITATIONS,
  generateStatesCSV,
} from "../src/content/report.mjs";

test("site navigation and live footer links are complete", () => {
  assert.equal(site.navLinks.length, 5);
  assert.equal(site.footerColumns.length, 5);
  const totalFooterLinks = site.footerColumns.reduce((sum, c) => sum + c.links.length, 0);
  assert.equal(totalFooterLinks, 25);
  assert.equal(site.socialLinks.length, 6);
});

test("US state dataset covers all 51 jurisdictions with expansion targets", () => {
  assert.equal(US_STATES_DATA.length, 51);
  assert.equal(US_STATES_DATA[0].state, "Texas");
  assert.equal(US_STATES_DATA[0].listings, 5635);
  const expansions = US_STATES_DATA.filter((s) => s.status === "Expansion").map((s) => s.code);
  assert.deepEqual(expansions.sort(), ["NY", "UT"]);
});

test("forecast models, service tabs, FAQs, citations, and CSV export match schema", () => {
  assert.ok(FORECAST_MODELS.grandView && FORECAST_MODELS.mordor);
  assert.equal(FORECAST_MODELS.grandView.kpis.length, 4);
  assert.equal(FORECAST_MODELS.mordor.kpis.length, 4);
  assert.equal(Object.keys(SERVICE_SEGMENTS_TABS).length, 3);
  assert.equal(FAQ_ITEMS.length, 5);
  assert.ok(CITATIONS.APA && CITATIONS.MLA && CITATIONS.BibTeX);
  const csvLines = generateStatesCSV().split("\n");
  assert.equal(csvLines.length, 52);
});
