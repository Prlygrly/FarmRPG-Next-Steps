// What a data refresh changed, for the nightly "Data refresh" PR: compares quests.js and items.js with the last commit.
// Run: node tools/data-diff.js   (prints Markdown; prints nothing when only the date line changed)
const { execSync } = require("child_process"), path = require("path");
const root = path.join(__dirname, "..");
const load = (file, ref) => {
  const text = ref ? execSync(`git show ${ref}:${file}`, { cwd: root, encoding: "utf8", maxBuffer: 64 << 20 }) : require("fs").readFileSync(path.join(root, file), "utf8");
  const m = { exports: {} };
  new Function("module", "globalThis", "window", text)(m, {}, undefined);
  return m.exports;
};
const list = (names, max = 30) => names.slice(0, max).join(", ") + (names.length > max ? `, … (${names.length - max} more)` : "");

const out = [];
const q0 = load("quests.js", "HEAD").quests, q1 = load("quests.js").quests;
const qAdd = Object.keys(q1).filter(n => !q0[n]), qGone = Object.keys(q0).filter(n => !q1[n]);
const qChanged = Object.keys(q1).filter(n => q0[n] && JSON.stringify(q0[n]) !== JSON.stringify(q1[n]));
if (qAdd.length) out.push(`- **+${qAdd.length} quests:** ${list(qAdd)}`);
if (qChanged.length) out.push(`- **${qChanged.length} quests changed** (dates, needs or rewards): ${list(qChanged, 15)}`);
if (qGone.length) out.push(`- **${qGone.length} quests no longer on buddy.farm:** ${list(qGone, 15)}`);
const i0 = load("items.js", "HEAD"), i1 = load("items.js");
const iAdd = Object.keys(i1).filter(n => i0[n] == null);
if (iAdd.length) out.push(`- **+${iAdd.length} items:** ${list(iAdd)}`);
if (out.length) console.log(out.join("\n"));
