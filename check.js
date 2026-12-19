// Run with: node check.js
const fs = require("fs"), path = require("path");
const read = f => fs.readFileSync(path.join(__dirname, f), "utf8");
const { DAYS, PASS, MIX, MOCKS } = new Function(read("data.js") + "\n" + read("more.js") + "\nreturn { DAYS, PASS, MIX, MOCKS };")();
const bad = [], seen = new Set();
let n = 0, words = 0;
function check(q, where) {
  n++;
  if (q.length !== 4) return bad.push(`${where}: needs 4 fields: ${q[1]}`);
  if (q[0] === "Error") {
    if (q[1].split(" / ").length !== 3 || ![0, 1, 2, 3].includes(q[2])) bad.push(`${where}: bad error question: ${q[1]}`);
  } else if (!Array.isArray(q[2]) || q[2].length !== 4 || new Set(q[2]).size !== 4) bad.push(`${where}: needs 4 different options: ${q[1]}`);
}
DAYS.forEach((d, i) => {
  d.q.forEach((q, j) => check(q, `data.js unit ${i + 1} question ${j + 1}`));
  if (d.p && !PASS[d.p]) bad.push(`unit ${i + 1}: passage ${d.p} is missing`);
  if (d.test && d.q.length + d.bank !== d.test) bad.push(`unit ${i + 1}: test should have ${d.test} questions`);
  d.w.trim().split("\n").forEach(line => {
    const p = line.split("~"); words++;
    if (p.length !== 5) bad.push(`unit ${i + 1}: word needs 5 parts: ${line}`);
    if (seen.has(p[0])) bad.push(`word repeated: ${p[0]}`);
    seen.add(p[0]);
  });
});
MIX.forEach((m, i) => { if (!m.p) bad.push(`mix ${i + 1}: no passage`); m.q.forEach((q, j) => check(q, `mix ${i + 1} question ${j + 1}`)); });
MOCKS.forEach(m => { if (m.q.length + m.bank !== 20) bad.push(`${m.id}: should have 20 questions`); m.q.forEach((q, j) => check(q, `${m.id} question ${j + 1}`)); });
if (MIX.length !== 23) bad.push("there should be 23 daily mixes");
console.log(`${n} questions and ${words} words checked.`);
console.log(bad.length ? bad.join("\n") : "No problems found.");
process.exit(bad.length ? 1 : 0);
