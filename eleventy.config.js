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

// Boxes written in Markdown as  ::: note Optional title  ...  :::
const boxes = { note: "Note", tip: "Tip", warning: "Warning", example: "Example", action: "What you need to do" };

// Manager's version numbers are dates: 26.12.27 is 27 December 2026. Comparing them part by part as numbers
// puts 26.12.5 before 26.12.15, which comparing them as text would not.
const versionParts = (version) => String(version).split(".").map(Number);
const compareVersions = (a, b) => {
  const [x, y] = [versionParts(a), versionParts(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
};

const format = (options) => (date) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(date);
const longDate = format({ day: "numeric", month: "long", year: "numeric" });
const monthYear = format({ month: "long", year: "numeric" });

export default function (eleventyConfig) {
  // Rewrites root-relative URLs when the site is built with --pathprefix
  // (needed only while it is served from username.github.io/repository/).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addWatchTarget("./src/css/");
  eleventyConfig.addWatchTarget("./public/js/");
  eleventyConfig.addWatchTarget("./tailwind.config.js");

  const markdown = markdownIt({ html: true, linkify: false, typographer: true })
    .use(anchor, { slugify, level: [2, 3], tabIndex: false });
  for (const [name, defaultTitle] of Object.entries(boxes)) {
    markdown.use(container, name, {
      render(tokens, index) {
        const token = tokens[index];
        if (token.nesting !== 1) return "</div></div>\n";
        const title = token.info.trim().slice(name.length).trim() || defaultTitle;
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
    if (tokens[index].markup !== "`") tokens[index].attrSet("class", "literal");
    return renderCode(tokens, index, options, env, self);
  };
  eleventyConfig.setLibrary("md", markdown);

  // Releases, newest first.
  eleventyConfig.addCollection("releases", (collection) =>
    collection.getFilteredByTag("release").sort((a, b) => compareVersions(b.data.version, a.data.version)));

  // [{ label: "December 2026", releases: [...] }], in the order of the list given.
  eleventyConfig.addFilter("byMonth", (releases) => {
    const months = [];
    for (const release of releases) {
      const label = monthYear(release.data.released);
      if (months.at(-1)?.label !== label) months.push({ label, releases: [] });
      months.at(-1).releases.push(release);
    }
    return months;
  });
  eleventyConfig.addFilter("neighbour", (releases, url, step) => {
    const index = releases.findIndex((release) => release.url === url);
    return index < 0 ? null : releases[index + step] ?? null;
  });
  eleventyConfig.addFilter("longDate", (date) => longDate(date));
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  eleventyConfig.addFilter("isoTime", (date) => date.toISOString());
  // The h2 headings of a rendered release, for "In this release".
  eleventyConfig.addFilter("toc", (html) =>
    [...String(html ?? "").matchAll(/<h2\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], text: plain(m[2]) })));
  // Links inside a feed entry have to carry the site's address.
  eleventyConfig.addFilter("absolute", (html, base) => String(html ?? "").replace(/\s(href|src)="\//g, ` $1="${base}/`));
  // Markdown source of a release with boxes turned into quotes, for index.md and llms-full.txt.
  eleventyConfig.addFilter("portable", (source) => String(source ?? "")
    .replace(/<div data-widget="[^"]*"[^>]*><\/div>\n?/g, "")
    .replace(/^:::[ \t]*(\w+)[ \t]*(.*)$/gm, (line, name, title) => (boxes[name] ? `> **${title || boxes[name]}**` : line))
    .replace(/^:::\s*$/gm, "")
    .trim());

  // Tailwind scans the generated HTML, so it runs after every Eleventy build.
  eleventyConfig.on("eleventy.after", async () => {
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
