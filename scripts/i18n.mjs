// Tools for the translated releases. Run from the repository root:
//
//   node scripts/i18n.mjs sync <path to Manager source>   refresh i18n/labels.json and i18n/manager/*.json
//   node scripts/i18n.mjs glossary <lang> [release ...]   print the Manager terms a translator must use
//   node scripts/i18n.mjs term <lang> "English" ...       look up single terms (exact, then containing the words)
//   node scripts/i18n.mjs status <lang>                   list releases that are missing or out of date
//   node scripts/i18n.mjs check <lang>                    compare the structure of each translation with its source
//   node scripts/i18n.mjs stamp <lang>                    write sourceHash into translations that lack it
//   node scripts/i18n.mjs strings <lang>                  site text and example text: every key there, placeholders kept
//   node scripts/i18n.mjs examples <release>              print the English text of that release's interactive examples
//
// A release is a folder, src/releases/<version>/: en.md is the post, <lang>.md a translation and <name>.js an
// interactive example. The text of the examples in a language is "strings" in the front matter of <lang>.md.
//
// How translation works is described in README.md under "Languages".
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import matter from "gray-matter";

const root = process.cwd();
const releasesDir = path.join(root, "src", "releases");
const [command, ...args] = process.argv.slice(2);

const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const releases = () => fs.readdirSync(releasesDir, { withFileTypes: true }).filter((e) => e.isDirectory() && fs.existsSync(path.join(releasesDir, e.name, "en.md"))).map((e) => e.name).sort();
const post = (release, lang = "en") => path.join(releasesDir, release, `${lang}.md`);
// Every English sentence the interactive examples of a release show: the first argument of each
// Kit.t("…") call or, after  var t = Kit.t,  of each t("…") call. Comment lines hold examples, not text that is shown.
const literal = '"((?:[^"\\\\\\n]|\\\\.)*)"';
function exampleStrings(release) {
  const dir = path.join(releasesDir, release), found = new Set();
  for (const file of fs.readdirSync(dir).filter((name) => name.endsWith(".js")).sort()) {
    const source = read(path.join(dir, file)).split("\n").filter((line) => !/^\s*\/\//.test(line)).join("\n");
    for (const pattern of [new RegExp("\\bKit\\.t\\(\\s*" + literal, "g"), new RegExp("(?<![\\w.$])t\\(\\s*" + literal, "g")]) {
      for (const match of source.matchAll(pattern)) found.add(JSON.parse('"' + match[1].replace(/\\'/g, "'") + '"'));
    }
  }
  return [...found].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}
export const hash = (text) => crypto.createHash("sha1").update(text.replace(/\r\n/g, "\n")).digest("hex").slice(0, 12);
const split = (text) => { const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/); return m ? { front: m[1], body: m[2] } : { front: "", body: text }; };
const withoutFences = (text) => text.replace(/^```[\s\S]*?^```/gm, "");
// `single backticks` are on-screen names; ``double backticks`` are literal text (file names and the like).
const codeIn = (text) => [...withoutFences(text).matchAll(/(`+)([^`\n]+)\1/g)].map((m) => m[1] + m[2]);
const labelsIn = (text) => codeIn(text).filter((code) => !code.startsWith("``")).map((code) => code.slice(1));

function loadTerms(lang) {
  const labels = JSON.parse(read(path.join(root, "i18n", "labels.json")));
  const file = path.join(root, "i18n", "manager", `${lang}.json`);
  if (!fs.existsSync(file)) throw new Error(`No Manager translation for "${lang}" in i18n/manager/`);
  return { labels, strings: JSON.parse(read(file)).strings };
}

if (command === "sync") {
  const manager = args[0];
  if (!manager) throw new Error("Give the path to the Manager source.");
  const source = read(path.join(manager, "ManagerServer", "Globalization", "Strings.cs"));
  const labels = {};
  for (const m of source.matchAll(/public static string (\w+) => Get\(nameof\(\w+\)\) \?\? "((?:[^"\\]|\\.)*)"/g)) {
    const english = m[2].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    if (!(english in labels)) labels[english] = m[1];
  }
  fs.mkdirSync(path.join(root, "i18n", "manager"), { recursive: true });
  fs.writeFileSync(path.join(root, "i18n", "labels.json"), JSON.stringify(labels, null, 1) + "\n");
  const dir = path.join(manager, "ManagerServer", "Assets", "Translations");
  let count = 0;
  for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".json"))) {
    fs.writeFileSync(path.join(root, "i18n", "manager", name), JSON.stringify(JSON.parse(read(path.join(dir, name))), null, 1) + "\n");
    count++;
  }
  console.log(`${Object.keys(labels).length} labels, ${count} languages.`);
}

