import { makeRng, SlotPicker, layoutOptions } from "../site/engine.js";
import { BANK, REQS, SECTIONS } from "../site/content.js";

import { report } from "./cues.mjs";
import { readFileSync, readdirSync, existsSync } from "fs";
let fail = false;
const bad = (m) => { console.log("FAIL:", m); fail = true; };

// 1. Answer positions balanced, never three in a row.
const rng = makeRng(12345); const p = new SlotPicker(rng);
const counts = [0, 0, 0, 0]; let total = 0, run = 1, maxRun = 1, last = -1;
for (let r = 0; r < 1000; r++) { p.newTest(); const n = 4 + Math.floor(rng() * 10);
  for (let i = 0; i < n; i++) { const s = p.next(4); counts[s]++; total++; run = s === last ? run + 1 : 1; last = s; maxRun = Math.max(maxRun, run); } }
const shares = counts.map((c) => +(100 * c / total).toFixed(1));
console.log("slot shares %", shares, "max streak", maxRun);
if (shares.some((x) => x > 30)) bad("a slot exceeds 30%");
if (maxRun >= 3) bad("three in a row");
for (let s = 0; s < 4; s++) { const o = layoutOptions("C", ["x", "y", "z"], s, rng); if (o[s] !== "C") bad("layout"); }

// 2. Guessing strategies stay near chance.
for (const [k, v] of Object.entries(report())) { const pct = 100 * v; console.log(`strategy ${k}: ${pct.toFixed(1)}%`); if (pct > 33 || pct < 15) bad(`strategy ${k} is a usable cue`); }

// 3. Bank sanity.
const ids = new Set();
for (const q of BANK) {
  if (ids.has(q.id)) bad("duplicate id " + q.id); ids.add(q.id);
  if (!REQS[q.r]) bad("unknown requirement " + q.r);
  if (!["mc", "order", "match"].includes(q.t)) bad("type " + q.t);
  if (q.t === "mc" && (q.w.length !== 3 || q.w.includes(q.a))) bad("mc options " + q.id);
  if (q.t === "order" && new Set(q.steps).size !== q.steps.length) bad("dup step " + q.id);
}
for (const s of SECTIONS) for (const k of s.items) { if (!REQS[k]) bad("missing req " + k); if (!BANK.some((q) => q.r === k)) bad("no questions for " + k); }

// 3b. Ordering only where order is the knowledge.
// Allowed only where doing the steps out of order is unsafe or simply doesn't work.
const ORDER_OK = new Set(["orienteering", "linerescue", "heart"]);
for (const q of BANK) if (q.t === "order" && !ORDER_OK.has(q.r)) bad("ordering not allowed for " + q.r + " " + q.id);

// 3c. Every local image exists; every image has a source; every photo has a credit.
const imgs = [];
for (const q of BANK) if (q.img) imgs.push([q.id, q.img]);
for (const k of Object.keys(REQS)) for (const c of [...(REQS[k].before || []), ...REQS[k].learn]) if (c.img) imgs.push([k + "/" + c.h, c.img]);
for (const [w, im] of imgs) {
  if (!im.src) bad("image without src " + w);
  else if (/^https:/.test(im.src)) { if (!/wikimedia\.org\//.test(im.src)) bad("photo not from Wikimedia " + w); if (!im.credit) bad("photo without credit " + w); }
  else if (!existsSync("site/" + im.src)) bad("missing image " + im.src);
}
for (const f of readdirSync("site/img")) if (!imgs.some(([, im]) => im.src === "img/" + f)) bad("unused image file img/" + f);

// 3d. Core content works anywhere: no local places, species or coast-only content outside site/regions.
const LOCAL = /la jolla|san diego|ocean|\btides?\b|sea lion|beach|torrey|\bcove\b|stingray|santa ana|bluff|\bsurf|\bseals?\b|tidepool|pacific|coastal|ice plant|lemonade|toyon|encelia|goldenbush|bladderpod|sagebrush|buckwheat|poppy|dudleya|fingertips|california/i;
for (const f of ["site/learn.js", "site/bank.js"]) {
  const m = readFileSync(f, "utf8").match(LOCAL); if (m) bad(`local content "${m[0]}" in ${f}`);
}

// 3e. Every question belongs to a requirement and has a row in docs/audit.csv.
const audit = readFileSync("docs/audit.csv", "utf8");
for (const q of BANK) {
  if (!REQS[q.r]) bad("question with no requirement " + q.id);
  if (!audit.includes(q.id + ",")) bad("question missing from audit " + q.id);
}

// Every question has a short explanation shown after he answers.
for (const q of BANK) { if (!q.x) bad("no explanation " + q.id); else if (q.x.split(" ").length > 30) bad("explanation too long " + q.id); }

// 3f. Wrong options never repeat the answer, and no question tests the same idea twice by wording.
const seenQ = new Set();
for (const q of BANK) { const k = q.r + "|" + (q.q || "").toLowerCase(); if (seenQ.has(k)) bad("duplicate question text " + q.id); seenQ.add(k); }

// 4. Banned content anywhere in the site's text.
const BANNED = [/second class<\/h1>/i, /\bXP\b/, /\bstreak/i, /I.m sure/i, /guess/i, /my logs|service hours|activity log/i, /\b[1-9][0-9]?[a-f]\.\s/, /type="text"/, /trail ready/i, /\$\d/, /\u2014/, /\u2013/, /myplate|menu|budget/i,
  /picture this/i, /because\.\.\./i, /\bbadges?\b/i, /pink|magenta|#ff69b4|#e75480/i, /poison control/i, /1-800/, /bowline steps|step 1/i,
  /square knot|two half hitches|taut-line|sheepshank|figure.eight knot|tripod lashing|round lashing|floor lashing/i];
for (const f of [...readdirSync("site").filter((f) => /\.(js|html|json|css)$/.test(f)), ...readdirSync("site/regions").map((f) => "regions/" + f)]) {
  const t = readFileSync("site/" + f, "utf8");
  for (const re of BANNED) if (re.test(t)) bad(`${f} contains ${re}`);
}
console.log(BANK.length, "questions;", Object.keys(REQS).length, "requirements");
console.log(fail ? "TESTS FAILED" : "ALL TESTS PASSED");
process.exit(fail ? 1 : 0);
