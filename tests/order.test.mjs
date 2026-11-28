// Fails if the app's section or requirement order drifts from docs/requirements.md.
import { readFileSync } from "fs";
import { SECTIONS, REQS } from "../site/content.js";
const doc = readFileSync("docs/requirements.md", "utf8").split("\n");
let sec = null; const docKeys = []; const secOf = {};
for (const line of doc) {
  if (line.startsWith("## ") && !line.startsWith("## App order")) sec = line.slice(3).trim();
  const m = line.match(/^### .*\[(\w+)\]\s*$/);
  if (m) { docKeys.push(m[1]); secOf[m[1]] = sec; }
}
const appKeys = SECTIONS.flatMap((s) => s.items);
let fail = false; const bad = (m) => { console.log("FAIL:", m); fail = true; };
if (JSON.stringify(appKeys) !== JSON.stringify(docKeys)) bad(`requirement order\n  app: ${appKeys}\n  doc: ${docKeys}`);
const listed = doc[doc.findIndex((l) => l.startsWith("## App order")) + 3]?.split(/,\s*/);
if (JSON.stringify(listed) !== JSON.stringify(docKeys)) bad("App order line in requirements.md doesn't match its headings");
const seen = [];
for (const s of SECTIONS) {
  const ds = new Set(s.items.map((k) => secOf[k]));
  if (ds.size !== 1) bad(`section ${s.name} mixes official sections ${[...ds]}`);
  const d = [...ds][0];
  if (seen.includes(d)) bad(`official section ${d} split across app sections`);
  seen.push(d);
}
for (const k of Object.keys(REQS)) if (!appKeys.includes(k)) bad("requirement not on home screen: " + k);
console.log(fail ? "ORDER TEST FAILED" : `order matches docs/requirements.md (${appKeys.length} requirements)`);
process.exit(fail ? 1 : 0);
