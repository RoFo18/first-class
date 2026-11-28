// Plain content dump for review: every requirement's cards and questions, in app order.
import { BANK, REQS, SECTIONS } from "../site/content.js";
const keys = process.argv.slice(2).length ? process.argv.slice(2) : SECTIONS.flatMap((s) => s.items);
for (const k of keys) {
  const r = REQS[k]; console.log(`\n### ${k}: ${r.name}`);
  for (const c of [...(r.before || []).map((c) => ({ ...c, b: 1 })), ...r.learn]) console.log(`${c.b ? "[before] " : ""}== ${c.h}${c.img ? (c.img.src.startsWith("img/") ? " [diagram " + c.img.src + "]" : " [photo]") : ""}\n  ${c.p.join("\n  ")}`);
  for (const q of BANK.filter((q) => q.r === k)) {
    if (q.t === "mc") console.log(`Q ${q.id}${q.img ? (q.img.src.startsWith("img/") ? " [diagram " + q.img.src + "]" : " [photo]") : ""}: ${q.q} => ${q.a} | wrong: ${q.w.join(" / ")}`);
    else if (q.t === "order") console.log(`ORDER ${q.id}: ${q.q} :: ${q.steps.join(" > ")}`);
    else console.log(`MATCH ${q.id}: ${q.q} :: ${q.pairs.map((p) => p.join(" = ")).join("; ")}`);
    console.log(`   explanation: ${q.x}`);
  }
}
