// Checks areas.json and dodecanese.json. With a folder as argument, also writes areas.js and dodecanese.js there (for the preview page).
import { readFileSync, writeFileSync } from "node:fs";
const bad = [], dir = new URL(".", import.meta.url);
const read = f => readFileSync(new URL(f, dir), "utf8");
const areasText = read("areas.json"), dodText = read("dodecanese.json");
const areas = JSON.parse(areasText), dod = JSON.parse(dodText);
const date = /^20\d\d-\d\d-\d\d$/, hour = "([01]\\d|2[0-3]):[0-5]\\d";
const hours = new RegExp(`^(day|night|both|duty|${hour}-${hour}(, ${hour}-${hour})*)$`);
const phones = s => !s || s.split(", ").every(p => /^\d{10}$/.test(p));
const text = s => typeof s === "string" && !/[<>`\\]|\$\{/.test(s);
for (const [id, a] of Object.entries(areas)) {
  if (!a.el || !a.en || !a.source || !/^https:\/\//.test(a.url) || !date.test(a.copied) || !Array.isArray(a.rows) || !a.rows.length) { bad.push(id + ": header or rows"); continue; }
  const seen = new Set();
  for (const r of a.rows) {
    const c = r.split("|").map(x => x.trim());
    if (c.length !== 6 || !date.test(c[0]) || !c[1] || !c[3] || !phones(c[4]) || !hours.test(c[5]) || !text(r)) bad.push(id + ": " + r);
    if (seen.has(r)) bad.push(id + " twice: " + r); seen.add(r);
  }
}
for (const id of ["rethymno", "messinia", "arcadia", "lesvos", "agrinio"]) if (!areas[id]) bad.push("missing area " + id);
if (!date.test(dod.copied)) bad.push("dodecanese copied");
for (const [id, p] of Object.entries(dod.pharmacies)) if (p.length !== 5 || !["rhodes", "kos", "karpathos", "symi"].includes(p[0]) || !p[1] || !p[3] || !phones(p[4]) || !p.every(text)) bad.push("pharmacy " + id);
for (const [d, ids] of Object.entries(dod.days)) {
  if (!date.test(d)) bad.push("day " + d);
  for (const x of ids.split(" ")) { const [id, k = ""] = x.split(":"); if (!dod.pharmacies[id] || !["", "d", "n"].includes(k)) bad.push(d + " " + x); }
}
if (bad.length) { console.error("NOT OK\n" + bad.join("\n")); process.exit(1); }
const out = process.argv[2];
if (out) { writeFileSync(out + "/areas.js", "window.AREAS = " + areasText.trim() + ";\n"); writeFileSync(out + "/dodecanese.js", "window.DODECANESE = " + dodText.trim() + ";\n"); }
for (const [id, a] of Object.entries(areas)) { const d = a.rows.map(r => r.slice(0, 10)).sort(); console.log(id, d[0], "to", d.at(-1), a.rows.length); }
const days = Object.keys(dod.days).sort(); console.log("dodecanese", days[0], "to", days.at(-1), "OK");
