import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

function dicts() {
  const m = PAGINA.match(/const I18N = (\{.*?\});\nlet lang/s);
  assert.ok(m, "I18N dictionary embedded");
  return JSON.parse(m[1]);
}
test("EN/PT/ES dictionaries have identical keys", () => {
  const d = dicts();
  const keys = Object.keys(d.en).sort();
  assert.deepEqual(Object.keys(d.pt).sort(), keys);
  assert.deepEqual(Object.keys(d.es).sort(), keys);
  for (const lang of ["en", "pt", "es"])
    for (const k of keys) assert.ok(d[lang][k].length > 0, `${lang}.${k}`);
});
test("selector, saved preference, English default", () => {
  assert.match(PAGINA, /data-lang="en"/);
  assert.match(PAGINA, /data-lang="pt"/);
  assert.match(PAGINA, /data-lang="es"/);
  assert.match(PAGINA, /localStorage\.getItem\('ara1317-lang'\) \|\| 'en'/);
  assert.match(PAGINA, /localStorage\.setItem\('ara1317-lang'/);
  assert.match(PAGINA, /<html lang="en">/);
});
test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const s = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.match(s, /README\.pt-BR\.md/);
    assert.match(s, /README\.es\.md/);
    assert.match(s, /assets\/demo\.gif/);
  }
});
