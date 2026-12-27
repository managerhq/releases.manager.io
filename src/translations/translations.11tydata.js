// Translated releases: src/translations/de/26.12.27.md becomes /de/26.12.27/.
// A translation carries only title, description, navTitle and sourceHash in its front matter;
// areas, widgets and previous always come from the English release, so they cannot drift apart.
import fs from "node:fs";
import matter from "gray-matter";

const cache = new Map();
function english(version) {
  if (!cache.has(version)) {
    const file = `src/releases/${version}.md`;
    cache.set(version, fs.existsSync(file) ? matter(fs.readFileSync(file, "utf8")).data : {});
  }
  return cache.get(version);
}
const version = (data) => data.page.fileSlug;
const lang = (data) => data.page.filePathStem.split("/")[2]; // ["", "translations", "de", "26.12.27"]

export default {
  layout: "release.njk",
  tags: "release",
  permalink: (data) => `/${lang(data)}/${version(data)}/`,
  eleventyComputed: {
    lang,
    version,
    key: (data) => `/${version(data)}/`,
    released: (data) => {
      const [year, month, day] = version(data).split(".").map(Number);
      return new Date(Date.UTC(2000 + year, month - 1, day));
    },
    areas: (data) => english(version(data)).areas,
    widgets: (data) => english(version(data)).widgets,
    previous: (data) => english(version(data)).previous,
  },
};
