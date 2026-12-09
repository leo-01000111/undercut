// Build-time access to the F1-Predictor export vendored in data/ (see scripts/sync-data.mjs).
const files = import.meta.glob("../../data/**/*.json", { eager: true, import: "default" }) as Record<string, any>;

function json(path: string): any {
  return files["../../data/" + path];
}

export const live: any = json("live.json");
export const index: any = json("f1/index.json") ?? { seasons: [] };
const names: Record<string, { name: string; short: string }> = json("drivers.json") ?? {};

export function seasonDoc(year: number): any {
  return json(`f1/${year}/season.json`);
}

export function raceDoc(year: number, round: number): any {
  return json(`f1/${year}/R${String(round).padStart(2, "0")}.json`);
}

export function seasons(): any[] {
  return index.seasons ?? [];
}

// Driver codes come from the export; full names from data/drivers.json (code when unknown).
export function driverName(code: string): string {
  return names[code]?.name ?? code;
}
export function driverShort(code: string): string {
  return names[code]?.short ?? code;
}

// URL slug of a race: "Abu Dhabi Grand Prix" -> "abu-dhabi". Unique within a season.
export function raceSlug(rounds: any[], round: number): string {
  const base = (r: any) =>
    String(r.name ?? "round-" + r.round)
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase().replace(/grand prix/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "round-" + r.round;
  const me = rounds.find((r) => r.round === round);
  const slug = base(me ?? { round });
  const clash = rounds.filter((r) => base(r) === slug).length > 1;
  return clash ? `${slug}-${round}` : slug;
}

export function seasonRounds(year: number): any[] {
  return seasons().find((s) => s.year === year)?.rounds ?? [];
}

export function raceUrlPath(year: number, round: number): string {
  return `/${year}/${raceSlug(seasonRounds(year), round)}/`;
}

// Grand Prix names in French; English names come from the export.
const GP_FR: Record<string, string> = {
  "Australian": "d'Australie", "Chinese": "de Chine", "Japanese": "du Japon", "Bahrain": "de Bahreïn",
  "Saudi Arabian": "d'Arabie saoudite", "Miami": "de Miami", "Emilia Romagna": "d'Émilie-Romagne", "Monaco": "de Monaco",
  "Spanish": "d'Espagne", "Barcelona": "de Barcelone", "Canadian": "du Canada", "Austrian": "d'Autriche",
  "British": "de Grande-Bretagne", "Belgian": "de Belgique", "Hungarian": "de Hongrie", "Dutch": "des Pays-Bas",
  "Italian": "d'Italie", "Azerbaijan": "d'Azerbaïdjan", "Singapore": "de Singapour", "United States": "des États-Unis",
  "Mexico City": "de Mexico", "São Paulo": "de São Paulo", "Las Vegas": "de Las Vegas", "Qatar": "du Qatar",
  "Abu Dhabi": "d'Abou Dabi", "Madrid": "de Madrid",
};
export function gp(lang: string, name: string): string {
  if (lang !== "fr" || !name) return name;
  const m = /^(.*) Grand Prix$/.exec(name);
  const fr = m ? GP_FR[m[1]] : undefined;
  return fr ? `Grand Prix ${fr}` : name;
}
