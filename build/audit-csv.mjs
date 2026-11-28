// Writes docs/audit.csv: one row per question, Learn line and image in the merged content,
// each tied to the expected sign-off answer in docs/requirements.md it serves (closest by shared words).
import { writeFileSync, readFileSync } from "node:fs";
import { BANK, REQS } from "../site/content.js";
const doc = readFileSync("docs/requirements.md", "utf8").split("\n");
const num = {}, expected = {};
let cur = null;
for (const l of doc) {
  const m = l.match(/^### (\S+?)\.? .*\[(\w+)\]\s*$/);
  if (m) { cur = m[2]; num[cur] = m[1]; expected[cur] = []; continue; }
  if (l.startsWith("#")) cur = null;
  else if (cur && /^- /.test(l) && !/^- (First sentence|Second sentence|Left out)/.test(l)) expected[cur].push(l.slice(2));
}
const words = (s) => new Set(String(s).toLowerCase().match(/[a-z]{4,}/g) || []);
function serves(k, text) {
  const w = words(text); let best = expected[k][0], score = -1;
  for (const e of expected[k]) { const ew = words(e); let n = 0; for (const x of w) if (ew.has(x)) n++; if (n > score) { score = n; best = e; } }
  return best;
}
const esc = (s) => { s = String(s); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const rows = [["item", "kind", "where", "requirement", "text", "serves this expected answer", "why it's here"]];
for (const q of BANK) {
  const text = q.t === "mc" ? `${q.q} => ${q.a}` : q.t === "order" ? `${q.q} :: ${q.steps.join(" > ")}` : `${q.q} :: ${q.pairs.map((p) => p.join(" = ")).join("; ")}`;
  const why = q.t === "order" ? "Order is the knowledge: steps out of order are unsafe or don't work (allowlisted)."
    : q.img ? "Recognition from a photo, which the requirement needs at sign-off." : "Tests the knowledge behind the requirement, answerable from its Learn cards.";
  rows.push([q.id, "question " + q.t, q.src, num[q.r], text, serves(q.r, text), why]);
  if (q.img) rows.push([q.id + "/img", "image", q.src, num[q.r], q.img.src, serves(q.r, text), "Question photo; no text on it; different from the Learn photo so it can't be memorized."]);
}
for (const [k, r] of Object.entries(REQS)) for (const c of [...(r.before || []).map((c) => ({ ...c, b: 1 })), ...r.learn]) {
  c.p.forEach((l, i) => rows.push([`${k}/${c.h}/${i + 1}`, c.b ? "before line" : "learn line", "", num[k], l, serves(k, c.h + " " + l), c.b ? "Prerequisite the requirement depends on." : "Teaches what a question or the expected answer needs."]));
  if (c.img) rows.push([`${k}/${c.h}/img`, c.img.src.startsWith("img/") ? "diagram" : "image", "", num[k], c.img.src, serves(k, c.h + " " + c.p.join(" ")), "Shows what the card teaches where a picture beats words."]);
}
writeFileSync("docs/audit.csv", rows.map((r) => r.map(esc).join(",")).join("\n") + "\n");
console.log(rows.length - 1, "rows");
