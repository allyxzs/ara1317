import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { DEMO } from "../src/demo.ts";

test("health, demo, analyze and 404 over HTTP", async () => {
  const s = criarServidor();
  await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  const port = (s.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1317", porta: 13170 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo?lang=pt`)).json();
    assert.equal(demo.total, 6);
    assert.match(demo.notes.join(" "), /risco|cópia/);
    const post = await fetch(`http://127.0.0.1:${port}/api/analyze`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(DEMO.slice(0, 2)),
    });
    assert.equal((await post.json()).total, 2);
    const bad = await fetch(`http://127.0.0.1:${port}/api/analyze`, { method: "POST", body: "[]" });
    assert.equal(bad.status, 400);
    assert.equal((await fetch(`http://127.0.0.1:${port}/nope`)).status, 404);
    const home = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.match(home, /Personal Archive Vault/);
  } finally { s.close(); }
});
