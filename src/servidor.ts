import { createServer, type Server } from "node:http";
import { analyze, type Lang } from "./core.ts";
import { DEMO } from "./demo.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 13170;
const langOf = (u: URL): Lang => {
  const l = u.searchParams.get("lang");
  return l === "pt" || l === "es" ? l : "en";
};

export function criarServidor(): Server {
  return createServer((req, res) => {
    const u = new URL(req.url ?? "/", "http://127.0.0.1");
    const json = (code: number, body: unknown) => {
      res.writeHead(code, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(body));
    };
    if (req.method === "GET" && u.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (req.method === "GET" && u.pathname === "/api/health") {
      json(200, { ok: true, agente: "ara1317", porta: PORTA });
    } else if (req.method === "GET" && u.pathname === "/api/demo") {
      json(200, analyze(DEMO, langOf(u)));
    } else if (req.method === "POST" && u.pathname === "/api/analyze") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(200, analyze(JSON.parse(body), langOf(u))); }
        catch (e) { json(400, { ok: false, error: String((e as Error).message) }); }
      });
    } else {
      json(404, { ok: false, error: "not found" });
    }
  });
}

export function serve(porta = PORTA): Server {
  const s = criarServidor();
  s.listen(porta, "127.0.0.1", () =>
    console.log(`ARA 1317 · Personal Archive Vault at http://127.0.0.1:${porta} (local only)`));
  return s;
}
