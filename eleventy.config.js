import fs from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import anchor from "markdown-it-anchor";
import container from "markdown-it-container";

const run = promisify(execFile);

const slugify = (text) => text.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const plain = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
  .replace(/\s+/g, " ").trim();

const json = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const languages = json("src/_data/languages.json");
const site = json("src/_data/site.json");
const home = (lang) => (!lang || lang === "en" ? "/" : `/${lang}/`);

// Site text per language, English filling the gaps (same rule as src/_data/ui.js).
const uiEnglish = json("i18n/ui/en.json");
const ui = (lang) => (lang && lang !== "en" && fs.existsSync(`i18n/ui/${lang}.json`) ? json(`i18n/ui/${lang}.json`) : uiEnglish);

// Boxes written in Markdown as  ::: note Optional title  ...  :::  The default titles are in i18n/ui/<lang>.json.
const boxes = uiEnglish.boxes;
const boxTitle = (name, lang) => ui(lang).boxes?.[name] || boxes[name];

// Names of things on screen. The releases write them in English inside backticks; on a translated page
// each is replaced by the wording Manager itself uses in that language (i18n/manager/<lang>.json,
// refreshed with "node scripts/i18n.mjs sync"). A label Manager has no translation for stays in English.
const labelKeys = json("i18n/labels.json");
const managerStrings = new Map();
function label(english, lang) {
  if (!lang || lang === "en") return null;
  if (!(english in labelKeys)) {
    // "Days" where Manager only has "days": the same word, capitalised the way the release wrote it.
    const lower = english[0].toLowerCase() + english.slice(1);
    if (lower !== english && lower in labelKeys) {
      const local = label(lower, lang);
      return local ? local[0].toUpperCase() + local.slice(1) : null;
    }
    return null;
  }
  if (!managerStrings.has(lang)) {
    const file = `i18n/manager/${lang}.json`;
    managerStrings.set(lang, fs.existsSync(file) ? json(file).strings : {});
  }
  // Some of Manager's strings carry invisible direction marks or stray spaces; they are not part of the label.
  const translated = managerStrings.get(lang)[labelKeys[english]]?.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").replace(/\s+/g, " ").trim();
  if (translated && /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(translated)) return null;
  return translated && translated !== english ? translated : null;
}
const localizeLabels = (source, lang) => (!lang || lang === "en" ? source : source.split(/(^```[\s\S]*?^```)/m)
  .map((part, i) => (i % 2 ? part : part.replace(/(?<!`)`([^`\n]+)`(?!`)/g, (all, text) => "`" + (label(text, lang) ?? text) + "`"))).join(""));

// Which releases exist in which language, to point links at the translation when there is one.
const translated = (lang, key) => fs.existsSync(`src/releases${key}${lang}.md`);

// Manager's version numbers are dates: 26.12.27 is 27 December 2026. Comparing them part by part as numbers
// puts 26.12.5 before 26.12.15, which comparing them as text would not.
const versionParts = (version) => String(version).split(".").map(Number);
const compareVersions = (a, b) => {
  const [x, y] = [versionParts(a), versionParts(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
};

// Dates in the reader's language. English is written the British way (27 December 2026). The two languages
// Node has no month names for (dv, ht) get the date in figures.
const formatters = new Map();
function formatDate(date, lang, options, fallback) {
  const code = !lang || lang === "en" ? "en-GB" : lang;
  if (!Intl.DateTimeFormat.supportedLocalesOf([code]).length) return fallback(date.toISOString());
  const id = code + JSON.stringify(options);
  if (!formatters.has(id)) formatters.set(id, new Intl.DateTimeFormat(code, { timeZone: "UTC", ...options }));
  return formatters.get(id).format(date);
}
const longDate = (date, lang) => formatDate(date, lang, { day: "numeric", month: "long", year: "numeric" }, (iso) => iso.slice(0, 10));
const monthYear = (date, lang) => formatDate(date, lang, { month: "long", year: "numeric" }, (iso) => iso.slice(0, 7));

export default function (eleventyConfig) {
  // Rewrites root-relative URLs when the site is built with --pathprefix
  // (needed only while it is served from username.github.io/repository/).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addWatchTarget("./src/css/");
  eleventyConfig.addWatchTarget("./public/js/");
  eleventyConfig.addWatchTarget("./src/releases/");
  eleventyConfig.addWatchTarget("./tailwind.config.js");
  eleventyConfig.addWatchTarget("./i18n/");

  const markdown = markdownIt({ html: true, linkify: false, typographer: true })
    .use(anchor, { slugify, level: [2, 3], tabIndex: false });
  for (const name of Object.keys(boxes)) {
    markdown.use(container, name, {
      render(tokens, index, options, env) {
        const token = tokens[index];
        if (token.nesting !== 1) return "</div></div>\n";
        const title = token.info.trim().slice(name.length).trim() || boxTitle(name, env?.lang);
        return `<div class="box box-${name}"><div class="box-title">${markdown.utils.escapeHtml(title)}</div><div class="box-body">\n`;
      },
    });
  }
  // Wide tables scroll inside their own box instead of stretching the page.
  markdown.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n';
  markdown.renderer.rules.table_close = () => "</table></div>\n";
  // `Single backticks` are names of things on screen and are shown as labels.
  // ``Double backticks`` are literal text (headers, status codes, file names) and are shown as code.
  const renderCode = markdown.renderer.rules.code_inline;
  markdown.renderer.rules.code_inline = (tokens, index, options, env, self) => {
    const token = tokens[index];
    if (token.markup !== "`") token.attrSet("class", "literal");
    // On a translated page a label is shown in Manager's wording; the English stays as a tooltip.
    const local = token.markup === "`" ? label(token.content, env?.lang) : null;
    if (local) { token.attrSet("title", token.content); token.content = local; }
    return renderCode(tokens, index, options, env, self);
  };
  // On a translated page: links go to the translated release and to the guides in the same language, and
  // headings get the same ids as on the English page so that "#anchors" work in every language and script.
  const englishIds = new Map();
  const headingIds = (key) => {
    if (!englishIds.has(key)) {
      const file = `src/releases${key}en.md`;
      const body = fs.existsSync(file) ? fs.readFileSync(file, "utf8").replace(/^---[\s\S]*?\n---\r?\n/, "") : "";
      englishIds.set(key, markdown.parse(body, { lang: "en" }).filter((t) => t.type === "heading_open" && t.attrGet("id")).map((t) => t.attrGet("id")));
    }
    return englishIds.get(key);
  };
  markdown.core.ruler.push("localize", (state) => {
    const lang = state.env?.lang;
    if (!lang || lang === "en") return;
    const ids = state.env.key ? headingIds(state.env.key) : [];
    let heading = 0;
    for (const token of state.tokens) {
      if (token.type === "heading_open" && (token.tag === "h2" || token.tag === "h3")) {
        const id = ids[heading++];
        if (id) token.attrSet("id", id);
        else if (!token.attrGet("id")) token.attrSet("id", `section-${heading}`);
      }
      for (const child of token.children ?? []) {
        if (child.type !== "link_open") continue;
        const href = child.attrGet("href") ?? "";
        const release = href.match(/^(\/[0-9.]+\/)(#.*)?$/);
        if (release && translated(lang, release[1])) child.attrSet("href", `/${lang}${href}`);
        // The guides exist in the same languages at the same addresses.
        if (href.startsWith(site.guides + "/")) child.attrSet("href", `${site.guides}/${lang}${href.slice(site.guides.length)}`);
      }
    }
  });
  eleventyConfig.setLibrary("md", markdown);
  eleventyConfig.addGlobalData("lang", "en");

  // Releases in every language, newest first.
  eleventyConfig.addCollection("releases", (collection) =>
    collection.getFilteredByTag("release").sort((a, b) => compareVersions(b.data.version, a.data.version)));

  // The releases as a reader of one language sees them: the translation where there is one, otherwise the
  // English post. This runs on every page, so the releases are indexed once per build.
  const indexes = new WeakMap();
  const indexOf = (releases) => {
    let index = indexes.get(releases);
    if (!index) {
      index = { byLang: new Map(), inLang: new Map() };
      for (const release of releases) {
        const { lang, key } = release.data;
        if (!index.byLang.has(lang)) index.byLang.set(lang, { list: [], byKey: new Map() });
        index.byLang.get(lang).list.push(release);
        index.byLang.get(lang).byKey.set(key, release);
      }
      indexes.set(releases, index);
    }
    return index;
  };
  eleventyConfig.addFilter("inLang", (releases, lang) => {
    const index = indexOf(releases);
    const code = lang || "en";
    if (!index.inLang.has(code)) {
      const english = index.byLang.get("en")?.list ?? [];
      const local = index.byLang.get(code)?.byKey;
      index.inLang.set(code, code === "en" || !local ? [...english] : english.map((release) => local.get(release.data.key) ?? release));
    }
    return index.inLang.get(code);
  });
  eleventyConfig.addFilter("home", home);
  // The same page in every language: [{ code, native, dir, url, exists }]. A release that has no
  // translation yet points at that language's home page and is marked exists: false.
  eleventyConfig.addFilter("alternates", (releases, key, isRelease) => languages.map((language) => {
    if (!isRelease) return { ...language, url: home(language.code), exists: true };
    const release = indexOf(releases).byLang.get(language.code)?.byKey.get(key);
    return { ...language, url: release ? release.url : home(language.code), exists: Boolean(release) };
  }));
  eleventyConfig.addFilter("fill", (text, values) => String(text ?? "").replace(/\{(\w+)\}/g, (all, name) => values?.[name] ?? all));
  eleventyConfig.addFilter("language", (code) => languages.find((language) => language.code === code) ?? languages[0]);
  // "Read the {guides}." with links = { guides: [text, address] } becomes the sentence with a link in it.
  // The translation decides where the link stands and how its text is inflected.
  eleventyConfig.addFilter("fillLinks", (text, links) => markdown.utils.escapeHtml(String(text ?? "")).replace(/\{(\w+)\}/g, (all, name) =>
    links?.[name] ? `<a class="font-semibold text-indigo-700 hover:underline" href="${links[name][1]}">${markdown.utils.escapeHtml(String(links[name][0]))}</a>` : all));

  // Data written into a page for a script to read. "<" is escaped so that no text can end the script element.
  eleventyConfig.addFilter("inlineJson", (value) => JSON.stringify(value ?? {}).replace(/</g, "\\u003c"));

  // [{ label: "December 2026", releases: [...] }], in the order of the list given.
  eleventyConfig.addFilter("byMonth", (releases, lang) => {
    const months = [];
    for (const release of releases) {
      const label = monthYear(release.data.released, lang);
      if (months.at(-1)?.label !== label) months.push({ label, releases: [] });
      months.at(-1).releases.push(release);
    }
    return months;
  });
  eleventyConfig.addFilter("neighbour", (releases, url, step) => {
    const index = releases.findIndex((release) => release.url === url);
    return index < 0 ? null : releases[index + step] ?? null;
  });
  eleventyConfig.addFilter("longDate", (date, lang) => longDate(date, lang));
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  eleventyConfig.addFilter("isoTime", (date) => date.toISOString());
  // The h2 headings of a rendered release, for "In this release".
  eleventyConfig.addFilter("toc", (html) =>
    [...String(html ?? "").matchAll(/<h2\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], text: plain(m[2]) })));
  // Links inside a feed entry have to carry the site's address.
  eleventyConfig.addFilter("absolute", (html, base) => String(html ?? "").replace(/\s(href|src)="\//g, ` $1="${base}/`));
  // Markdown source of a release with boxes turned into quotes, for index.md and llms-full.txt.
  eleventyConfig.addFilter("portable", (source, lang) => localizeLabels(String(source ?? ""), lang)
    .replace(/<div data-widget="[^"]*"[^>]*><\/div>\n?/g, "")
    .replace(/^:::[ \t]*(\w+)[ \t]*(.*)$/gm, (line, name, title) => (boxes[name] ? `> **${title || boxTitle(name, lang)}**` : line))
    .replace(/^:::\s*$/gm, "")
    .trim());

  // Tailwind scans the generated HTML, so it runs after every Eleventy build.
  eleventyConfig.on("eleventy.after", async () => {
    // The interactive examples of each release are published beside it: /26.12.27/<name>.js.
    // A release only ever loads its own. Their text is in the page itself (see layout.njk).
    for (const version of fs.readdirSync("src/releases").filter((name) => fs.statSync(`src/releases/${name}`).isDirectory())) {
      const from = `src/releases/${version}`;
      const examples = fs.readdirSync(from).filter((name) => name.endsWith(".js"));
      if (!examples.length) continue;
      fs.mkdirSync(`_site/${version}`, { recursive: true });
      for (const name of examples) fs.copyFileSync(`${from}/${name}`, `_site/${version}/${name}`);
    }
    await run(process.execPath, [
      "node_modules/tailwindcss/lib/cli.js",
      "-i", "src/css/input.css",
      "-o", "_site/style.css",
      "--minify",
    ]);
  });

  return {
    dir: { input: "src", output: "_site" },
    // Releases are plain Markdown: braces in them are text, not template code.
    markdownTemplateEngine: false,
  };
}
