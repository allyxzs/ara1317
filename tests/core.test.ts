import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, scoreRecord, validate } from "../src/core.ts";
import { DEMO } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("perfect record scores 100", () => {
  assert.equal(scoreRecord({ id: "a", title: "A", type: "letters", year: 2000, copies: 3, checksumOk: true, metadataFields: 6, storages: ["x", "y"] }), 100);
});
test("single unverified old record scores low", () => {
  const s = scoreRecord({ id: "a", title: "A", type: "audio", year: 1960, copies: 1, checksumOk: false, metadataFields: 1, storages: ["box"] });
  assert.ok(s < 25, String(s));
});
test("demo is deterministic and flags risk", () => {
  const a = analyze(DEMO), b = analyze(DEMO);
  assert.deepEqual(a, b);
  assert.equal(a.total, 6);
  assert.equal(a.alerts, 2);
  assert.ok(a.items[0].score <= a.items[a.items.length - 1].score);
});
test("notes and details follow --lang", () => {
  assert.match(analyze(DEMO, "pt").notes.join(" "), /Em risco|cópia única/);
  assert.match(analyze(DEMO, "es").items[0].detail, /copias|custodia/);
  assert.match(analyze(DEMO, "en").items[0].detail, /copies/);
});
test("validation rejects empty and title-less input", () => {
  assert.throws(() => validate([]));
  assert.throws(() => validate([{ copies: 2 }]));
  assert.equal(validate({ records: DEMO }).length, 6);
});
test("chart is deterministic SVG with every record", () => {
  const s = graficoSvg();
  assert.equal(s, graficoSvg());
  assert.match(s, /<svg/);
  assert.match(s, /Voice tapes/);
});
