// Build data/circuits.json: an SVG outline for every circuit, keyed by F1-Predictor's circuit_key.
// Source: bacinger/f1-circuits (MIT), https://github.com/bacinger/f1-circuits
// Usage: node scripts/circuits.mjs
import { writeFileSync } from "node:fs";

const SRC = "https://raw.githubusercontent.com/bacinger/f1-circuits/master/f1-circuits.geojson";
// F1-Predictor circuit_key -> f1-circuits id
const IDS = {
  albert_park: "au-1953", shanghai: "cn-2004", suzuka: "jp-1962", bahrain: "bh-2002", jeddah: "sa-2021",
  miami: "us-2022", imola: "it-1953", monaco: "mc-1929", barcelona: "es-1991", madrid: "es-2026",
  montreal: "ca-1978", red_bull_ring: "at-1969", silverstone: "gb-1948", spa: "be-1925", hungaroring: "hu-1986",
  zandvoort: "nl-1948", monza: "it-1922", baku: "az-2016", singapore: "sg-2008", cota: "us-2012",
  mexico_city: "mx-1962", interlagos: "br-1940", las_vegas: "us-2023", lusail: "qa-2004",
  yas_marina_circuit: "ae-2009", sepang: "my-1999", portimao: "pt-2008", istanbul: "tr-2005",
  sochi: "ru-2014", paul_ricard: "fr-1969", hockenheim: "de-1932", nurburgring: "de-1927",
};

const geo = await (await fetch(SRC)).json();
const byId = Object.fromEntries(geo.features.map((f) => [f.properties.id, f]));
const W = 100; // every outline is scaled to 100 units wide (or tall, whichever is longer)
const out = {};
for (const [key, id] of Object.entries(IDS)) {
  const f = byId[id];
  if (!f) { console.warn("missing", key, id); continue; }
  const g = f.geometry;
  const coords = g.type === "LineString" ? g.coordinates : g.coordinates.flat();
  const lat0 = coords.reduce((s, c) => s + c[1], 0) / coords.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const pts = coords.map(([lon, lat]) => [lon * k, -lat]);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const span = Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0);
  const s = (v) => +(((v) / span) * W).toFixed(1);
  const p = pts.map(([x, y]) => [s(x - x0), s(y - y0)]);
  out[key] = {
    name: f.properties.Name,
    w: Math.max(...p.map((q) => q[0])),
    h: Math.max(...p.map((q) => q[1])),
    d: "M" + p.map((q) => q.join(" ")).join("L") + "Z",
    start: p[0],
  };
}
writeFileSync("data/circuits.json", JSON.stringify(out));
console.log(Object.keys(out).length + " circuits written to data/circuits.json");
