import type { Lang } from "./i18n";
import { copy } from "./i18n";

// Team colours: small dots next to a driver, never text or fills.
const TEAM_COLORS: [string, string][] = [
  ["red bull", "#3671C6"], ["ferrari", "#E8002D"], ["mercedes", "#27F4D2"], ["mclaren", "#FF8000"],
  ["aston martin", "#229971"], ["alpine", "#0093CC"], ["williams", "#64C4FF"], ["racing bulls", "#6692FF"],
  ["audi", "#52E252"], ["sauber", "#52E252"], ["haas", "#B6BABD"], ["cadillac", "#6B7280"],
];

export function teamColor(team?: string): string {
  const t = String(team ?? "").toLowerCase();
  return TEAM_COLORS.find(([k]) => t.includes(k))?.[1] ?? "#8F96A3";
}

export function num(lang: Lang, v: number, digits: number): string {
  const s = Number(v).toFixed(digits);
  return lang === "fr" ? s.replace(".", ",") : s;
}

export function pct(lang: Lang, p?: number | null): string {
  if (p == null) return "–";
  const v = p * 100;
  const sp = lang === "fr" ? " %" : "%";
  if (v >= 99.95) return "100" + sp;
  if (v < 0.05) return "0" + sp;
  return num(lang, v, v < 10 ? 1 : 0) + sp;
}

export function date(lang: Lang, iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? iso + "T12:00:00Z" : iso);
  return d.toLocaleDateString(copy[lang].locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function dateTime(lang: Lang, iso?: string): string {
  if (!iso) return "";
  const d = new Date(/Z|[+-]\d\d:?\d\d$/.test(iso) ? iso : iso + "Z");
  return d.toLocaleString(copy[lang].locale, {
    weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "UTC", timeZoneName: "short",
  });
}

export function gridCell(lang: Lang, g?: number | null): string {
  if (g === 0) return copy[lang].pitLane;
  return g ? "P" + g : "–";
}

// [1,2,3,5,6] -> "1–3, 5–6"
export function ranges(rs: number[]): string {
  const out: string[] = [];
  for (let i = 0; i < rs.length; ) {
    let j = i;
    while (j + 1 < rs.length && rs[j + 1] === rs[j] + 1) j++;
    out.push(i === j ? String(rs[i]) : `${rs[i]}–${rs[j]}`);
    i = j + 1;
  }
  return out.join(", ");
}

const SOURCES: Record<string, string> = {
  openf1: "OpenF1", jolpica: "Jolpica", fastf1: "FastF1", "open-meteo forecast": "Open-Meteo", "open-meteo archive": "Open-Meteo",
};
export function sourceName(s: string): string {
  return SOURCES[String(s).toLowerCase()] ?? s;
}
