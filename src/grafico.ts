import { analyze } from "./core.ts";
import { DEMO } from "./demo.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function graficoSvg(): string {
  const r = analyze(DEMO, "en");
  const items = [...r.items].sort((a, b) => b.score - a.score);
  const W = 880, rowH = 44, H = 96 + items.length * rowH;
  const bars = items.map((it, i) => {
    const y = 76 + i * rowH, w = Math.round(460 * it.score / 100);
    const color = it.score < 60 ? "#e2603f" : "#35d07f";
    return `<text x="24" y="${y + 17}" font-size="15" fill="#e8e2d4">${esc(it.title)}</text>` +
      `<rect x="330" y="${y}" width="460" height="22" rx="11" fill="#ffffff22"/>` +
      `<rect x="330" y="${y}" width="${w}" height="22" rx="11" fill="${color}"/>` +
      `<text x="806" y="${y + 17}" font-size="15" font-weight="700" fill="${color}">${it.score}</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="sans-serif" role="img" aria-label="ARA 1317 preservation scores">\n` +
    `<rect width="${W}" height="${H}" rx="24" fill="#07130d"/>\n` +
    `<text x="24" y="42" font-size="22" font-weight="700" fill="#f4f1ea">ARA 1317 · Preservation score by record</text>\n${bars}\n</svg>\n`;
}
