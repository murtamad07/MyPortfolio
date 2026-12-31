import assert from "node:assert/strict";
import {
  caseStudies,
  caseStudyCopy,
  caseStudySections,
  getCaseStudy,
} from "../src/lib/case-studies.ts";

const english = getCaseStudy("congklak-kita", "en");
const indonesian = getCaseStudy("congklak-kita", "id");
assert.equal(english, caseStudies["congklak-kita"]);
assert.equal(indonesian.status, "Selesai");
assert(indonesian.overview.startsWith("Permainan tradisional Indonesia"));
assert(indonesian.results[0].includes("91 tes unit dan 37 tes browser"));
assert(indonesian.screenshot.alt.includes("ronde kedua"));
assert(english.overview.startsWith("A traditional Indonesian game"));
assert.equal(getCaseStudy("congklak-kita"), english);
assert.equal(getCaseStudy("missing-project", "id"), undefined);

for (const language of ["en", "id"]) {
  const sections = caseStudySections(getCaseStudy("congklak-kita", language), language);
  const labels = caseStudyCopy[language].sections;
  assert.equal(sections[0][0], labels.overview);
  assert(sections.some(([title]) => title === labels.results));
  assert(sections.every(([, items]) => items.length > 0));
  assert(!sections.some(([title]) => title === labels.access));
}

assert.equal(caseStudyCopy.id.close, "Tutup studi kasus");
assert.equal(caseStudyCopy.id.openPage, "Buka halaman detail studi kasus");
assert.equal(caseStudyCopy.id.back, "Kembali ke karya pilihan");
console.log("PASS: Indonesian and English Congklak content, section headings, modal labels, image descriptions, and lookup fallbacks.");