else if (command === "glossary") {
  const [lang, ...only] = args;
  const { labels, strings } = loadTerms(lang);
  const files = only.length ? only.map((name) => name.replace(/\.md$/, "")) : releases();
  const out = {};
  for (const file of files) for (const label of labelsIn(read(post(file)))) {
    const key = labels[label];
    if (key && strings[key] && strings[key] !== label) out[label] = strings[key];
  }
  console.log(JSON.stringify(Object.fromEntries(Object.entries(out).sort()), null, 1));
}

else if (command === "term") {
  const [lang, ...terms] = args;
  const { labels, strings } = loadTerms(lang);
  for (const term of terms) {
    const exact = Object.keys(labels).filter((english) => english.toLowerCase() === term.toLowerCase());
    const near = exact.length ? exact : Object.keys(labels).filter((english) => english.toLowerCase().includes(term.toLowerCase())).slice(0, 12);
    if (!near.length) console.log(term + "  →  (not a Manager term)");
    for (const english of near) console.log(english + "  →  " + (strings[labels[english]] ?? "(no translation)"));
  }
}

else if (command === "status") {
  const [lang] = args;
  const missing = [], stale = [], current = [];
  for (const file of releases()) {
    const target = post(file, lang);
    if (!fs.existsSync(target)) { missing.push(file); continue; }
    const stamp = (split(read(target)).front.match(/^sourceHash:\s*"?([0-9a-f]+)"?/m) || [])[1];
    (stamp === hash(read(post(file))) ? current : stale).push(file);
  }
  console.log(`${lang}: ${current.length} current, ${stale.length} out of date, ${missing.length} missing`);
  for (const file of stale) console.log("  out of date  " + file);
  for (const file of missing) console.log("  missing      " + file);
}

else if (command === "stamp") {
  const [lang] = args;
  for (const file of releases()) {
    const target = post(file, lang);
    if (!fs.existsSync(target)) continue;
    const text = read(target);
    const { front, body } = split(text);
    if (/^sourceHash:/m.test(front)) continue;
    fs.writeFileSync(target, `---\n${front}\nsourceHash: "${hash(read(post(file)))}"\n---\n${body}`);
    console.log("stamped " + file);
  }
}

