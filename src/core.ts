export type Lang = "en" | "pt" | "es";
export interface ArchiveRecord {
  id: string; title: string; type: string; year: number;
  copies: number; checksumOk: boolean; metadataFields: number; storages: string[];
}
export interface Item { id: string; title: string; detail: string; score: number }
export interface Result {
  agente: string; total: number; score: number; alerts: number;
  items: Item[]; notes: string[]; byType: Record<string, number>; storages: string[];
}

const STR: Record<Lang, Record<string, string>> = {
  en: { copies: "copies", checksumOk: "checksum verified", checksumBad: "checksum NOT verified",
    meta: "metadata fields", places: "storage places",
    risk: "At risk: {t} ({s}/100) — make another copy and verify its checksum.",
    single: "{c} record(s) exist in a single copy; one failure erases them.",
    unverified: "{c} record(s) have no verified checksum; silent corruption would go unnoticed.",
    good: "Every record scores 60+; keep the register updated as the archive grows.",
    rule: "Aim for 3-2-1 on irreplaceable records: 3 copies, 2 media, 1 off-site." },
  pt: { copies: "cópias", checksumOk: "soma de verificação conferida", checksumBad: "soma de verificação NÃO conferida",
    meta: "campos de metadados", places: "lugares de guarda",
    risk: "Em risco: {t} ({s}/100) — faça outra cópia e confira a soma de verificação.",
    single: "{c} registro(s) existem em cópia única; uma falha os apaga.",
    unverified: "{c} registro(s) sem soma de verificação conferida; corrupção silenciosa passaria despercebida.",
    good: "Todos os registros acima de 60; mantenha o registro atualizado conforme o arquivo cresce.",
    rule: "Busque o 3-2-1 nos registros insubstituíveis: 3 cópias, 2 mídias, 1 fora de casa." },
  es: { copies: "copias", checksumOk: "suma de verificación comprobada", checksumBad: "suma de verificación NO comprobada",
    meta: "campos de metadatos", places: "lugares de custodia",
    risk: "En riesgo: {t} ({s}/100): haz otra copia y comprueba su suma de verificación.",
    single: "{c} registro(s) existen en copia única; un fallo los borra.",
    unverified: "{c} registro(s) sin suma de verificación comprobada; la corrupción silenciosa pasaría inadvertida.",
    good: "Todos los registros superan 60; mantén el registro al día a medida que crece el archivo.",
    rule: "Busca el 3-2-1 en los registros irremplazables: 3 copias, 2 medios, 1 fuera de casa." },
};

export function scoreRecord(r: ArchiveRecord): number {
  let s = 0;
  if (r.checksumOk) s += 30;
  s += Math.min(Math.max(r.copies, 0), 3) / 3 * 30;
  s += Math.min(Math.max(r.metadataFields, 0), 6) / 6 * 25;
  s += r.storages.length >= 2 ? 15 : r.storages.length === 1 ? 7 : 0;
  if (r.year < 1970 && r.copies < 2) s -= 10;
  return Math.max(0, Math.min(100, Math.round(s)));
}

export function validate(input: unknown): ArchiveRecord[] {
  const arr: unknown = Array.isArray(input) ? input
    : (input as { records?: unknown })?.records;
  if (!Array.isArray(arr) || arr.length === 0) throw new Error("expected a non-empty array of records");
  return arr.map((raw, i) => {
    const r = raw as Record<string, unknown>;
    if (typeof r?.title !== "string" || !r.title) throw new Error(`record ${i}: missing title`);
    const num = (k: string, d: number) => typeof r[k] === "number" && Number.isFinite(r[k]) ? r[k] as number : d;
    return {
      id: typeof r.id === "string" ? r.id : `rec-${i + 1}`,
      title: r.title,
      type: typeof r.type === "string" ? r.type : "misc",
      year: num("year", 2026),
      copies: Math.max(0, Math.trunc(num("copies", 1))),
      checksumOk: r.checksumOk === true,
      metadataFields: Math.max(0, Math.trunc(num("metadataFields", 0))),
      storages: Array.isArray(r.storages) ? r.storages.filter((x): x is string => typeof x === "string") : [],
    };
  });
}

export function analyze(input: unknown, lang: Lang = "en"): Result {
  const records = validate(input);
  const t = STR[lang] ?? STR.en;
  const scored = records.map((r) => ({ r, score: scoreRecord(r) }))
    .sort((a, b) => a.score - b.score || a.r.title.localeCompare(b.r.title));
  const items: Item[] = scored.map(({ r, score }) => ({
    id: r.id, title: `${r.title} (${r.year})`, score,
    detail: `${r.type} · ${r.copies} ${t.copies} · ${r.checksumOk ? t.checksumOk : t.checksumBad} · ${r.metadataFields} ${t.meta} · ${r.storages.length} ${t.places}${r.storages.length ? ": " + r.storages.join(", ") : ""}`,
  }));
  const atRisk = scored.filter((x) => x.score < 60);
  const notes: string[] = atRisk.slice(0, 3).map(({ r, score }) =>
    t.risk.replace("{t}", r.title).replace("{s}", String(score)));
  const single = records.filter((r) => r.copies <= 1).length;
  if (single) notes.push(t.single.replace("{c}", String(single)));
  const unverified = records.filter((r) => !r.checksumOk).length;
  if (unverified) notes.push(t.unverified.replace("{c}", String(unverified)));
  if (!atRisk.length) notes.push(t.good);
  notes.push(t.rule);
  const byType: Record<string, number> = {};
  for (const r of records) byType[r.type] = (byType[r.type] ?? 0) + 1;
  return {
    agente: "ara1317", total: records.length,
    score: Math.round(scored.reduce((a, x) => a + x.score, 0) / scored.length),
    alerts: atRisk.length, items, notes, byType,
    storages: [...new Set(records.flatMap((r) => r.storages))].sort(),
  };
}