else if (command === "check") {
  // A translation must keep the skeleton of its source: the same labels, links, examples, boxes,
  // headings, tables and code blocks. Anything else is a sign that something was dropped or invented.
  const [lang] = args;
  const shape = (text) => {
    const body = split(text).body;
    const plain = withoutFences(body);
    return {
      labels: codeIn(body).sort().join("\u0001"),
      links: [...plain.matchAll(/\]\((\/[^)\s]*|https?:[^)\s]*)\)/g)].map((m) => m[1]).sort().join(" "),
      widgets: [...plain.matchAll(/data-widget="([^"]+)"/g)].map((m) => m[1]).join(" "),
      boxes: [...plain.matchAll(/^:::[ \t]*(\w+)/gm)].map((m) => m[1]).join(" "),
      headings: [...plain.matchAll(/^(#{2,4}) /gm)].map((m) => m[1].length).join(""),
      tableRows: (plain.match(/^\|.*\|[ \t]*$/gm) || []).length,
      tableCells: (plain.match(/^\|.*\|[ \t]*$/gm) || []).map((row) => row.split("|").length).join(","),
      fences: [...body.matchAll(/^```[\s\S]*?^```/gm)].map((m) => m[0]).join("\n"),
      listItems: (plain.match(/^[ \t]*(?:[-*]|\d+\.) /gm) || []).length,
    };
  };
  let bad = 0, checked = 0;
  for (const file of releases()) {
    const target = post(file, lang);
    if (!fs.existsSync(target)) continue;
    checked++;
    const source = read(post(file)), translation = read(target);
    const a = shape(source), b = shape(translation);
    const problems = Object.keys(a).filter((key) => a[key] !== b[key]);
    const front = split(translation).front;
    for (const field of ["title", "description"]) if (!new RegExp(`^${field}:\\s*\\S`, "m").test(front)) problems.push(`front matter: ${field}`);
    if (new RegExp(`^navTitle:`, "m").test(split(source).front) && !/^navTitle:/m.test(front)) problems.push("front matter: navTitle");
    if (/^(areas|widgets|previous|layout|permalink|tags):/m.test(front)) problems.push("front matter: areas/widgets/previous must not be copied");
    if (problems.length) {
      bad++;
      console.log(`${file}: ${problems.join(", ")}`);
      if (problems.includes("labels")) {
        const want = a.labels.split("\u0001"), got = b.labels.split("\u0001");
        const count = (list) => list.reduce((m, x) => (m[x] = (m[x] || 0) + 1, m), {});
        const cw = count(want), cg = count(got);
        const diff = [...new Set([...want, ...got])].filter((x) => cw[x] !== cg[x]).slice(0, 8).map((x) => `"${x}" ${cw[x] || 0}→${cg[x] || 0}`);
        console.log("    labels: " + diff.join("; "));
      }
    }
  }
  console.log(`${lang}: ${checked} checked, ${bad} with differences`);
  process.exitCode = bad ? 1 : 0;
}

else if (command === "strings") {
  // The site text and the text of the interactive examples: every key present, every placeholder kept.
  const [lang] = args;
  const problems = [];
  const load = (file) => { try { return JSON.parse(read(path.join(root, file))); } catch (error) { problems.push(`${file}: ${fs.existsSync(path.join(root, file)) ? "not valid JSON" : "missing"}`); return null; } };
  const holes = (text) => (String(text).match(/\{\w+\}/g) || []).sort().join(" ");
  const english = load("i18n/ui/en.json"), local = load(`i18n/ui/${lang}.json`);
  if (english && local) {
    const flat = (object, prefix = "") => Object.entries(object).flatMap(([key, value]) => value && typeof value === "object" ? flat(value, prefix + key + ".") : [[prefix + key, value]]);
    const have = new Map(flat(local));
    for (const [key, value] of flat(english)) {
      if (!have.has(key) || !String(have.get(key)).trim()) problems.push(`ui: "${key}" is missing`);
      else if (holes(value) !== holes(have.get(key))) problems.push(`ui: "${key}" must keep ${holes(value)}`);
      have.delete(key);
    }
    for (const key of have.keys()) problems.push(`ui: "${key}" is not a key of en.json`);
  }
  // Each release has its own example text; nothing is shared between releases.
  for (const release of releases()) {
    const list = exampleStrings(release);
    if (!fs.existsSync(post(release, lang))) continue; // "status" reports a missing translation
    let strings;
    try { strings = matter(read(post(release, lang))).data.strings ?? {}; } catch (error) { problems.push(`${release}: front matter is not valid`); continue; }
    for (const text of list) {
      if (!strings[text] || !String(strings[text]).trim()) problems.push(`${release}: no translation of "${text.slice(0, 60)}"`);
      else if (holes(text) !== holes(strings[text])) problems.push(`${release}: "${text.slice(0, 40)}…" must keep ${holes(text)}`);
    }
    for (const key of Object.keys(strings)) if (!list.includes(key)) problems.push(`${release}: "${key.slice(0, 60)}" is not a string of its examples`);
  }
  for (const problem of problems) console.log("  " + problem);
  console.log(`${lang}: site text and examples, ${problems.length} problems`);
  process.exitCode = problems.length ? 1 : 0;
}

else if (command === "examples") {
  // What a translator of that release's examples has to translate: "strings" in the front matter of <lang>.md.
  console.log(JSON.stringify(exampleStrings(String(args[0]).replace(/\.md$/, "")), null, 2));
}

else if (command) console.log("Unknown command. See the top of scripts/i18n.mjs.");
